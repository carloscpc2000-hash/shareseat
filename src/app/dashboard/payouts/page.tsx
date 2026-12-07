import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { refreshStripeStatus } from "@/lib/actions/connect";
import { StartOnboardingButton } from "@/components/forms/StartOnboardingButton";

export default async function PayoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ onboarded?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { onboarded } = await searchParams;

  let user = await prisma.user.findUniqueOrThrow({ where: { id: session.user.id } });

  // Stripe can take a few seconds to finish activating capabilities after
  // the onboarding form is submitted — re-check live (not just on the exact
  // return redirect) whenever we're not yet marked enabled, so that lag
  // self-heals on the next view instead of leaving a stale "not finished".
  if (!user.stripeChargesEnabled && (onboarded === "1" || user.stripeAccountId)) {
    await refreshStripeStatus();
    user = await prisma.user.findUniqueOrThrow({ where: { id: session.user.id } });
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Get paid for your trips</h1>
      <p className="mt-2 text-foreground/70">
        ShareSeat uses Stripe to collect each passenger&apos;s payment and pay you directly. You
        only ever receive the cost-shared amount you set when publishing a trip — ShareSeat&apos;s
        service fee is added on top of what the passenger pays, never taken out of your share.
      </p>

      <div className="mt-6 rounded-lg border border-border-subtle bg-white p-5">
        {user.stripeChargesEnabled ? (
          <p className="text-sm font-medium text-brand-dark">
            ✔ Payouts are set up. Passengers can now pay for seats on your trips.
          </p>
        ) : user.stripeAccountId ? (
          <>
            <p className="text-sm text-foreground/70">
              You&apos;ve started setup with Stripe, but it&apos;s not finished yet — passengers
              can&apos;t pay for a seat on your trips until it is.
            </p>
            <div className="mt-4">
              <StartOnboardingButton label="Finish payout setup" />
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-foreground/70">
              You haven&apos;t set up payouts yet. You&apos;ll be taken to Stripe to verify your
              identity and add a bank account — this is Stripe&apos;s own process, ShareSeat never
              sees your bank details.
            </p>
            <div className="mt-4">
              <StartOnboardingButton label="Set up payouts" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
