"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NotYouButton } from "@/components/guest/NotYouButton";
import { useRememberedGuest } from "@/lib/remembered-guest";

// A quiet strip under the header saying who the site thinks you are. The RSVP
// and accommodation pages show this themselves, so it stays off them.
export function GuestBanner() {
  const pathname = usePathname();
  const guest = useRememberedGuest();
  if (!guest || pathname === "/accommodation" || pathname.startsWith("/rsvp")) return null;

  const link = "font-medium text-sage-700 underline underline-offset-4 hover:text-sage-900";

  return (
    <div className="animate-fade-up border-b border-sage-200/60 bg-cream-50 px-6 py-2.5">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-sage-600">
        <p>
          Welcome, <span className="font-display text-base text-sage-800 italic">{guest.names}</span>
        </p>
        <Link href={`/rsvp/${guest.code}`} className={link}>
          Your RSVP
        </Link>
        <Link href="/accommodation" className={link}>
          Your stay
        </Link>
        <NotYouButton className="text-xs text-sage-500" />
      </div>
    </div>
  );
}
