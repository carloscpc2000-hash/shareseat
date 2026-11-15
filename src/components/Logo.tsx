export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect width="24" height="24" rx="6" fill="currentColor" className="text-brand" />
      <circle cx="6" cy="18.5" r="2.1" fill="white" />
      <circle cx="18" cy="5.5" r="2.1" fill="white" />
      <path
        d="M7.6 16.9 16.4 7.1"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="0.1 3.1"
      />
    </svg>
  );
}
