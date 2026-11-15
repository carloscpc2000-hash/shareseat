import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold text-brand-dark">404</p>
      <h1 className="mt-2 text-2xl font-bold text-foreground">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 text-foreground/70">
        The trip, profile or page you&apos;re looking for may have been removed, or the link is
        incorrect.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Go home
        </Link>
        <Link
          href="/search"
          className="rounded-md border border-brand px-4 py-2 text-sm font-medium text-brand hover:bg-brand-light"
        >
          Find a trip
        </Link>
      </div>
    </div>
  );
}
