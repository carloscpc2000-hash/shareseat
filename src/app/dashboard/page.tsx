import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime, formatEuro } from "@/lib/format";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const [myTrips, myBookings] = await Promise.all([
    prisma.trip.findMany({
      where: { driverId: session.user.id },
      orderBy: { departureAt: "desc" },
      include: { bookings: { where: { status: { not: "CANCELLED" } } } },
    }),
    prisma.booking.findMany({
      where: { passengerId: session.user.id, status: { not: "CANCELLED" } },
      orderBy: { createdAt: "desc" },
      include: { trip: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Your dashboard</h1>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Trips you&apos;re driving</h2>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="/dashboard/payouts" className="text-brand-dark underline">
              Payout setup
            </Link>
            <Link href="/trips/new" className="text-brand-dark underline">
              Publish a new trip
            </Link>
          </div>
        </div>
        {myTrips.length === 0 ? (
          <p className="mt-3 text-sm text-foreground/60">You haven&apos;t published any trips yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {myTrips.map((trip) => (
              <li key={trip.id}>
                <Link
                  href={`/trips/${trip.id}`}
                  className="flex items-center justify-between rounded-md border border-border-subtle p-3 text-sm hover:border-brand"
                >
                  <span>
                    {trip.origin} → {trip.destination} · {formatDateTime(trip.departureAt)}
                  </span>
                  <span className="text-foreground/60">
                    {trip.bookings.length} booking(s) · {trip.status.toLowerCase()}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold text-foreground">Your bookings</h2>
        {myBookings.length === 0 ? (
          <p className="mt-3 text-sm text-foreground/60">
            You haven&apos;t booked a seat yet.{" "}
            <Link href="/search" className="underline">
              Find a trip
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {myBookings.map((booking) => (
              <li key={booking.id}>
                <Link
                  href={`/trips/${booking.trip.id}`}
                  className="flex items-center justify-between rounded-md border border-border-subtle p-3 text-sm hover:border-brand"
                >
                  <span>
                    {booking.trip.origin} → {booking.trip.destination} ·{" "}
                    {formatDateTime(booking.trip.departureAt)}
                  </span>
                  <span className="text-foreground/60">
                    {booking.seats} seat(s) ·{" "}
                    {booking.amountTotalCents
                      ? formatEuro(booking.amountTotalCents / 100)
                      : formatEuro(booking.trip.pricePerSeat * booking.seats)}{" "}
                    · {booking.status === "PENDING" ? "payment pending" : "paid"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
