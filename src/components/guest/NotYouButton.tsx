"use client";

import { useRouter } from "next/navigation";
import { forgetGuest } from "@/lib/remembered-guest";

/** Forgets this device's invitation and goes to where a code can be entered. */
export function NotYouButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        forgetGuest();
        router.push("/rsvp");
      }}
      className={`cursor-pointer underline underline-offset-4 transition-colors hover:text-sage-800 ${className}`}
    >
      Not you?
    </button>
  );
}
