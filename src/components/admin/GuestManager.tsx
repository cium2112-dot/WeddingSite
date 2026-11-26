"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { HouseholdEditor, HouseholdDraft, GuestDraft } from "@/components/admin/HouseholdEditor";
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

export function GuestManager({ households }: { households: HouseholdWithGuests[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const allGuests = households.flatMap((h) => h.guests);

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

      <div className="space-y-3">
        {households.map((h) => (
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
                    <div className="mt-1 flex items-center gap-2 text-sm text-sage-600">
                      <span className="tracking-widest">{h.code}</span>
                      <CopyButton value={h.code} label="Copy code" />
                      {h.accommodationEligible && (
                        <span className="rounded-full bg-sage-100 px-2 py-0.5 text-xs">Accommodation</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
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
