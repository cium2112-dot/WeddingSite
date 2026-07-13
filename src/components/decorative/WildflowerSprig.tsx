export function WildflowerSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 100"
      className={`h-full w-auto ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 96C38 70 36 48 34 20"
        stroke="var(--color-sage-600)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M35 55c-8-2-14-9-16-18 9 1 16 7 18 15" stroke="var(--color-sage-600)" strokeWidth="1.3" fill="none" />
      <path d="M34 40c8-3 13-10 14-19-9 0-16 7-17 16" stroke="var(--color-sage-600)" strokeWidth="1.3" fill="none" />
      <g transform="translate(34 18)">
        <circle r="3.2" fill="var(--color-gold)" />
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-7}
            rx="2.6"
            ry="4.4"
            fill="var(--color-blush)"
            transform={`rotate(${i * 60})`}
          />
        ))}
      </g>
      <g transform="translate(18 40)">
        <circle r="2.4" fill="var(--color-gold)" />
        {Array.from({ length: 5 }).map((_, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-5}
            rx="2"
            ry="3.4"
            fill="var(--color-lavender)"
            transform={`rotate(${i * 72})`}
          />
        ))}
      </g>
    </svg>
  );
}
