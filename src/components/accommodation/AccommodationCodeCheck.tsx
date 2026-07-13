"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { normalizeCode } from "@/lib/codes";

type Result =
  | { state: "idle" }
  | { state: "checking" }
  | { state: "eligible"; link: string | null; pin: string | null }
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
        setResult({ state: "eligible", link: body.link, pin: body.pin });
      } else {
        setResult({ state: "ineligible" });
      }
    } catch {
      setResult({ state: "error" });
    }
  }

  return (
    <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6">
      <p className="font-display text-lg text-sage-800">Onsite accommodation</p>
      <p className="mt-1 text-sm text-sage-600">
        Some households have access to onsite accommodation. Enter your
        invitation code to check.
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
            You have a room reserved at Tyn Dŵr Hall.
          </p>
          {result.link && !result.link.startsWith("http") && (
            <p className="mt-1 text-sm text-sage-700">{result.link}</p>
          )}
          {result.pin && (
            <p className="mt-1 text-sm text-sage-700">
              Booking PIN: <span className="font-semibold tracking-widest">{result.pin}</span>
            </p>
          )}
          {result.link && result.link.startsWith("http") && (
            <a
              href={result.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-medium text-sage-800 underline"
            >
              Open booking link →
            </a>
          )}
        </div>
      )}

      {result.state === "ineligible" && (
        <p className="mt-4 text-sm text-sage-600">
          That code doesn&apos;t have onsite accommodation access — see the
          nearby suggestions below instead.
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
