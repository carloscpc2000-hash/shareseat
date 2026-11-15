export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="h-8 w-56 animate-pulse rounded bg-surface" />
      <div className="mt-8 space-y-3">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-md border border-border-subtle bg-surface"
          />
        ))}
      </div>
      <div className="mt-10 space-y-3">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-md border border-border-subtle bg-surface"
          />
        ))}
      </div>
    </div>
  );
}
