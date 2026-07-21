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
    <header className="sticky top-0 z-40 border-b border-sage-200/60 bg-cream-100/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-display text-xl tracking-[-0.01em] text-sage-800"
          onClick={() => setOpen(false)}
        >
          {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-sage-600 after:transition-all after:duration-300 hover:text-sage-800 ${
                  active
                    ? "text-sage-800 after:w-full"
                    : "text-sage-500 after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/rsvp"
            className="rounded-full bg-sage-700 px-5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-cream-50 shadow-sm shadow-ink-900/10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-800"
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
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-sage-200/60 bg-cream-100 px-6 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`border-b border-sage-200/50 py-4 text-sm font-semibold uppercase tracking-[0.14em] transition-colors ${
                pathname === link.href ? "text-sage-800" : "text-sage-500 hover:text-sage-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/rsvp"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full bg-sage-700 px-5 py-3.5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-cream-50"
          >
            RSVP
          </Link>
        </nav>
      )}
    </header>
  );
}
