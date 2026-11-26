"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { HouseholdEditor, HouseholdDraft, GuestDraft } from "@/components/admin/HouseholdEditor";
import { InviteDialog } from "@/components/admin/InviteDialog";
import type { Guest, Household } from "@prisma/client";
import { describeAges } from "@/lib/headcount";

type HouseholdWithGuests = Household & { guests: Guest[] };

const ages = (guests: Guest[]) => {
  const children = guests.filter((g) => g.isChild).length;
  return describeAges(guests.length - children, children);
};

const emptyDraft = (): HouseholdDraft => ({
  label: "",
  contactEmail: "",
  accommodationEligible: false,
  accommodationLink: "",
  accommodationPin: "",
  guests: [{ firstName: "", lastName: "", inviteType: "DAY", isChild: false }],
});

function toDraft(h: HouseholdWithGuests): HouseholdDraft {
  return {
    label: h.label,
    contactEmail: h.contactEmail ?? "",
    accommodationEligible: h.accommodationEligible,
    accommodationLink: h.accommodationLink ?? "",
    accommodationPin: h.accommodationPin ?? "",
    guests: h.guests.map((g) => ({
      id: g.id,
      firstName: g.firstName,
      lastName: g.lastName,
      inviteType: g.inviteType as "DAY" | "EVENING",
      isChild: g.isChild,
    })),
  };
}

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "to-invite", label: "Not invited", match: (h: HouseholdWithGuests) => !h.invitedAt },
  { id: "invited", label: "Invited", match: (h: HouseholdWithGuests) => !!h.invitedAt },
  { id: "no-email", label: "No email", match: (h: HouseholdWithGuests) => !h.contactEmail },
] as const;

// Fixed time zone so the server and browser render the same date.
const shortDate = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Europe/London" }).format(date);

export function GuestManager({ households }: { households: HouseholdWithGuests[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [invitingId, setInvitingId] = useState<string | null>(null);
  const [filterId, setFilterId] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [search, setSearch] = useState("");

  const allGuests = households.flatMap((h) => h.guests);
  const inviting = households.find((h) => h.id === invitingId);
  const filter = FILTERS.find((f) => f.id === filterId)!;
  const query = search.trim().toLowerCase();
  const visible = households.filter(
    (h) =>
      (h.id === editingId || filter.match(h)) &&
      (!query ||
        [h.label, h.code, h.contactEmail ?? "", ...h.guests.map((g) => `${g.firstName} ${g.lastName}`)]
          .join(" ")
          .toLowerCase()
          .includes(query))
  );

  async function handleResetInvite(id: string, label: string) {
    if (!confirm(`Reset "${label}" to not invited? This doesn't unsend an email you've already sent.`)) return;
    const res = await fetch(`/api/admin/guests/${id}/invite`, { method: "DELETE" });
    if (!res.ok) alert("Couldn't reset the invitation. Please try again.");
    router.refresh();
  }

  async function handleCreate(draft: HouseholdDraft) {
    setSaving(true);
    await fetch("/api/admin/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    setSaving(false);
    setAdding(false);
    router.refresh();
  }

  async function handleSaveEdit(id: string, original: HouseholdWithGuests, draft: HouseholdDraft) {
    setSaving(true);

    await fetch(`/api/admin/guests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: draft.label,
        contactEmail: draft.contactEmail,
        accommodationEligible: draft.accommodationEligible,
        accommodationLink: draft.accommodationLink,
        accommodationPin: draft.accommodationPin,
      }),
    });

    const originalIds = new Set(original.guests.map((g) => g.id));
    const draftIds = new Set(draft.guests.filter((g) => g.id).map((g) => g.id));

    const toDelete = original.guests.filter((g) => !draftIds.has(g.id));
    const toUpdate = draft.guests.filter((g): g is GuestDraft & { id: string } => !!g.id && originalIds.has(g.id));
    const toCreate = draft.guests.filter((g) => !g.id);

    await Promise.all([
      ...toDelete.map((g) => fetch(`/api/admin/guests/${id}/guests/${g.id}`, { method: "DELETE" })),
      ...toUpdate.map((g) =>
        fetch(`/api/admin/guests/${id}/guests/${g.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(g),
        })
      ),
      ...toCreate.map((g) =>
        fetch(`/api/admin/guests/${id}/guests`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(g),
        })
      ),
    ]);

    setSaving(false);
    setEditingId(null);
    router.refresh();
  }

  async function handleDelete(id: string, label: string) {
    if (!confirm(`Delete household "${label}"? This can't be undone.`)) return;
    await fetch(`/api/admin/guests/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-sage-800">Guests</h1>
          <p className="mt-1 text-sm text-sage-600">
            {households.length} households · {allGuests.length} guests ({ages(allGuests)})
          </p>
        </div>
        {!adding && (
          <Button onClick={() => setAdding(true)} className="text-sm">
            + Add household
          </Button>
        )}
      </div>

      {adding && (
        <HouseholdEditor
          initial={emptyDraft()}
          onCancel={() => setAdding(false)}
          onSave={handleCreate}
          saving={saving}
        />
      )}

      <div className="flex flex-wrap items-center gap-2">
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
            {f.label} <span className="tabular-nums">({households.filter(f.match).length})</span>
          </button>
        ))}
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, code or email"
          aria-label="Search households"
          className="min-w-52 flex-1 rounded-full border border-sage-300 bg-cream-50 px-4 py-2 text-sm text-sage-800 focus:border-sage-600 focus:outline-none"
        />
      </div>

      {inviting && (
        <InviteDialog
          key={inviting.id}
          household={inviting}
          onClose={() => setInvitingId(null)}
          onChanged={() => router.refresh()}
        />
      )}

      <div className="space-y-3">
        {visible.length === 0 && <p className="text-sm text-sage-600">No households match.</p>}
        {visible.map((h) => (
          <div key={h.id} className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
            {editingId === h.id ? (
              <HouseholdEditor
                initial={toDraft(h)}
                onCancel={() => setEditingId(null)}
                onSave={(draft) => handleSaveEdit(h.id, h, draft)}
                saving={saving}
              />
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg text-sage-800">{h.label}</p>
                    <p className="text-sm text-sage-600">{ages(h.guests)}</p>
                    <p className={`text-sm break-all ${h.contactEmail ? "text-sage-600" : "text-terracotta"}`}>
                      {h.contactEmail ?? "No email yet"}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-sm text-sage-600">
                      <span className="tracking-widest">{h.code}</span>
                      <CopyButton value={h.code} label="Copy code" />
                      {h.accommodationEligible && (
                        <span className="rounded-full bg-sage-100 px-2 py-0.5 text-xs">Accommodation</span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {h.invitedAt ? (
                      <>
                        <span className="rounded-full bg-sage-700 px-3 py-1 text-xs text-cream-50">
                          ✓ Invited {shortDate(h.invitedAt)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInvitingId(h.id)}
                          className="cursor-pointer rounded-full px-2 py-1 text-xs text-sage-700 underline"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResetInvite(h.id, h.label)}
                          className="cursor-pointer rounded-full px-2 py-1 text-xs text-sage-700 underline"
                        >
                          Reset
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setInvitingId(h.id)}
                        className="cursor-pointer rounded-full border border-sage-700 bg-sage-700 px-4 py-1 text-xs font-semibold text-cream-50 hover:bg-sage-800"
                      >
                        ✉ Invite
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setEditingId(h.id)}
                      className="cursor-pointer rounded-full border border-sage-300 px-3 py-1 text-xs text-sage-700 hover:bg-sage-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(h.id, h.label)}
                      className="cursor-pointer rounded-full border border-terracotta px-3 py-1 text-xs text-terracotta hover:bg-terracotta/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-sage-700">
                  {h.guests.map((g) => (
                    <li key={g.id} className="flex items-center gap-2">
                      <span>
                        {g.firstName} {g.lastName}
                      </span>
                      <span className="text-xs text-sage-500">
                        {g.inviteType.toLowerCase()}
                        {g.isChild ? " · child" : ""} ·{" "}
                        {g.attending === null ? "no response" : g.attending ? "attending" : "not attending"}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
