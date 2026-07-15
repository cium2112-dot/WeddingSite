import Link from "next/link";
import { getDashboardStats } from "@/lib/admin-stats";
import { ResetRsvpsButton } from "@/components/admin/ResetRsvpsButton";

export const dynamic = "force-dynamic";

function StatTile({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
      <p className="text-2xl font-semibold text-sage-800">{value}</p>
      <p className="mt-1 text-sm text-sage-600">{label}</p>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const exports = [
    { href: "/api/admin/export/full", label: "Full RSVP data" },
    { href: "/api/admin/export/catering", label: "Catering (meal counts)" },
    { href: "/api/admin/export/allergies", label: "Allergies & dietary" },
    { href: "/api/admin/export/accommodation", label: "Accommodation guests" },
    { href: "/api/admin/export/non-responders", label: "Non-responders" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-sage-800">Dashboard</h1>
          <p className="mt-1 text-sm text-sage-600">
            {stats.totalHouseholds} households · {stats.totalInvited} guests invited
          </p>
        </div>
        <ResetRsvpsButton />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatTile label="Total invited" value={stats.totalInvited} />
        <StatTile label="Households responded" value={stats.respondedHouseholds} />
        <StatTile label="Attending" value={stats.attendingCount} />
        <StatTile label="Declined" value={stats.declinedCount} />
        <StatTile label="Day guests" value={stats.dayGuestCount} />
        <StatTile label="Evening guests" value={stats.eveningGuestCount} />
        <StatTile label="Accommodation guests" value={stats.accommodationHouseholds.length} />
        <StatTile label="Non-responders" value={stats.nonResponders.length} />
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Meal totals</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {Object.keys(stats.mealTotals).length === 0 && (
            <p className="text-sm text-sage-600">No meal choices submitted yet.</p>
          )}
          {Object.entries(stats.mealTotals).map(([meal, count]) => (
            <div key={meal} className="rounded-full bg-sage-100 px-4 py-2 text-sm text-sage-700">
              {meal}: <span className="font-semibold">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Allergies &amp; dietary requirements</h2>
        <div className="mt-3 space-y-2">
          {stats.allergyList.length === 0 && (
            <p className="text-sm text-sage-600">None recorded yet.</p>
          )}
          {stats.allergyList.map((a, i) => (
            <div key={i} className="rounded-xl border border-sage-200 bg-cream-50 p-3 text-sm">
              <span className="font-medium text-sage-800">{a.name}</span>
              <span className="text-sage-500"> ({a.household})</span> — {a.allergies}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">
          Responded <span className="text-base font-normal text-sage-500">({stats.responded.length})</span>
        </h2>
        <div className="mt-3 space-y-2">
          {stats.responded.length === 0 && (
            <p className="text-sm text-sage-600">No responses yet.</p>
          )}
          {stats.responded.map((h) => (
            <div key={h.id} className="rounded-xl border border-sage-200 bg-cream-50 p-3 text-sm">
              <span className="font-medium text-sage-800">{h.label}</span>
              <span className="text-sage-500"> — code {h.code}</span>
              <ul className="mt-1 space-y-0.5">
                {h.guests.map((g) => (
                  <li key={g.id} className="text-sage-600">
                    {g.firstName} {g.lastName} —{" "}
                    <span className={g.attending ? "text-sage-700" : "text-terracotta"}>
                      {g.attending ? "attending" : "not attending"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">
          Non-responders <span className="text-base font-normal text-sage-500">({stats.nonResponders.length})</span>
        </h2>
        <div className="mt-3 space-y-2">
          {stats.nonResponders.length === 0 && (
            <p className="text-sm text-sage-600">Everyone has responded!</p>
          )}
          {stats.nonResponders.map((h) => (
            <div key={h.id} className="rounded-xl border border-sage-200 bg-cream-50 p-3 text-sm">
              <span className="font-medium text-sage-800">{h.label}</span>
              <span className="text-sage-500"> — code {h.code}</span>
              <p className="mt-1 text-sage-600">
                {h.guests.map((g) => `${g.firstName} ${g.lastName}`).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Exports</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {exports.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="rounded-full border border-sage-300 bg-cream-50 px-4 py-2 text-sm text-sage-700 hover:bg-sage-100"
            >
              {e.label} ↓
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
