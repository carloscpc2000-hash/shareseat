"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { tripSchema, bookingSchema } from "@/lib/validation";
import { resolvePlace } from "@/lib/geocode";
import { stripe, calculateCharge } from "@/lib/stripe";
import { reconcileCheckoutSession } from "@/lib/payments";

async function getBaseUrl() {
  const h = await headers();
  const host = h.get("host");
  const protocol = host?.startsWith("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

export type ActionResult = { error?: string; success?: boolean } | undefined;

export async function createTripAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to publish a trip." };
  }

  const recurrenceDaysRaw = formData
    .getAll("recurrenceDays")
    .map((v) => Number(v))
    .filter((n) => !Number.isNaN(n));

  const parsed = tripSchema.safeParse({
    origin: formData.get("origin"),
    destination: formData.get("destination"),
    departureAt: formData.get("departureAt"),
    isRecurring: formData.get("isRecurring") === "on",
    recurrenceDays: recurrenceDaysRaw,
    seatsTotal: formData.get("seatsTotal"),
    estimatedTripCost: formData.get("estimatedTripCost"),
    pricePerSeat: formData.get("pricePerSeat"),
    notes: formData.get("notes"),
    licenceConfirmed: formData.get("licenceConfirmed") === "on",
    insuranceConfirmed: formData.get("insuranceConfirmed") === "on",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." };
  }

  // Resolve map coordinates server-side: curated list first (instant), then
  // a live geocode for places too small to be in it. Stored once here so
  // viewing the trip later never needs to re-geocode.
  const [originTown, destinationTown] = await Promise.all([
    resolvePlace(parsed.data.origin),
    resolvePlace(parsed.data.destination),
  ]);

  const trip = await prisma.trip.create({
    data: {
      driverId: session.user.id,
      origin: parsed.data.origin,
      destination: parsed.data.destination,
      originLat: originTown?.lat ?? null,
      originLng: originTown?.lng ?? null,
      destinationLat: destinationTown?.lat ?? null,
      destinationLng: destinationTown?.lng ?? null,
      departureAt: parsed.data.departureAt,
      isRecurring: parsed.data.isRecurring,
      recurrenceDays: parsed.data.isRecurring
        ? JSON.stringify(parsed.data.recurrenceDays ?? [])
        : null,
      seatsTotal: parsed.data.seatsTotal,
      seatsAvailable: parsed.data.seatsTotal,
      estimatedTripCost: parsed.data.estimatedTripCost,
      pricePerSeat: parsed.data.pricePerSeat,
      notes: parsed.data.notes || null,
      driverConfirmedLicenceAt: new Date(),
      driverConfirmedInsuranceAt: new Date(),
    },
  });

  redirect(`/trips/${trip.id}`);
}

/**
 * Starts payment for a seat: creates (or reuses, if the passenger abandoned
 * checkout last time) a PENDING booking row, then redirects to a Stripe
 * Checkout session. The booking only becomes CONFIRMED once Stripe confirms
 * payment — see the webhook handler at /api/webhooks/stripe.
 */
export async function bookTripAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in to book a seat." };
  }

  const parsed = bookingSchema.safeParse({
    tripId: formData.get("tripId"),
    seats: formData.get("seats"),
  });
  if (!parsed.success) {
    return { error: "Invalid booking request." };
  }

  const trip = await prisma.trip.findUnique({
    where: { id: parsed.data.tripId },
    include: { driver: true },
  });
  if (!trip || trip.status !== "ACTIVE") {
    return { error: "This trip is no longer available." };
  }
  if (trip.driverId === session.user.id) {
    return { error: "You can't book a seat on your own trip." };
  }
  if (parsed.data.seats > trip.seatsAvailable) {
    return { error: "Not enough seats available." };
  }
  if (!trip.driver.stripeAccountId || !trip.driver.stripeChargesEnabled) {
    return { error: "This driver hasn't finished setting up payouts yet — try again later." };
  }

  const existing = await prisma.booking.findUnique({
    where: { tripId_passengerId: { tripId: trip.id, passengerId: session.user.id } },
  });
  if (existing && existing.status !== "CANCELLED") {
    return { error: "You've already booked a seat on this trip." };
  }

  const { platformFeeCents, totalChargeCents } = calculateCharge(
    trip.pricePerSeat,
    parsed.data.seats
  );
  const baseUrl = await getBaseUrl();

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: totalChargeCents,
          product_data: {
            name: `${trip.origin} → ${trip.destination} (${parsed.data.seats} seat${
              parsed.data.seats === 1 ? "" : "s"
            })`,
            description: "Includes ShareSeat's service fee on top of the driver's cost-share price.",
          },
        },
      },
    ],
    payment_intent_data: {
      application_fee_amount: platformFeeCents,
      transfer_data: { destination: trip.driver.stripeAccountId },
    },
    success_url: `${baseUrl}/trips/${trip.id}?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/trips/${trip.id}?checkout=cancelled`,
    metadata: { tripId: trip.id, passengerId: session.user.id },
  });

  const bookingData = {
    seats: parsed.data.seats,
    status: "PENDING" as const,
    stripeCheckoutSessionId: checkoutSession.id,
    amountTotalCents: totalChargeCents,
    platformFeeCents,
  };

  if (existing) {
    await prisma.booking.update({ where: { id: existing.id }, data: bookingData });
  } else {
    await prisma.booking.create({
      data: { tripId: trip.id, passengerId: session.user.id, ...bookingData },
    });
  }

  redirect(checkoutSession.url!);
}

/**
 * Called when the passenger lands back on the trip page after Stripe
 * Checkout redirects them to success_url. The webhook (see
 * /api/webhooks/stripe) is the durable path — this just gives instant
 * feedback without waiting for it to arrive.
 */
export async function confirmCheckoutSession(sessionId: string): Promise<ActionResult> {
  const result = await reconcileCheckoutSession(sessionId);
  switch (result.outcome) {
    case "confirmed":
    case "already-confirmed":
      return { success: true };
    case "refunded-seats-taken":
      return { error: "Sorry, those seats were just taken — you've been refunded." };
    case "not-paid":
      return { error: "Payment was not completed." };
    case "unknown-session":
      return { error: "We couldn't find that booking." };
  }
}

export async function cancelBookingAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in." };
  }

  const bookingId = formData.get("bookingId");
  if (typeof bookingId !== "string") {
    return { error: "Invalid booking." };
  }

  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking || booking.passengerId !== session.user.id || booking.status === "CANCELLED") {
    return { error: "Booking not found." };
  }

  // Seats were only ever taken out of availability once payment was
  // confirmed (see confirmCheckoutSession) — an unpaid PENDING booking never
  // touched seatsAvailable, so only give the seats back for a paid one.
  const wasPaid = booking.status === "CONFIRMED";

  if (wasPaid && booking.stripePaymentIntentId) {
    await stripe.refunds.create({ payment_intent: booking.stripePaymentIntentId });
  }

  await prisma.$transaction([
    prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CANCELLED", refundedAt: wasPaid ? new Date() : undefined },
    }),
    ...(wasPaid
      ? [
          prisma.trip.update({
            where: { id: booking.tripId },
            data: { seatsAvailable: { increment: booking.seats } },
          }),
        ]
      : []),
  ]);

  revalidatePath(`/trips/${booking.tripId}`);
  revalidatePath("/dashboard");
  return { success: true };
}

export async function completeTripAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in." };
  }

  const tripId = formData.get("tripId");
  if (typeof tripId !== "string") {
    return { error: "Invalid trip." };
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip || trip.driverId !== session.user.id) {
    return { error: "Trip not found." };
  }

  await prisma.trip.update({ where: { id: tripId }, data: { status: "COMPLETED" } });
  revalidatePath(`/trips/${tripId}`);
  revalidatePath("/dashboard");
  return { success: true };
}

export async function cancelTripAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in." };
  }

  const tripId = formData.get("tripId");
  if (typeof tripId !== "string") {
    return { error: "Invalid trip." };
  }

  const trip = await prisma.trip.findUnique({ where: { id: tripId } });
  if (!trip || trip.driverId !== session.user.id) {
    return { error: "Trip not found." };
  }

  await prisma.trip.update({ where: { id: tripId }, data: { status: "CANCELLED" } });
  revalidatePath(`/trips/${tripId}`);
  revalidatePath("/dashboard");
  return { success: true };
}
