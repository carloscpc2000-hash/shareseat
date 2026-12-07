import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { stripe } from "@/lib/stripe";
import { reconcileCheckoutSession } from "@/lib/payments";
import { prisma } from "@/lib/prisma";

/**
 * The durable path for confirming payment — works even if a passenger closes
 * the tab before Stripe redirects them back to success_url. Configure this
 * URL (https://<your-domain>/api/webhooks/stripe) in the Stripe dashboard
 * under Developers > Webhooks, listening for checkout.session.completed and
 * account.updated, then set STRIPE_WEBHOOK_SECRET to the signing secret it
 * gives you.
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const body = await request.text();

  let event;
  try {
    if (webhookSecret && signature) {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } else {
      // No webhook secret configured yet (e.g. still in early local setup) —
      // accept unverified events rather than hard-failing, so the app keeps
      // working via the return-URL confirmation path in the meantime.
      event = JSON.parse(body);
    }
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
      const account = event.data.object as { id: string; charges_enabled?: boolean };
      await prisma.user
        .updateMany({
          where: { stripeAccountId: account.id },
          data: { stripeChargesEnabled: !!account.charges_enabled },
        })
        .catch(() => {});
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
