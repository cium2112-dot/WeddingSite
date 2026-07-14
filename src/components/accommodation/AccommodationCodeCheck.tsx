"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { normalizeCode } from "@/lib/codes";

type Result =
  | { state: "idle" }
  | { state: "checking" }
  | { state: "eligible"; room: string | null; bookingUrl: string; pin: string }
  | { state: "ineligible" }
  | { state: "error" };

export function AccommodationCodeCheck({ initialCode = "" }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<Result>({ state: "idle" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = normalizeCode(code);
    if (!normalized) return;

    setResult({ state: "checking" });
    try {
      const res = await fetch(`/api/accommodation/${normalized}`);
      const body = await res.json();
      if (body.eligible) {
        setResult({ state: "eligible", room: body.room, bookingUrl: body.bookingUrl, pin: body.pin });
      } else {
        setResult({ state: "ineligible" });
      }
    } catch {
      setResult({ state: "error" });
    }
  }

  return (
    <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
      <p className="font-display text-lg text-sage-800">Staying in the house</p>
      <p className="mt-1 text-sm text-sage-600">
        A few households have a room reserved in Tyn Dŵr Hall itself. Enter
        your invitation code to check.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Invitation code"
          autoCapitalize="characters"
          className="flex-1 rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-center tracking-[0.15em] text-sage-800 uppercase focus:border-sage-600 focus:outline-none"
        />
        <Button type="submit" disabled={result.state === "checking"}>
          {result.state === "checking" ? "Checking…" : "Check"}
        </Button>
      </form>

      {result.state === "eligible" && (
        <div className="mt-4 rounded-xl bg-sage-100 p-4">
          <p className="text-sm font-medium text-sage-800">
            {result.room
              ? `You've been allocated the ${result.room} room in Tyn Dŵr Hall.`
              : "You've been allocated a room in Tyn Dŵr Hall."}
          </p>
          <p className="mt-2 text-sm text-sage-700">
            Please follow the link below to book your room and make payment.
            If you don&apos;t want or need the room, let Callum &amp; Beth
            know as soon as possible so it can be re-allocated.
          </p>
          <p className="mt-2 text-sm text-sage-700">
            Site PIN: <span className="font-semibold tracking-widest">{result.pin}</span>
          </p>
          <a
            href={result.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-full bg-sage-700 px-4 py-2 text-sm font-medium text-cream-50 hover:bg-sage-800"
          >
            Book your room →
          </a>
        </div>
      )}

      {result.state === "ineligible" && (
        <p className="mt-4 text-sm text-sage-600">
          No onsite room under that code — take a look at our favourite
          nearby places to stay below instead.
        </p>
      )}

      {result.state === "error" && (
        <p className="mt-4 text-sm text-terracotta">
          Something went wrong — please try again.
        </p>
      )}
    </div>
  );
}
