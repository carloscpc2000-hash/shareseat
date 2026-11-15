import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">How ShareSeat works</h1>
      <p className="mt-3 text-foreground/70">
        Whether you drive the same route to work every day or you&apos;re heading across the
        country, ShareSeat helps you share the trip — and the cost — with someone going the same
        way.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">For drivers</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-foreground/80">
        <li>Create a free account (you must be 18 or over).</li>
        <li>
          Publish a trip: route, date/time (or a recurring Mon–Fri commute), seats available, and
          an honest estimate of the trip&apos;s cost (fuel, tolls, etc.).
        </li>
        <li>
          Confirm you hold a valid full driving licence and that your motor insurance covers
          carrying passengers on a cost-sharing basis.
        </li>
        <li>
          Set your price per seat — ShareSeat won&apos;t let the total collected from passengers
          exceed your estimated trip cost. See{" "}
          <Link href="/safety-regulation" className="underline hover:text-brand-dark">
            why that matters
          </Link>
          .
        </li>
        <li>Accept booking requests, chat with your passengers, and enjoy the ride.</li>
      </ol>

      <h2 className="mt-10 text-xl font-semibold text-foreground">For passengers</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-foreground/80">
        <li>Search by origin, destination and date.</li>
        <li>Book a seat on a trip that suits you.</li>
        <li>Message the driver to arrange the pick-up point.</li>
        <li>After the trip, leave a review to help build trust in the community.</li>
      </ol>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Daily commutes</h2>
      <p className="mt-3 text-foreground/80">
        Publishing a commute works the same way as a one-off trip, except you mark it as
        recurring and pick the days you drive (e.g. Monday to Friday). Passengers on your route
        can book the same seat for every working day.
      </p>

      <div className="mt-10 rounded-lg border border-border-subtle bg-surface p-5">
        <p className="text-sm text-foreground/70">
          Not sure about insurance, licensing, or how pricing is capped?{" "}
          <Link href="/safety-regulation" className="font-medium text-brand-dark underline">
            Read Safety & regulation
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
