"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { weddingConfig } from "@/lib/wedding-config";

const NAV_LINKS = [
  { href: "/our-story", label: "Our Story" },
  { href: "/timeline", label: "Timeline" },
  { href: "/travel", label: "Travel" },
  { href: "/accommodation", label: "Stay" },
  { href: "/things-to-do", label: "Nearby" },
  { href: "/faqs", label: "FAQs" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sage-200/70 bg-cream-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-lg text-sage-800"
          onClick={() => setOpen(false)}
        >
          {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors hover:text-sage-800 ${
                pathname === link.href ? "text-sage-800 font-medium" : "text-sage-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/rsvp"
            className="rounded-full bg-sage-700 px-5 py-2 text-sm font-medium text-cream-50 transition-colors hover:bg-sage-800"
          >
            RSVP
          </Link>
        </nav>

        <button
          type="button"
          className="cursor-pointer p-2 text-sage-800 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-sage-200/70 bg-cream-100 px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-base transition-colors ${
                pathname === link.href
                  ? "bg-sage-100 font-medium text-sage-800"
                  : "text-sage-700 hover:bg-sage-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/rsvp"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-sage-700 px-5 py-3 text-center text-base font-medium text-cream-50"
          >
            RSVP
          </Link>
        </nav>
      )}
    </header>
  );
}
