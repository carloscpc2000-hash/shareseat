import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getUserRatingSummary } from "@/lib/reviews";
import { formatDateTime, formatEuro, formatRecurrenceDays } from "@/lib/format";
import { StarRating } from "@/components/StarRating";
import { RouteLine } from "@/components/RouteLine";
import { TripMapLoader } from "@/components/TripMapLoader";
import { tripRoutePoints } from "@/lib/irish-towns";
import { BookingForm } from "@/components/forms/BookingForm";
import { ReportForm } from "@/components/forms/ReportForm";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { DriverTripActions } from "@/components/forms/DriverTripActions";
import { CancelBookingForm } from "@/components/forms/CancelBookingForm";
import { confirmCheckoutSession } from "@/lib/actions/trips";

export default async function TripDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const { id } = await params;
  const { checkout, session_id: checkoutSessionId } = await searchParams;
  const session = await auth();

  let checkoutMessage: { kind: "success" | "error"; text: string } | null = null;
  if (checkout === "success" && checkoutSessionId) {
    const result = await confirmCheckoutSession(checkoutSessionId);
    checkoutMessage = result?.error
      ? { kind: "error", text: result.error }
      : { kind: "success", text: "Payment confirmed — your seat is booked!" };
  } else if (checkout === "cancelled") {
    checkoutMessage = { kind: "error", text: "Checkout was cancelled — you have not been charged." };
  }

  const trip = await prisma.trip.findUnique({
    where: { id },
    include: {
      driver: true,
      bookings: { include: { passenger: true } },
      reviews: true,
    },
  });

  if (!trip) notFound();

  const driverRating = await getUserRatingSummary(trip.driverId);
  const isDriver = session?.user?.id === trip.driverId;
  const confirmedBookings = trip.bookings.filter((b) => b.status === "CONFIRMED");
  const myBooking = session?.user
    ? trip.bookings.find((b) => b.passengerId === session.user.id && b.status !== "CANCELLED")
    : undefined;
  const hasConfirmedBooking = myBooking?.status === "CONFIRMED";

  const canBook =
    !!session?.user &&
    !isDriver &&
    !hasConfirmedBooking &&
    trip.status === "ACTIVE" &&
    trip.seatsAvailable > 0;
  const canMessage = isDriver || !!myBooking;
  const tripIsPast = trip.status === "COMPLETED";

  const alreadyReviewedIds = new Set(
    trip.reviews.filter((r) => r.raterId === session?.user?.id).map((r) => r.rateeId)
  );

  const route = tripRoutePoints(trip);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1>
            <RouteLine origin={trip.origin} destination={trip.destination} size="lg" />
          </h1>
          <p className="mt-1 text-foreground/70">{formatDateTime(trip.departureAt)}</p>
          {trip.isRecurring && (
            <p className="mt-1 text-sm text-brand-dark">
              Recurring commute — repeats {formatRecurrenceDays(trip.recurrenceDays)}
            </p>
          )}
        </div>
        <p className="text-2xl font-bold text-brand-dark">
          {formatEuro(trip.pricePerSeat)}
          <span className="text-sm font-normal text-foreground/50"> / seat</span>
        </p>
      </div>

      {trip.status !== "ACTIVE" && (
        <p className="mt-3 inline-block rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground/60">
          This trip is {trip.status.toLowerCase()}
        </p>
      )}

      {checkoutMessage && (
        <p
          className={`mt-3 rounded-md border px-3 py-2 text-sm ${
            checkoutMessage.kind === "success"
              ? "border-brand/30 bg-brand-light text-brand-dark"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {checkoutMessage.text}
        </p>
      )}

      {route && (
        <div className="mt-6">
          <TripMapLoader routes={[route]} />
        </div>
      )}

      <div className="mt-6 rounded-lg border border-border-subtle bg-white p-4">
        <p className="text-sm font-semibold text-foreground">Driver</p>
        <div className="mt-1 flex items-center justify-between">
          <Link href={`/profile/${trip.driver.id}`} className="font-medium text-brand-dark hover:underline">
            {trip.driver.name}
          </Link>
          <StarRating score={driverRating.score} count={driverRating.count} />
        </div>
        <div className="mt-2 flex gap-3 text-xs text-foreground/60">
          <span>{trip.driverConfirmedLicenceAt ? "✔ Licence confirmed" : "Licence not confirmed"}</span>
          <span>{trip.driverConfirmedInsuranceAt ? "✔ Insurance confirmed" : "Insurance not confirmed"}</span>
        </div>
      </div>

      {trip.notes && (
        <div className="mt-4 rounded-lg border border-border-subtle bg-surface p-4 text-sm text-foreground/80">
          {trip.notes}
        </div>
      )}

      <div className="mt-4 text-sm text-foreground/70">
        {trip.seatsAvailable} of {trip.seatsTotal} seats available. Estimated trip cost:{" "}
        {formatEuro(trip.estimatedTripCost)} (price per seat is capped so no one pays more than
        their fair share — see{" "}
        <Link href="/safety-regulation" className="underline">
          Safety &amp; regulation
        </Link>
        ).
      </div>

      <div className="mt-6 space-y-3">
        {canBook && (
          <BookingForm tripId={trip.id} maxSeats={trip.seatsAvailable} pricePerSeat={trip.pricePerSeat} />
        )}

        {myBooking && myBooking.status === "PENDING" && (
          <p className="rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Your payment for {myBooking.seats} seat(s) hasn&apos;t completed yet — use the form above
            to try again, or it will simply expire if you don&apos;t.
          </p>
        )}

        {myBooking && myBooking.status === "CONFIRMED" && (
          <div className="rounded-md border border-brand/30 bg-brand-light p-3 text-sm text-brand-dark">
            You&apos;ve paid for {myBooking.seats} seat(s) on this trip.
            <div className="mt-2">
              <CancelBookingForm bookingId={myBooking.id} />
            </div>
          </div>
        )}

        {canMessage && (
          <Link
            href={`/messages/${trip.id}`}
            className="inline-block rounded-md border border-brand px-4 py-2 text-sm font-medium text-brand hover:bg-brand-light"
          >
            Open messages
          </Link>
        )}

        {isDriver && trip.status === "ACTIVE" && <DriverTripActions tripId={trip.id} />}
      </div>

      {isDriver && confirmedBookings.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-foreground">Passengers</h2>
          <ul className="mt-2 space-y-2">
            {confirmedBookings.map((b) => (
              <li
                key={b.id}
                className="flex items-center justify-between rounded-md border border-border-subtle p-3 text-sm"
              >
                <span>
                  {b.passenger.name} — {b.seats} seat(s)
                </span>
                {tripIsPast && !alreadyReviewedIds.has(b.passengerId) && (
                  <span className="text-xs text-foreground/50">Review below</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {tripIsPast && isDriver && (
        <div className="mt-6 space-y-4">
          {confirmedBookings
            .filter((b) => !alreadyReviewedIds.has(b.passengerId))
            .map((b) => (
              <ReviewForm key={b.id} tripId={trip.id} rateeId={b.passengerId} rateeName={b.passenger.name} />
            ))}
        </div>
      )}

      {tripIsPast && myBooking && !alreadyReviewedIds.has(trip.driverId) && (
        <div className="mt-6">
          <ReviewForm tripId={trip.id} rateeId={trip.driverId} rateeName={trip.driver.name} />
        </div>
      )}

      <div className="mt-10 border-t border-border-subtle pt-4">
        <ReportForm targetType="TRIP" tripId={trip.id} />
      </div>
    </div>
  );
}
