const SIZE_CLASSES = {
  sm: "text-sm font-medium",
  md: "text-base font-semibold",
  lg: "text-2xl font-bold",
};

export function RouteLine({
  origin,
  destination,
  size = "md",
}: {
  origin: string;
  destination: string;
  size?: "sm" | "md" | "lg";
}) {
  const textClass = SIZE_CLASSES[size];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`${textClass} text-foreground`}>{origin}</span>
      <svg width="40" height="10" viewBox="0 0 40 10" className="shrink-0 text-brand" aria-hidden>
        <circle cx="4" cy="5" r="3.2" fill="currentColor" />
        <line
          x1="9"
          y1="5"
          x2="31"
          y2="5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="0.2 4"
          strokeLinecap="round"
        />
        <circle cx="36" cy="5" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className={`${textClass} text-foreground`}>{destination}</span>
    </div>
  );
}
