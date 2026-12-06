import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { SearchForm } from "@/components/SearchForm";
import { TripCard } from "@/components/TripCard";
import { TripMapLoader } from "@/components/TripMapLoader";
import { findTownByName } from "@/lib/irish-towns";
import type { MapRoute } from "@/components/TripMap";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ origin?: string; destination?: string; date?: string }>;
}) {
  const { origin = "", destination = "", date = "" } = await searchParams;

  const where: Record<string, unknown> = { status: "ACTIVE" };

  if (origin.trim()) {
    where.origin = { contains: origin.trim() };
  }
  if (destination.trim()) {
    where.destination = { contains: destination.trim() };
  }
  if (date) {
    const start = new Date(`${date}T00:00:00`);
    const end = new Date(`${date}T23:59:59`);
    where.departureAt = { gte: start, lte: end };
  } else {
    where.departureAt = { gte: new Date() };
  }

  const trips = await prisma.trip.findMany({
    where,
    include: { driver: { select: { name: true } } },
    orderBy: { departureAt: "asc" },
    take: 50,
  });

  const routes: MapRoute[] = trips.flatMap((trip) => {
    const originTown = findTownByName(trip.origin);
    const destinationTown = findTownByName(trip.destination);
    return originTown && destinationTown
      ? [{ origin: originTown, destination: destinationTown }]
      : [];
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Find a trip</h1>
      <div className="mt-4">
        <SearchForm defaultOrigin={origin} defaultDestination={destination} defaultDate={date} />
      </div>

      {routes.length > 0 && (
        <div className="mt-6">
          <TripMapLoader routes={routes} height={280} />
        </div>
      )}

      <div className="mt-6 space-y-3">
        {trips.length === 0 ? (
          <p className="rounded-lg border border-border-subtle bg-surface p-6 text-center text-sm text-foreground/60">
            No trips match your search yet. Try a different route or date, or{" "}
            <Link href="/trips/new" className="underline hover:text-brand-dark">
              publish your own trip
            </Link>
            .
          </p>
        ) : (
          trips.map((trip) => <TripCard key={trip.id} trip={trip} />)
        )}
      </div>
    </div>
  );
}
