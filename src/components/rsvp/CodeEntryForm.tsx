"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { forgetGuest, useRememberedGuest } from "@/lib/remembered-guest";
import { normalizeCode } from "@/lib/codes";

export function CodeEntryForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const guest = useRememberedGuest();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const normalized = normalizeCode(code);
    if (!normalized) {
      setError("Please enter your invitation code.");
      return;
    }
    setChecking(true);
    setError(null);
    const res = await fetch(`/api/rsvp/${normalized}`);
    setChecking(false);
    if (!res.ok) {
      setError("We couldn't find that code — please check your invitation and try again.");
      return;
    }
    router.push(`/rsvp/${normalized}`);
  }

  if (guest) {
    return (
      <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-sage-200 bg-cream-50 p-7">
        <p className="text-sm text-sage-500">Welcome back</p>
        <p className="mt-1 font-display text-2xl font-light text-sage-800 italic">{guest.names}</p>
        <ButtonLink href={`/rsvp/${guest.code}`} className="mt-5 w-full">
          Continue to your RSVP
        </ButtonLink>
        <button
          type="button"
          onClick={forgetGuest}
          className="mt-4 cursor-pointer text-sm text-sage-500 underline underline-offset-4 hover:text-sage-800"
        >
          Not you? Enter a different code
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-sm">
      <label htmlFor="code" className="block text-sm font-medium text-sage-700">
        Your invitation code
      </label>
      <input
        id="code"
        name="code"
        autoComplete="off"
        autoCapitalize="characters"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="e.g. 7F3K9QZ"
        className="mt-2 w-full rounded-xl border border-sage-300 bg-cream-50 px-4 py-3 text-center text-lg tracking-[0.2em] text-sage-800 uppercase placeholder:tracking-normal placeholder:text-sage-400 focus:border-sage-600 focus:outline-none"
      />
      {error && <p className="mt-2 text-sm text-terracotta">{error}</p>}
      <Button type="submit" disabled={checking} className="mt-4 w-full">
        {checking ? "Checking…" : "Continue"}
      </Button>
      <p className="mt-4 text-center text-xs text-sage-500">
        Your code is printed on your invitation. Trouble finding it? Get in
        touch with Beth &amp; Callum directly.
      </p>
    </form>
  );
}
