"use client";

import { useSyncExternalStore } from "react";
import { weddingConfig } from "@/lib/wedding-config";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

let cached: Remaining | null = null;

function getSnapshot(): Remaining {
  const target = new Date(weddingConfig.date.iso).getTime();
  const diff = Math.max(0, target - Date.now());
  const next: Remaining = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
  if (
    !cached ||
    cached.days !== next.days ||
    cached.hours !== next.hours ||
    cached.minutes !== next.minutes ||
    cached.seconds !== next.seconds
  ) {
    cached = next;
  }
  return cached;
}

function subscribe(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

const SERVER_SNAPSHOT: Remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export function Countdown() {
  const remaining = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT);
  const isServerSnapshot = remaining === SERVER_SNAPSHOT;

  const units: Array<[string, number]> = [
    ["Days", remaining.days],
    ["Hours", remaining.hours],
    ["Minutes", remaining.minutes],
    ["Seconds", remaining.seconds],
  ];

  return (
    <div
      className="flex items-stretch justify-center"
      aria-label={`Countdown to ${weddingConfig.date.display}`}
      suppressHydrationWarning
    >
      {units.map(([label, value], i) => (
        <div key={label} className="flex flex-1 items-stretch">
          {i > 0 && <div className="w-px self-stretch bg-sage-200/70" aria-hidden="true" />}
          <div className="flex-1 px-1 py-1 text-center">
            <p
              className="font-display text-4xl font-light text-sage-800 tabular-nums sm:text-5xl"
              suppressHydrationWarning
            >
              {isServerSnapshot ? "--" : String(value).padStart(2, "0")}
            </p>
            <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-sage-500 uppercase">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
