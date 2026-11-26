import { getHeadcount, type AgeSplit, type CountableGuest, type Tally } from "@/lib/headcount";

const COLUMNS: { key: keyof Tally; label: string }[] = [
  { key: "invited", label: "Invited" },
  { key: "attending", label: "Attending" },
  { key: "declined", label: "Declined" },
  { key: "awaiting", label: "Awaiting" },
];

function Row({ label, counts, strong = false }: { label: string; counts: Tally; strong?: boolean }) {
  return (
    <tr className={strong ? "border-t border-sage-200 bg-sage-100/60 font-semibold" : "border-t border-sage-100"}>
      <th scope="row" className={`py-2.5 pr-2 pl-4 text-left ${strong ? "font-semibold" : "font-normal"} text-sage-800`}>
        {label}
      </th>
      {COLUMNS.map((c) => (
        <td key={c.key} className="px-2 py-2.5 text-right text-sage-700 tabular-nums last:pr-4">
          {counts[c.key]}
        </td>
      ))}
    </tr>
  );
}

function Group({ title, split }: { title: string; split: AgeSplit }) {
  return (
    <tbody>
      <tr className="border-t border-sage-200">
        <th
          scope="rowgroup"
          colSpan={COLUMNS.length + 1}
          className="px-4 pt-4 pb-1.5 text-left text-[0.7rem] font-semibold tracking-[0.2em] text-sage-500 uppercase"
        >
          {title}
        </th>
      </tr>
      <Row label="Adults" counts={split.adults} />
      <Row label="Children" counts={split.children} />
      <Row label="Total" counts={split.total} strong />
    </tbody>
  );
}

export function HeadcountTable({ guests }: { guests: CountableGuest[] }) {
  const { day, evening, all } = getHeadcount(guests);

  return (
    <div className="overflow-x-auto rounded-2xl border border-sage-200 bg-cream-50">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <td />
            {COLUMNS.map((c) => (
              <th key={c.key} scope="col" className="px-2 py-3 text-right text-xs font-medium text-sage-600 last:pr-4">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <Group title="Day invites" split={day} />
        <Group title="Evening invites" split={evening} />
        <Group title="Everyone" split={all} />
      </table>
    </div>
  );
}
