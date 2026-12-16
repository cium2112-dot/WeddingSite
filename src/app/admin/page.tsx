import Link from "next/link";
import { getDashboardStats } from "@/lib/admin-stats";
import { ResetRsvpsButton } from "@/components/admin/ResetRsvpsButton";
import { HeadcountTable } from "@/components/admin/HeadcountTable";
import { GuestBreakdown } from "@/components/admin/GuestBreakdown";
import { SongsAndMessages } from "@/components/admin/SongsAndMessages";
import { WineSplit } from "@/components/admin/WineSplit";
import { wineSplit } from "@/lib/wine";
import { describeAges, type AgeSplit, type Tally } from "@/lib/headcount";

export const dynamic = "force-dynamic";

function StatTile({ label, value, detail }: { label: string; value: number | string; detail?: string }) {
  return (
    <div className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
      <p className="text-2xl font-semibold text-sage-800">{value}</p>
      <p className="mt-1 text-sm text-sage-600">{label}</p>
      {detail && <p className="mt-1 text-xs text-sage-500">{detail}</p>}
    </div>
  );
}

function AgeTile({ label, split, status }: { label: string; split: AgeSplit; status: keyof Tally }) {
  return (
    <StatTile
      label={label}
      value={split.total[status]}
      detail={describeAges(split.adults[status], split.children[status])}
    />
  );
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const { day, evening, all } = stats.headcount;
  const householdLabels = new Map(stats.households.map((h) => [h.id, h.label]));

  const exports = [
    { href: "/api/admin/export/full", label: "Full RSVP data" },
    { href: "/api/admin/export/headcount", label: "Headcount (adults & children)" },
    { href: "/api/admin/export/catering", label: "Catering (meal counts)" },
    { href: "/api/admin/export/allergies", label: "Allergies & dietary" },
    { href: "/api/admin/export/accommodation", label: "Accommodation guests" },
    { href: "/api/admin/export/non-responders", label: "Non-responders" },
    { href: "/api/admin/export/songs-messages", label: "Songs & messages" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-sage-800">Dashboard</h1>
          <p className="mt-1 text-sm text-sage-600">
            {stats.totalHouseholds} households · {stats.totalInvited} guests invited (
            {describeAges(all.adults.invited, all.children.invited)})
          </p>
        </div>
        <ResetRsvpsButton />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <AgeTile label="Total invited" split={all} status="invited" />
        <AgeTile label="Attending" split={all} status="attending" />
        <AgeTile label="Declined" split={all} status="declined" />
        <AgeTile label="Awaiting reply" split={all} status="awaiting" />
        <AgeTile label="Day invites" split={day} status="invited" />
        <AgeTile label="Evening invites" split={evening} status="invited" />
        <StatTile
          label="Households responded"
          value={stats.respondedHouseholds}
          detail={`of ${stats.totalHouseholds}`}
        />
        <StatTile label="Accommodation households" value={stats.accommodationHouseholds.length} />
        <StatTile
          label="Invitations sent"
          value={stats.households.filter((h) => h.invitedAt).length}
          detail={`of ${stats.totalHouseholds} households`}
        />
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Headcount breakdown</h2>
        <p className="mt-1 text-sm text-sage-600">
          Confirmed so far — day guests:{" "}
          <strong className="font-semibold">{day.total.attending}</strong> (
          {describeAges(day.adults.attending, day.children.attending)}). Evening, including day
          guests: <strong className="font-semibold">{all.total.attending}</strong> (
          {describeAges(all.adults.attending, all.children.attending)}).
        </p>
        <div className="mt-3">
          <HeadcountTable guests={stats.guests} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Who&apos;s who</h2>
        <div className="mt-3">
          <GuestBreakdown
            guests={stats.guests.map((g) => ({
              id: g.id,
              name: `${g.firstName} ${g.lastName}`,
              household: householdLabels.get(g.householdId) ?? "",
              inviteType: g.inviteType,
              isChild: g.isChild,
              attending: g.attending,
              mealChoice: g.mealChoice,
              winePreference: g.winePreference,
            }))}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Songs &amp; messages</h2>
        <div className="mt-3">
          <SongsAndMessages households={stats.households} />
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Meal totals</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {Object.keys(stats.mealTotals).length === 0 && (
            <p className="text-sm text-sage-600">No meal choices submitted yet.</p>
          )}
          {Object.entries(stats.mealTotals).map(([meal, count]) => (
            <div key={meal} className="rounded-full bg-sage-100 px-4 py-2 text-sm text-sage-700">
              {meal}: <span className="font-semibold">{count.adults + count.children}</span>
              <span className="text-sage-500"> ({describeAges(count.adults, count.children)})</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl text-sage-800">Wine split</h2>
        <div className="mt-3">
          <WineSplit split={wineSplit(stats.guests)} />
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
                    {g.firstName} {g.lastName}
                    <span className="text-xs text-sage-500">
                      {" "}
                      ({g.inviteType.toLowerCase()} {g.isChild ? "child" : "adult"})
                    </span>{" "}
                    —{" "}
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
                {h.guests
                  .map((g) => `${g.firstName} ${g.lastName}${g.isChild ? " (child)" : ""}`)
                  .join(", ")}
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
