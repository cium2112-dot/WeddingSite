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
      className="grid grid-cols-4 gap-3 sm:gap-5"
      aria-label={`Countdown to ${weddingConfig.date.display}`}
      suppressHydrationWarning
    >
      {units.map(([label, value]) => (
        <div
          key={label}
          className="rounded-2xl border border-sage-200 bg-cream-50/80 px-2 py-4 text-center shadow-sm"
        >
          <p className="font-display text-2xl text-sage-800 tabular-nums sm:text-3xl" suppressHydrationWarning>
            {isServerSnapshot ? "--" : String(value).padStart(2, "0")}
          </p>
          <p className="mt-1 text-[11px] tracking-[0.15em] text-sage-500 uppercase">{label}</p>
        </div>
      ))}
    </div>
  );
}
