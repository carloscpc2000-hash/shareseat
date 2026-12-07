import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const PLATFORM_FEE_PERCENT = Number(process.env.PLATFORM_FEE_PERCENT ?? "10");

/**
 * The driver only ever receives the capped cost-sharing amount
 * (pricePerSeat * seats — see lib/pricing.ts). ShareSeat's cut is added on
 * top as a separate service fee charged to the passenger, so it never
 * touches the driver's side of the cost-sharing cap.
 */
export function calculateCharge(pricePerSeat: number, seats: number) {
  const baseAmountCents = Math.round(pricePerSeat * 100) * seats;
  const platformFeeCents = Math.round(baseAmountCents * (PLATFORM_FEE_PERCENT / 100));
  const totalChargeCents = baseAmountCents + platformFeeCents;
  return { baseAmountCents, platformFeeCents, totalChargeCents };
}

export function centsToEuro(cents: number): number {
  return cents / 100;
}
