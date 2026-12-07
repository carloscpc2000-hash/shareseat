import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export type ReconcileResult =
  | { outcome: "confirmed" }
  | { outcome: "already-confirmed" }
  | { outcome: "not-paid" }
  | { outcome: "refunded-seats-taken" }
  | { outcome: "unknown-session" };

/**
 * Single source of truth for turning a paid Stripe Checkout session into a
 * confirmed booking. Called from both the webhook (the durable path — works
 * even if the passenger closes the tab before being redirected back) and the
 * trip page's return-URL handler (instant feedback without waiting on the
 * webhook).
 *
 * Deliberately does not call revalidatePath: it's called directly from the
 * trip page's own render (where that's unsupported — the page already
 * re-fetches fresh data right after) as well as from the webhook route
 * (where the caller revalidates instead, since that's a valid context for it).
 */
export async function reconcileCheckoutSession(sessionId: string): Promise<ReconcileResult> {
  const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);
  if (checkoutSession.payment_status !== "paid") {
    return { outcome: "not-paid" };
  }

  const booking = await prisma.booking.findUnique({
    where: { stripeCheckoutSessionId: sessionId },
    include: { trip: true },
  });
  if (!booking) return { outcome: "unknown-session" };
  if (booking.status === "CONFIRMED") return { outcome: "already-confirmed" };

  const paymentIntentId =
    typeof checkoutSession.payment_intent === "string" ? checkoutSession.payment_intent : undefined;

  if (booking.seats > booking.trip.seatsAvailable) {
    // Someone else took the last seat(s) while this passenger was paying.
    if (paymentIntentId) {
      await stripe.refunds.create({ payment_intent: paymentIntentId });
    }
    await prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CANCELLED", refundedAt: new Date() },
    });
    return { outcome: "refunded-seats-taken" };
  }

  await prisma.$transaction([
    prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CONFIRMED", paidAt: new Date(), stripePaymentIntentId: paymentIntentId },
    }),
    prisma.trip.update({
      where: { id: booking.tripId },
      data: { seatsAvailable: { decrement: booking.seats } },
    }),
  ]);

  return { outcome: "confirmed" };
}
