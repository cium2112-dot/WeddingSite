"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { weddingConfig } from "@/lib/wedding-config";
import { rememberGuest } from "@/lib/remembered-guest";
import { joinNames } from "@/lib/names";
import type { Guest, Household } from "@prisma/client";

type GuestState = {
  id: string;
  attending: boolean | null;
  mealChoice: string | null;
  allergies: string;
  accessibilityNeeds: string;
};

const MEAL_LABELS: Record<string, string> = {
  MEAT: "Meat",
  VEGETARIAN: "Vegetarian",
  VEGAN: "Vegan",
  CHILD: "Child's meal",
};

function MenuDetails({ choice }: { choice: "MEAT" | "VEGETARIAN" | "VEGAN" }) {
  const menu = choice === "MEAT" ? weddingConfig.menu.meat : weddingConfig.menu.vegetarian;
  return (
    <div className="mt-3 space-y-2 rounded-xl bg-sage-100 p-4 text-sm text-sage-700">
      <p className="font-display text-base text-sage-800">{menu.label}</p>
      <p>
        <span className="font-medium text-sage-800">Starter — </span>
        {menu.starter}
      </p>
      <p>
        <span className="font-medium text-sage-800">Main — </span>
        {menu.main}
      </p>
      <p>
        <span className="font-medium text-sage-800">Dessert — </span>
        {menu.dessert}
      </p>
    </div>
  );
}

export function RsvpForm({
  household,
}: {
  household: Household & { guests: Guest[] };
}) {
  const router = useRouter();
  const [guests, setGuests] = useState<GuestState[]>(
    household.guests.map((g) => ({
      id: g.id,
      attending: g.attending,
      mealChoice: g.mealChoice,
      allergies: g.allergies ?? "",
      accessibilityNeeds: g.accessibilityNeeds ?? "",
    }))
  );
  const [contactEmail, setContactEmail] = useState(household.contactEmail ?? "");
  const [songRequest, setSongRequest] = useState(household.songRequest ?? "");
  const [messageToCouple, setMessageToCouple] = useState(household.messageToCouple ?? "");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function updateGuest(id: string, patch: Partial<GuestState>) {
    setGuests((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const incomplete = guests.find((g) => g.attending === null);
    if (incomplete) {
      setError("Please let us know whether each guest is attending.");
      return;
    }

    setStatus("saving");
    setError(null);

    const res = await fetch(`/api/rsvp/${household.code}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: household.code,
        guests: guests.map((g) => ({
          id: g.id,
          attending: !!g.attending,
          mealChoice: g.attending ? g.mealChoice : null,
          allergies: g.allergies,
          accessibilityNeeds: g.accessibilityNeeds,
        })),
        songRequest,
        messageToCouple,
        contactEmail,
      }),
    }).catch(() => null);

    if (!res?.ok) {
      const body = (await res?.json().catch(() => null)) ?? {};
      setStatus("error");
      setError(body.error ?? "Something went wrong — please try again.");
      return;
    }

    setStatus("saved");

    // Every guest goes on to their accommodation once they've replied.
    rememberGuest({ code: household.code, names: joinNames(household.guests.map((g) => g.firstName)) });
    const reply = guests.some((g) => g.attending) ? "saved" : "declined";
    router.push(`/accommodation?code=${household.code}&rsvp=${reply}`);
  }

  if (status === "saved") {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-sage-200 bg-cream-50 p-8 text-center" role="status">
        <h2 className="font-display text-2xl text-sage-800">Thank you!</h2>
        <p className="mt-3 text-sage-700">Your RSVP is saved. Taking you to your accommodation…</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-8">
      <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6 text-center">
        <p className="text-sm text-sage-500">RSVP for</p>
        <p className="font-display text-2xl text-sage-800">{household.label}</p>
      </div>

      <div className="space-y-5">
        {guests.map((guest) => {
          const original = household.guests.find((g) => g.id === guest.id)!;
          const isEvening = original.inviteType === "EVENING";
          const mealOptions = original.isChild
            ? ["CHILD"]
            : (["MEAT", "VEGETARIAN", "VEGAN"] as const);

          return (
            <div key={guest.id} className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-xl text-sage-800">
                  {original.firstName} {original.lastName}
                </p>
                <span className="rounded-full bg-sage-100 px-3 py-1 text-xs font-medium tracking-wide text-sage-600 uppercase">
                  {isEvening ? "Evening guest" : "Day guest"}
                </span>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => updateGuest(guest.id, { attending: true })}
                  className={`flex-1 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    guest.attending === true
                      ? "border-sage-700 bg-sage-700 text-cream-50"
                      : "border-sage-300 text-sage-700 hover:bg-sage-100"
                  }`}
                >
                  Joyfully attending
                </button>
                <button
                  type="button"
                  onClick={() => updateGuest(guest.id, { attending: false })}
                  className={`flex-1 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    guest.attending === false
                      ? "border-terracotta bg-terracotta text-cream-50"
                      : "border-sage-300 text-sage-700 hover:bg-sage-100"
                  }`}
                >
                  Can&apos;t make it
                </button>
              </div>

              {guest.attending && (
                <div className="mt-5 space-y-4">
                  {!isEvening && (
                    <div>
                      <label className="block text-sm font-medium text-sage-700">Meal choice</label>
                      {!original.isChild && (
                        <p className="mt-1 text-xs text-sage-500">{weddingConfig.menu.note}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-2">
                        {mealOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => updateGuest(guest.id, { mealChoice: option })}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors ${
                              guest.mealChoice === option
                                ? "border-sage-700 bg-sage-700 text-cream-50"
                                : "border-sage-300 text-sage-700 hover:bg-sage-100"
                            }`}
                          >
                            {MEAL_LABELS[option]}
                          </button>
                        ))}
                      </div>
                      {(guest.mealChoice === "MEAT" || guest.mealChoice === "VEGETARIAN" || guest.mealChoice === "VEGAN") && (
                        <MenuDetails choice={guest.mealChoice} />
                      )}
                    </div>
                  )}

                  <div>
                    <label htmlFor={`allergies-${guest.id}`} className="block text-sm font-medium text-sage-700">
                      Allergies &amp; dietary requirements
                    </label>
                    <p className="mt-1 text-xs text-sage-500">{weddingConfig.allergyNotice}</p>
                    <textarea
                      id={`allergies-${guest.id}`}
                      value={guest.allergies}
                      onChange={(e) => updateGuest(guest.id, { allergies: e.target.value })}
                      rows={2}
                      className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
                      placeholder="e.g. coeliac, dairy-free, no allergies"
                    />
                  </div>

                  <div>
                    <label htmlFor={`access-${guest.id}`} className="block text-sm font-medium text-sage-700">
                      Accessibility needs
                    </label>
                    <textarea
                      id={`access-${guest.id}`}
                      value={guest.accessibilityNeeds}
                      onChange={(e) => updateGuest(guest.id, { accessibilityNeeds: e.target.value })}
                      rows={2}
                      className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
                      placeholder="e.g. step-free access, hearing loop"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6 space-y-4">
        <div>
          <label htmlFor="contactEmail" className="block text-sm font-medium text-sage-700">
            Contact email
          </label>
          <p className="mt-1 text-xs text-sage-500">So we can send your RSVP confirmation.</p>
          <input
            id="contactEmail"
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="songRequest" className="block text-sm font-medium text-sage-700">
            Song request
          </label>
          <input
            id="songRequest"
            value={songRequest}
            onChange={(e) => setSongRequest(e.target.value)}
            className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
            placeholder="What will get you on the dance floor?"
          />
        </div>
        <div>
          <label htmlFor="messageToCouple" className="block text-sm font-medium text-sage-700">
            A message for Beth &amp; Callum
          </label>
          <textarea
            id="messageToCouple"
            value={messageToCouple}
            onChange={(e) => setMessageToCouple(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-sage-800 focus:border-sage-600 focus:outline-none"
          />
        </div>
      </div>

      {error && <p className="text-center text-sm text-terracotta">{error}</p>}

      <Button type="submit" disabled={status === "saving"} className="w-full">
        {status === "saving" ? "Saving…" : "Submit RSVP"}
      </Button>
    </form>
  );
}
