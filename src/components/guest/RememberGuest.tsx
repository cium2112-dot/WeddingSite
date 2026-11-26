"use client";

import { useEffect } from "react";
import { rememberGuest } from "@/lib/remembered-guest";

/** Placed on pages reached through a guest's personal link. Renders nothing. */
export function RememberGuest({ code, names }: { code: string; names: string }) {
  useEffect(() => {
    rememberGuest({ code, names });
  }, [code, names]);
  return null;
}
