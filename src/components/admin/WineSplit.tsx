import type { wineSplit } from "@/lib/wine";

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

export function WineSplit({ split }: { split: ReturnType<typeof wineSplit> }) {
  const chosen = split.red + split.white;
  const redShare = percent(split.red, chosen);

  return (
    <div className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
      {chosen === 0 ? (
        <p className="text-sm text-sage-600">No wine choices submitted yet.</p>
      ) : (
        <>
          <div className="flex items-end justify-between gap-4">
            <p className="text-sm text-sage-600">
              <span className="block text-2xl font-semibold text-[#7a2e3a] tabular-nums">{redShare}%</span>
              Red · {split.red} {split.red === 1 ? "guest" : "guests"}
            </p>
            <p className="text-right text-sm text-sage-600">
              <span className="block text-2xl font-semibold text-gold tabular-nums">{100 - redShare}%</span>
              White · {split.white} {split.white === 1 ? "guest" : "guests"}
            </p>
          </div>
          {/* The figures above carry the information; the bar is decoration. */}
          <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-sage-100" aria-hidden="true">
            <span className="bg-[#7a2e3a]" style={{ width: `${redShare}%` }} />
            <span className="bg-gold-soft" style={{ width: `${100 - redShare}%` }} />
          </div>
        </>
      )}
      <p className="mt-3 text-xs text-sage-500">
        Adult day guests attending: {split.total}
        {split.unanswered > 0 && ` · ${split.unanswered} with no wine choice`}
      </p>
    </div>
  );
}
