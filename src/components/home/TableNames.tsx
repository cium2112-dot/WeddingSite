const TABLES = [
  { name: "Brass Birmingham", icon: "gear" },
  { name: "Wingspan", icon: "wing" },
  { name: "Wavelength", icon: "wave" },
  { name: "Carcassonne", icon: "castle" },
  { name: "My Island", icon: "island" },
  { name: "Ra", icon: "sun" },
  { name: "Earthborne Rangers", icon: "leaf" },
  { name: "Catan", icon: "hex" },
  { name: "Azul", icon: "tiles" },
  { name: "Cascadia", icon: "mountain" },
] as const;

function TableIcon({ icon }: { icon: (typeof TABLES)[number]["icon"] }) {
  const common = { viewBox: "0 0 24 24", className: "h-5 w-5 text-sage-600", "aria-hidden": true } as const;
  switch (icon) {
    case "gear":
      return (
        <svg {...common} fill="none">
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M12 3v2.3M12 18.7V21M21 12h-2.3M5.3 12H3M18 6l-1.6 1.6M7.6 16.4L6 18M18 18l-1.6-1.6M7.6 7.6L6 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "hex":
      return (
        <svg {...common} fill="none">
          <path
            d="M12 3l7 4v10l-7 4-7-4V7l7-4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tiles":
      return (
        <svg {...common} fill="none">
          <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="13" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="4" y="13" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4" />
          <rect x="13" y="13" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common} fill="none">
          <path d="M5 19c8 1 13-4 14-13-9 1-14 6-14 13Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6 18c3-4 7-7 12-9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "wing":
      return (
        <svg {...common} fill="none">
          <path
            d="M3 15c4 1 6-1 7-4 1 4 4 6 8 5-3-1-4-3-4-6 3 1 5 0 6-2-4-1-7 0-9 3-1-3-4-4-8-4 2 2 2 5 0 8Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wave":
      return (
        <svg {...common} fill="none">
          <path
            d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 16c2 2 4 2 6 0s4-2 6 0 4 2 6 0"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
      );
    case "castle":
      return (
        <svg {...common} fill="none">
          <path
            d="M4 21V9h3V6h2v3h2V5h2v4h2V6h2v3h3v12H4Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M9 21v-5h6v5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "island":
      return (
        <svg {...common} fill="none">
          <path
            d="M2 17c2-1 4-1 6 0s4 1 6 0 4-1 8 0"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M12 15V5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M12 5c1 1 3 1.5 4 1-1 2-3 2.5-4 2" stroke="currentColor" strokeWidth="1.1" />
          <path d="M12 8c-1 1-3 1.5-4 1 1 2 3 2.5 4 2" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common} fill="none">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M12 2.5v2.4M12 19.1v2.4M21.5 12h-2.4M4.9 12H2.5M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7M18.4 18.4l-1.7-1.7M7.3 7.3 5.6 5.6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mountain":
      return (
        <svg {...common} fill="none">
          <path
            d="M2 19 8 8l3.5 5.5L14 10l8 9Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
  }
}

export function TableNames() {
  return (
    <ul className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-5">
      {TABLES.map((t) => (
        <li
          key={t.name}
          className="flex flex-col items-center gap-2 rounded-xl border border-sage-200 bg-cream-50 px-3 py-4 text-center"
        >
          <TableIcon icon={t.icon} />
          <span className="text-xs font-medium tracking-wide text-sage-700">{t.name}</span>
        </li>
      ))}
    </ul>
  );
}
