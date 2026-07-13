const TABLES = [
  { name: "Brass", icon: "gear" },
  { name: "Catan", icon: "hex" },
  { name: "Azul", icon: "tiles" },
  { name: "Scythe", icon: "wheat" },
  { name: "Rangers", icon: "leaf" },
  { name: "The Mind", icon: "pulse" },
  { name: "Scout", icon: "path" },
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
    case "wheat":
      return (
        <svg {...common} fill="none">
          <path d="M12 21V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M12 6c-2-1-3-3-3-3s1 3 3 4Zm0 0c2-1 3-3 3-3s-1 3-3 4Zm0 4c-2-1-3-3-3-3s1 3 3 4Zm0 0c2-1 3-3 3-3s-1 3-3 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common} fill="none">
          <path d="M5 19c8 1 13-4 14-13-9 1-14 6-14 13Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6 18c3-4 7-7 12-9" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "pulse":
      return (
        <svg {...common} fill="none">
          <path
            d="M3 12h4l2-6 4 12 2-6h6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "path":
      return (
        <svg {...common} fill="none">
          <path
            d="M4 20c4-2 4-6 8-6s4 4 8 6M8 8l8 8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function TableNames() {
  return (
    <ul className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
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
