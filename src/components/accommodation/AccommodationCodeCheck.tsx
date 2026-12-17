"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { normalizeCode } from "@/lib/codes";
import { WhereToStay } from "@/components/accommodation/WhereToStay";
import { RoomNote } from "@/components/accommodation/RoomNote";
import { isCottage } from "@/lib/names";
import { forgetGuest, readRememberedGuest, rememberGuest } from "@/lib/remembered-guest";

type Found = { code: string; names: string };

type FlowState =
  | { kind: "entry" }
  | { kind: "checking" }
  | ({ kind: "eligible"; room: string | null; bookingUrl: string; pin: string } & Found)
  | ({ kind: "ineligible" } & Found)
  | { kind: "notfound" }
  | { kind: "error" };

export function AccommodationCodeCheck({
  initialCode = "",
  rsvp,
}: {
  initialCode?: string;
  /** Set when the guest has just been sent here by submitting their RSVP. */
  rsvp?: "saved" | "declined";
}) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [state, setState] = useState<FlowState>({ kind: "checking" });
  const [justReplied, setJustReplied] = useState(rsvp);

  async function check(rawCode: string) {
    const normalized = normalizeCode(rawCode);
    if (!normalized) return setState({ kind: "entry" });

    setState({ kind: "checking" });
    try {
      const res = await fetch(`/api/accommodation/${encodeURIComponent(normalized)}`);
      const body = await res.json();

      if (!res.ok) return setState({ kind: "error" });
      if (!body.found) {
        if (readRememberedGuest()?.code === normalized) forgetGuest();
        return setState({ kind: "notfound" });
      }

      const found = { code: normalized, names: body.names as string };
      rememberGuest(found);

      setState(
        body.eligible
          ? { kind: "eligible", room: body.room, bookingUrl: body.bookingUrl, pin: body.pin, ...found }
          : { kind: "ineligible", ...found }
      );
    } catch {
      setState({ kind: "error" });
    }
  }

  // A code in the link wins over the one remembered on this device.
  useEffect(() => {
    // Deferred a tick so the initial state update isn't synchronous within the
    // effect body (avoids a cascading-render footgun).
    queueMicrotask(() => check(initialCode || readRememberedGuest()?.code || ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function notYou() {
    forgetGuest();
    setCode("");
    setJustReplied(undefined);
    setState({ kind: "entry" });
    // Drop ?code= from the address so refreshing doesn't bring it back.
    router.replace("/accommodation", { scroll: false });
  }

  if (state.kind === "eligible" || state.kind === "ineligible") {
    return (
      <div className="space-y-6">
        {justReplied && (
          <div className="mx-auto max-w-xl animate-fade-up rounded-2xl border border-gold/30 bg-gold-soft/40 p-5 text-center" role="status">
            <p className="font-display text-xl text-sage-800">
              {justReplied === "saved" ? "Thank you, your RSVP is saved" : "Thank you for letting us know"}
            </p>
            <p className="mt-1 text-sm text-sage-700">
              {justReplied === "saved"
                ? "Next, here's where you can stay."
                : "We'll miss you. If your plans change, you can update your reply."}{" "}
              <Link href={`/rsvp/${state.code}`} className="underline underline-offset-4">
                Edit your RSVP
              </Link>
            </p>
          </div>
        )}

        <div id="your-stay" className="text-center">
          <p className="font-display text-2xl font-light text-sage-800">
            Hello, <span className="italic">{state.names}</span>
          </p>
          <button
            type="button"
            onClick={notYou}
            className="mt-1 cursor-pointer text-sm text-sage-500 underline underline-offset-4 hover:text-sage-800"
          >
            Not you? Enter a different code
          </button>
        </div>

        {state.kind === "ineligible" ? (
          <>
            <div className="mx-auto max-w-xl">
              <RoomNote allocated={false} />
            </div>
            <WhereToStay />
          </>
        ) : (
          <div className="mx-auto max-w-xl rounded-2xl border border-sage-200 bg-cream-50 p-8 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-sage-500 uppercase">Staying in the house</p>
            <p className="mt-3 font-display text-2xl text-sage-800">
              {!state.room
                ? "You've been allocated a room"
                : isCottage(state.room)
                  ? `You've been allocated a room in ${state.room}`
                  : `You've been allocated the ${state.room} room`}
            </p>
            <p className="mt-1 text-sage-600">in Tyn Dŵr Hall.</p>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-sage-700">
              You&apos;re one of a select few guests we&apos;ve reserved a room for, and we&apos;d really love you to
              stay with us. Please follow the link below to book your room and make payment. If you&apos;re not
              able to stay at the venue, please let Callum or Beth know as soon as you can, so we can offer
              your room to someone else.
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
        )}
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
          aria-label="Invitation code"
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
