export default function SearchLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="h-8 w-40 animate-pulse rounded bg-surface" />
      <div className="mt-4 h-32 animate-pulse rounded-xl border border-border-subtle bg-surface" />
      <div className="mt-6 space-y-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-lg border border-border-subtle bg-surface"
          />
        ))}
      </div>
    </div>
  );
}
