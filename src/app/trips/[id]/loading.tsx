export default function TripLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="h-8 w-64 animate-pulse rounded bg-surface" />
      <div className="mt-3 h-4 w-40 animate-pulse rounded bg-surface" />
      <div className="mt-6 h-20 animate-pulse rounded-lg border border-border-subtle bg-surface" />
      <div className="mt-4 h-24 animate-pulse rounded-lg border border-border-subtle bg-surface" />
    </div>
  );
}
