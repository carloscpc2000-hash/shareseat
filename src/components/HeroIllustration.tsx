export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 340"
      className="h-auto w-full max-w-md text-brand"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="420" height="340" rx="24" fill="white" />

      {/* winding route */}
      <path
        d="M50 260 C 110 260, 110 190, 170 190 S 230 110, 290 110 S 350 70, 370 60"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M50 260 C 110 260, 110 190, 170 190 S 230 110, 290 110 S 350 70, 370 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeDasharray="1 14"
        strokeLinecap="round"
      />

      {/* origin pin */}
      <circle cx="50" cy="260" r="10" fill="white" stroke="currentColor" strokeWidth="4" />
      <circle cx="50" cy="260" r="4" fill="currentColor" />

      {/* destination pin */}
      <g transform="translate(370 60)">
        <path
          d="M0 -22c11 0 20 9 20 20 0 14-20 34-20 34S-20 12-20 -2c0-11 9-20 20-20Z"
          fill="currentColor"
        />
        <circle cx="0" cy="-2" r="7" fill="white" />
      </g>

      {/* car */}
      <g transform="translate(150 150)">
        <rect x="-38" y="-6" width="76" height="26" rx="10" fill="currentColor" />
        <path d="M-24 -6 L-14 -24 L22 -24 L30 -6 Z" fill="currentColor" />
        <rect x="-16" y="-21" width="34" height="16" rx="3" fill="white" fillOpacity="0.85" />
        <circle cx="-20" cy="20" r="9" fill="#14201c" />
        <circle cx="20" cy="20" r="9" fill="#14201c" />
        <circle cx="-20" cy="20" r="3.5" fill="white" />
        <circle cx="20" cy="20" r="3.5" fill="white" />
      </g>

      {/* passenger dot further along the line */}
      <circle cx="266" cy="121" r="7" fill="white" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}
