import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { stripe } from "@/lib/stripe";
import { reconcileCheckoutSession } from "@/lib/payments";
import { syncChargesEnabledForAccount } from "@/lib/actions/connect";

/**
 * The durable path for confirming payment — works even if a passenger closes
 * the tab before Stripe redirects them back to success_url. Configure this
 * URL (https://<your-domain>/api/webhooks/stripe) in the Stripe dashboard
 * under Developers > Webhooks, listening for checkout.session.completed and
 * account.updated, then set STRIPE_WEBHOOK_SECRET to the signing secret it
 * gives you — required, not optional: without it anyone could POST a fake
 * event body here, so every event is independently re-verified against
 * Stripe's own API rather than trusted as-is (see reconcileCheckoutSession
 * and syncChargesEnabledForAccount).
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const body = await request.text();

  if (!webhookSecret || !signature) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as { id: string; metadata?: { tripId?: string } };
      const result = await reconcileCheckoutSession(session.id);
      if (result.outcome === "confirmed") {
        if (session.metadata?.tripId) revalidatePath(`/trips/${session.metadata.tripId}`);
        revalidatePath("/dashboard");
      }
      break;
    }
    case "account.updated": {
      // Re-fetched from Stripe rather than trusted from the event payload —
      // this value gates whether passengers can pay a driver at all.
      const account = event.data.object as { id: string };
      await syncChargesEnabledForAccount(account.id).catch(() => {});
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
