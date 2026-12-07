"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

async function getBaseUrl() {
  const h = await headers();
  const host = h.get("host");
  const protocol = host?.startsWith("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

/**
 * Drivers are "recipient"-configured accounts (Accounts v2): the platform
 * stays the merchant of record (no on_behalf_of on the Checkout Session),
 * and this account just receives the Connect transfer — see lib/stripe.ts
 * and the bookTripAction destination charge.
 */

/** Starts (or resumes) a driver's Stripe Connect onboarding. */
export async function startDriverOnboardingAction() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUniqueOrThrow({ where: { id: session.user.id } });
  const baseUrl = await getBaseUrl();

  let accountId = user.stripeAccountId;
  if (!accountId) {
    const account = await stripe.v2.core.accounts.create({
      contact_email: user.email,
      dashboard: "express",
      identity: { country: "IE", entity_type: "individual" },
      defaults: {
        // We (the platform) carry liability for this recipient's negative
        // balances and collect our fee directly, rather than Stripe doing
        // so — the recommended pairing for destination-charge transfers.
        responsibilities: { losses_collector: "application", fees_collector: "application" },
      },
      configuration: {
        recipient: {
          capabilities: { stripe_balance: { stripe_transfers: { requested: true } } },
        },
      },
    });
    accountId = account.id;
    await prisma.user.update({ where: { id: user.id }, data: { stripeAccountId: accountId } });
  }

  const accountLink = await stripe.v2.core.accountLinks.create({
    account: accountId,
    use_case: {
      type: "account_onboarding",
      account_onboarding: {
        refresh_url: `${baseUrl}/dashboard/payouts`,
        return_url: `${baseUrl}/dashboard/payouts?onboarded=1`,
      },
    },
  });

  redirect(accountLink.url);
}

/**
 * The one place that decides whether a driver is payout-ready. Always
 * re-fetches the account from Stripe itself rather than trusting a caller's
 * claim about it (e.g. an unverified webhook payload) — see
 * /api/webhooks/stripe, which calls this instead of trusting the event body.
 */
export async function syncChargesEnabledForAccount(accountId: string): Promise<boolean> {
  const account = await stripe.v2.core.accounts.retrieve(accountId, {
    include: ["configuration.recipient"],
  });
  const chargesEnabled =
    account.configuration?.recipient?.capabilities?.stripe_balance?.stripe_transfers?.status ===
    "active";

  await prisma.user.updateMany({
    where: { stripeAccountId: accountId, stripeChargesEnabled: { not: chargesEnabled } },
    data: { stripeChargesEnabled: chargesEnabled },
  });

  return chargesEnabled;
}

/** Re-checks the driver's Stripe account status (called on return from onboarding). */
export async function refreshStripeStatus(): Promise<{ chargesEnabled: boolean } | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user?.stripeAccountId) return null;

  const chargesEnabled = await syncChargesEnabledForAccount(user.stripeAccountId);
  return { chargesEnabled };
}
