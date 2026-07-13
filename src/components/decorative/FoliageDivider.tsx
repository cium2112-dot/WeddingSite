export function FoliageDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 32"
      className={`h-6 w-auto text-sage-500 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 16c40-14 76-14 116 0s76 14 116 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[36, 84, 120, 156, 204].map((cx, i) => (
        <g key={cx} transform={`translate(${cx} ${i % 2 === 0 ? 9 : 21})`}>
          <path
            d="M0 0c3-5 9-5 9-11-6 2-9 7-9 11Zm0 0c-3-5-9-5-9-11 6 2 9 7 9 11Z"
            fill="currentColor"
            opacity="0.85"
          />
        </g>
      ))}
      <circle cx="120" cy="16" r="2.5" fill="var(--color-blush)" />
    </svg>
  );
}
