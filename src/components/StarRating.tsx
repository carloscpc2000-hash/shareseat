export function StarRating({ score, count }: { score: number; count: number }) {
  if (count === 0) {
    return <span className="text-sm text-foreground/50">No reviews yet</span>;
  }
  const rounded = Math.round(score);
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <span aria-hidden className="text-amber-500">
        {"★".repeat(rounded)}
        {"☆".repeat(5 - rounded)}
      </span>
      <span className="text-foreground/60">
        {score.toFixed(1)} ({count})
      </span>
    </span>
  );
}
