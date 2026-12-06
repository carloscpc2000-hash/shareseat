"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { tripSchema, bookingSchema } from "@/lib/validation";
import { resolvePlace } from "@/lib/geocode";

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

  const trip = await prisma.trip.findUnique({ where: { id: parsed.data.tripId } });
  if (!trip || trip.status !== "ACTIVE") {
    return { error: "This trip is no longer available." };
  }
  if (trip.driverId === session.user.id) {
    return { error: "You can't book a seat on your own trip." };
  }
  if (parsed.data.seats > trip.seatsAvailable) {
    return { error: "Not enough seats available." };
  }

  try {
    await prisma.$transaction([
      prisma.booking.create({
        data: {
          tripId: trip.id,
          passengerId: session.user.id,
          seats: parsed.data.seats,
          status: "CONFIRMED",
        },
      }),
      prisma.trip.update({
        where: { id: trip.id },
        data: { seatsAvailable: trip.seatsAvailable - parsed.data.seats },
      }),
    ]);
  } catch {
    return { error: "You've already booked a seat on this trip." };
  }

  revalidatePath(`/trips/${trip.id}`);
  revalidatePath("/dashboard");
  return { success: true };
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

  await prisma.$transaction([
    prisma.booking.update({ where: { id: booking.id }, data: { status: "CANCELLED" } }),
    prisma.trip.update({
      where: { id: booking.tripId },
      data: { seatsAvailable: { increment: booking.seats } },
    }),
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
