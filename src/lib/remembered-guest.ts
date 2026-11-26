"use client";

import { useMemo, useSyncExternalStore } from "react";

// Remembers, on this device only, which invitation a guest arrived with, so
// they don't have to type their code again. "Not you?" forgets it.
export type RememberedGuest = { code: string; names: string };

const KEY = "bcw_guest";
const CHANGE_EVENT = "bcw-guest-change";

// Browsers can block storage (some private modes), so every access is guarded
// and the site simply asks for the code instead.
function read(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): RememberedGuest | null {
  try {
    const value = JSON.parse(raw ?? "null");
    return typeof value?.code === "string" && typeof value?.names === "string" ? value : null;
  } catch {
    return null;
  }
}

export const readRememberedGuest = () => parse(read());

export function rememberGuest(guest: RememberedGuest) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ code: guest.code, names: guest.names }));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {}
}

export function forgetGuest() {
  try {
    window.localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {}
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** The remembered guest, or null (always null while rendering on the server). */
export function useRememberedGuest() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => parse(raw), [raw]);
}
