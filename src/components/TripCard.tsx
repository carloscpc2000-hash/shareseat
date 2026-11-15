import Link from "next/link";
import { formatDateTime, formatEuro, formatRecurrenceDays } from "@/lib/format";

export type TripCardData = {
  id: string;
  origin: string;
  destination: string;
  departureAt: Date;
  isRecurring: boolean;
  recurrenceDays: string | null;
  seatsAvailable: number;
  pricePerSeat: number;
  driver: { name: string };
};

export function TripCard({ trip }: { trip: TripCardData }) {
  return (
    <Link
      href={`/trips/${trip.id}`}
      className="block rounded-lg border border-border-subtle bg-white p-4 transition hover:border-brand hover:shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-base font-semibold text-foreground">
          {trip.origin} <span className="text-foreground/40">→</span> {trip.destination}
        </p>
        <p className="shrink-0 text-base font-bold text-brand-dark">
          {formatEuro(trip.pricePerSeat)}
          <span className="text-xs font-normal text-foreground/50"> / seat</span>
        </p>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-foreground/70">
        <span>{formatDateTime(trip.departureAt)}</span>
        {trip.isRecurring && (
          <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs font-medium text-brand-dark">
            Repeats {formatRecurrenceDays(trip.recurrenceDays)}
          </span>
        )}
        <span>
          {trip.seatsAvailable} seat{trip.seatsAvailable === 1 ? "" : "s"} left
        </span>
        <span>Driver: {trip.driver.name}</span>
      </div>
    </Link>
  );
}
