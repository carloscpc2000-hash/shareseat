import Link from "next/link";
import { HeroIllustration } from "@/components/HeroIllustration";

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-light to-white px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Share the ride. Share the cost.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-foreground/70">
              ShareSeat connects drivers and passengers across Ireland for cost-shared journeys —
              long-distance trips and the daily commute to work. No profit for drivers, no taxi
              fares for passengers: just a fair split of the real cost of the trip.
            </p>

            <form
              action="/search"
              className="mt-8 grid max-w-xl gap-3 rounded-xl border border-border-subtle bg-white p-4 text-left shadow-sm sm:grid-cols-3"
            >
              <label className="flex flex-col text-sm">
                <span className="mb-1 font-medium text-foreground/70">From</span>
                <input
                  name="origin"
                  placeholder="e.g. Cork"
                  className="rounded-md border border-border-subtle px-3 py-2 text-sm"
                />
              </label>
              <label className="flex flex-col text-sm">
                <span className="mb-1 font-medium text-foreground/70">To</span>
                <input
                  name="destination"
                  placeholder="e.g. Dublin"
                  className="rounded-md border border-border-subtle px-3 py-2 text-sm"
                />
              </label>
              <label className="flex flex-col text-sm">
                <span className="mb-1 font-medium text-foreground/70">Date</span>
                <input
                  name="date"
                  type="date"
                  className="rounded-md border border-border-subtle px-3 py-2 text-sm"
                />
              </label>
              <button
                type="submit"
                className="col-span-full mt-1 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Search trips
              </button>
            </form>
          </div>

          <div className="hidden justify-center lg:flex">
            <HeroIllustration />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-foreground">How it works</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "1. Publish or find a trip",
              body: "Drivers publish a long-distance trip or a recurring home-to-work commute. Passengers search by route and date.",
            },
            {
              title: "2. Book your seat",
              body: "Request a seat, chat with the driver to confirm pick-up details, and you're set.",
            },
            {
              title: "3. Pay only your share",
              body: "Prices are capped at a fair split of the trip's real cost — fuel, tolls, nothing more.",
            },
          ].map((step) => (
            <div key={step.title} className="rounded-lg border border-border-subtle bg-white p-5">
              <h3 className="font-semibold text-brand-dark">{step.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/how-it-works" className="text-sm font-medium text-brand-dark underline">
            Read the full guide
          </Link>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-foreground">Built around Irish rules, not around them</h2>
          <p className="mx-auto mt-3 max-w-2xl text-foreground/70">
            Ireland exempts genuine cost-sharing from taxi (SPSV) licensing — but only while
            drivers don&apos;t profit. ShareSeat enforces that cap automatically on every trip, so
            the platform stays a lift-share service, not an unlicensed taxi service.
          </p>
          <Link
            href="/safety-regulation"
            className="mt-5 inline-block rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            See how we keep it legal & safe
          </Link>
        </div>
      </section>
    </div>
  );
}
