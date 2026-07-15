"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { normalizeCode } from "@/lib/codes";
import { WhereToStay } from "@/components/accommodation/WhereToStay";

const STORAGE_KEY = "bcw_accommodation_code";

type FlowState =
  | { kind: "entry" }
  | { kind: "checking" }
  | { kind: "eligible"; room: string | null; bookingUrl: string; pin: string }
  | { kind: "ineligible" }
  | { kind: "notfound" }
  | { kind: "error" };

export function AccommodationCodeCheck({ initialCode = "" }: { initialCode?: string }) {
  const [code, setCode] = useState(initialCode);
  const [state, setState] = useState<FlowState>({ kind: "entry" });

  async function check(rawCode: string) {
    const normalized = normalizeCode(rawCode);
    if (!normalized) return;

    setState({ kind: "checking" });
    try {
      const res = await fetch(`/api/accommodation/${normalized}`);
      const body = await res.json();

      if (!body.found) {
        setState({ kind: "notfound" });
        return;
      }

      localStorage.setItem(STORAGE_KEY, normalized);

      if (body.eligible) {
        setState({ kind: "eligible", room: body.room, bookingUrl: body.bookingUrl, pin: body.pin });
      } else {
        setState({ kind: "ineligible" });
      }
    } catch {
      setState({ kind: "error" });
    }
  }

  useEffect(() => {
    const remembered = initialCode || localStorage.getItem(STORAGE_KEY);
    if (remembered) {
      // Deferred a tick so the initial state update isn't synchronous
      // within the effect body (avoids a cascading-render footgun).
      queueMicrotask(() => check(remembered));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function forgetCode() {
    localStorage.removeItem(STORAGE_KEY);
    setCode("");
    setState({ kind: "entry" });
  }

  if (state.kind === "eligible") {
    return (
      <div className="mx-auto max-w-xl space-y-3">
        <div className="rounded-2xl border border-sage-200 bg-cream-50 p-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-sage-500 uppercase">Staying in the house</p>
          <p className="mt-3 font-display text-2xl text-sage-800">
            {state.room ? `You've been allocated the ${state.room} room` : "You've been allocated a room"}
          </p>
          <p className="mt-1 text-sage-600">in Tyn Dŵr Hall.</p>
          <p className="mx-auto mt-4 max-w-sm text-sm text-sage-700">
            Please follow the link below to book your room and make payment.
            If you don&apos;t want or need the room, let Callum &amp; Beth
            know as soon as possible so it can be re-allocated.
          </p>

          <a
            href={state.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block w-full max-w-xs rounded-full bg-sage-700 px-8 py-4 text-base font-semibold text-cream-50 shadow-md transition-colors hover:bg-sage-800 sm:w-auto"
          >
            Book your room →
          </a>

          <p className="mt-4 text-sm text-sage-600">
            Site PIN <span className="ml-1 rounded-full bg-sage-100 px-3 py-1 font-semibold tracking-[0.2em] text-sage-800">{state.pin}</span>
          </p>
        </div>
        <button type="button" onClick={forgetCode} className="mx-auto block cursor-pointer text-xs text-sage-500 underline">
          Not you? Enter a different code
        </button>
      </div>
    );
  }

  if (state.kind === "ineligible") {
    return (
      <div className="space-y-4">
        <WhereToStay />
        <button type="button" onClick={forgetCode} className="mx-auto block cursor-pointer text-xs text-sage-500 underline">
          Not you? Enter a different code
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-sage-200 bg-cream-50 p-8 text-center">
      <p className="text-lg text-sage-800">Please enter your Invitation Code to check accommodation options</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check(code);
        }}
        className="mx-auto mt-5 flex max-w-sm flex-col gap-2 sm:flex-row"
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Invitation code"
          autoCapitalize="characters"
          className="flex-1 rounded-xl border border-sage-300 bg-cream-50 px-4 py-2 text-center tracking-[0.15em] text-sage-800 uppercase focus:border-sage-600 focus:outline-none"
        />
        <Button type="submit" disabled={state.kind === "checking"}>
          {state.kind === "checking" ? "Checking…" : "Check"}
        </Button>
      </form>

      {state.kind === "notfound" && (
        <p className="mt-4 text-sm text-terracotta">
          We couldn&apos;t find that code — please check your invitation and try again.
        </p>
      )}
      {state.kind === "error" && (
        <p className="mt-4 text-sm text-terracotta">Something went wrong — please try again.</p>
      )}
    </div>
  );
}
