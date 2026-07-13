"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export type GuestDraft = {
  id?: string;
  firstName: string;
  lastName: string;
  inviteType: "DAY" | "EVENING";
  isChild: boolean;
};

export type HouseholdDraft = {
  label: string;
  contactEmail: string;
  accommodationEligible: boolean;
  accommodationLink: string;
  accommodationPin: string;
  guests: GuestDraft[];
};

const emptyGuest = (): GuestDraft => ({
  firstName: "",
  lastName: "",
  inviteType: "DAY",
  isChild: false,
});

export function HouseholdEditor({
  initial,
  onCancel,
  onSave,
  saving,
}: {
  initial: HouseholdDraft;
  onCancel: () => void;
  onSave: (draft: HouseholdDraft) => void;
  saving: boolean;
}) {
  const [draft, setDraft] = useState<HouseholdDraft>(initial);

  function updateGuest(index: number, patch: Partial<GuestDraft>) {
    setDraft((d) => ({
      ...d,
      guests: d.guests.map((g, i) => (i === index ? { ...g, ...patch } : g)),
    }));
  }

  function removeGuest(index: number) {
    setDraft((d) => ({ ...d, guests: d.guests.filter((_, i) => i !== index) }));
  }

  return (
    <div className="space-y-4 rounded-2xl border border-sage-300 bg-cream-50 p-5">
      <div>
        <label className="block text-sm font-medium text-sage-700">Household label</label>
        <input
          value={draft.label}
          onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-sage-300 bg-cream-50 px-3 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-sage-700">Contact email</label>
        <input
          value={draft.contactEmail}
          onChange={(e) => setDraft((d) => ({ ...d, contactEmail: e.target.value }))}
          className="mt-1 w-full rounded-lg border border-sage-300 bg-cream-50 px-3 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-sage-700">Guests</p>
        {draft.guests.map((g, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2 rounded-lg bg-cream-200/60 p-2">
            <input
              value={g.firstName}
              onChange={(e) => updateGuest(i, { firstName: e.target.value })}
              placeholder="First name"
              className="w-28 rounded border border-sage-300 bg-cream-50 px-2 py-1 text-sm"
            />
            <input
              value={g.lastName}
              onChange={(e) => updateGuest(i, { lastName: e.target.value })}
              placeholder="Last name"
              className="w-28 rounded border border-sage-300 bg-cream-50 px-2 py-1 text-sm"
            />
            <select
              value={g.inviteType}
              onChange={(e) => updateGuest(i, { inviteType: e.target.value as "DAY" | "EVENING" })}
              className="rounded border border-sage-300 bg-cream-50 px-2 py-1 text-sm"
            >
              <option value="DAY">Day</option>
              <option value="EVENING">Evening</option>
            </select>
            <label className="flex items-center gap-1 text-xs text-sage-600">
              <input
                type="checkbox"
                checked={g.isChild}
                onChange={(e) => updateGuest(i, { isChild: e.target.checked })}
              />
              Child
            </label>
            <button
              type="button"
              onClick={() => removeGuest(i)}
              className="cursor-pointer text-xs text-terracotta"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setDraft((d) => ({ ...d, guests: [...d.guests, emptyGuest()] }))}
          className="cursor-pointer text-sm text-sage-700 underline"
        >
          + Add guest
        </button>
      </div>

      <div className="space-y-2 rounded-lg bg-cream-200/60 p-3">
        <label className="flex items-center gap-2 text-sm font-medium text-sage-700">
          <input
            type="checkbox"
            checked={draft.accommodationEligible}
            onChange={(e) => setDraft((d) => ({ ...d, accommodationEligible: e.target.checked }))}
          />
          Onsite accommodation eligible
        </label>
        {draft.accommodationEligible && (
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              value={draft.accommodationLink}
              onChange={(e) => setDraft((d) => ({ ...d, accommodationLink: e.target.value }))}
              placeholder="Room name/note, or a booking URL"
              className="rounded border border-sage-300 bg-cream-50 px-2 py-1 text-sm"
            />
            <input
              value={draft.accommodationPin}
              onChange={(e) => setDraft((d) => ({ ...d, accommodationPin: e.target.value }))}
              placeholder="PIN (leave blank to auto-generate)"
              className="rounded border border-sage-300 bg-cream-50 px-2 py-1 text-sm"
            />
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="button" disabled={saving} onClick={() => onSave(draft)}>
          {saving ? "Saving…" : "Save"}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
