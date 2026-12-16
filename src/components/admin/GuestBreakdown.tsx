"use client";

import { useState } from "react";
import { mealLabel } from "@/lib/meals";
import { wineLabel } from "@/lib/wine";

export type BreakdownGuest = {
  id: string;
  name: string;
  household: string;
  inviteType: string;
  isChild: boolean;
  attending: boolean | null;
  mealChoice: string | null;
  winePreference: string | null;
};

const FILTERS = [
  { id: "attending", label: "Attending", match: (g: BreakdownGuest) => g.attending === true },
  { id: "awaiting", label: "Awaiting reply", match: (g: BreakdownGuest) => g.attending === null },
  { id: "declined", label: "Declined", match: (g: BreakdownGuest) => g.attending === false },
  { id: "invited", label: "All invited", match: () => true },
] as const;

const GROUPS = [
  { title: "Day · Adults", evening: false, child: false },
  { title: "Day · Children", evening: false, child: true },
  { title: "Evening · Adults", evening: true, child: false },
  { title: "Evening · Children", evening: true, child: true },
];

// Names behind the numbers: pick a status, see exactly who is in each group.
export function GuestBreakdown({ guests }: { guests: BreakdownGuest[] }) {
  const [filterId, setFilterId] = useState<(typeof FILTERS)[number]["id"]>("attending");
  const filter = FILTERS.find((f) => f.id === filterId)!;
  const filtered = guests.filter(filter.match);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guests by reply">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={f.id === filterId}
            onClick={() => setFilterId(f.id)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${
              f.id === filterId
                ? "border-sage-700 bg-sage-700 text-cream-50"
                : "border-sage-300 bg-cream-50 text-sage-700 hover:bg-sage-100"
            }`}
          >
            {f.label} <span className="tabular-nums">({guests.filter(f.match).length})</span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
        {GROUPS.map((group) => {
          const people = filtered
            .filter((g) => (g.inviteType === "EVENING") === group.evening && g.isChild === group.child)
            .sort((a, b) => a.household.localeCompare(b.household) || a.name.localeCompare(b.name));

          return (
            <div key={group.title} className="rounded-2xl border border-sage-200 bg-cream-50 p-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg text-sage-800">{group.title}</h3>
                <span className="text-lg font-semibold text-sage-800 tabular-nums">{people.length}</span>
              </div>
              {people.length === 0 ? (
                <p className="mt-2 text-sm text-sage-500">No one in this group.</p>
              ) : (
                <ul className="mt-2 max-h-72 divide-y divide-sage-100 overflow-y-auto text-sm">
                  {people.map((g) => (
                    <li key={g.id} className="flex items-baseline justify-between gap-3 py-1.5">
                      <span className="text-sage-800">
                        {g.name}
                        <span className="block text-xs text-sage-500">{g.household}</span>
                      </span>
                      <span className="shrink-0 text-xs text-sage-500">
                        {filterId === "invited"
                          ? g.attending === null
                            ? "awaiting"
                            : g.attending
                              ? "attending"
                              : "declined"
                          : g.attending
                            ? [mealLabel(g.mealChoice), wineLabel(g.winePreference) && `${wineLabel(g.winePreference)} wine`]
                                .filter(Boolean)
                                .join(" · ")
                            : ""}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
