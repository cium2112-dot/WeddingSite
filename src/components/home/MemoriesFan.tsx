"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// Every memory, in order — the fan shows a curated handful; the lightbox
// browses them all. Originals live in /public/images/memories.
const ALL = Array.from({ length: 42 }, (_, i) => `/images/memories/mem-${String(i + 1).padStart(2, "0")}.jpg`);

// Curated eight for the fan (indices into ALL), spread across years/moments.
const FAN = [0, 3, 6, 9, 12, 24, 32, 39];

// Fan transform for a card: centred (translateX -50%), spread horizontally,
// lifted along a gentle arc, and tilted — so the eight photos spread like a
// held hand rather than a tight stack.
function fanTransform(i: number, n: number) {
  const center = (n - 1) / 2;
  const rot = (i - center) * 5; // degrees of tilt
  const spread = (i - center) * 64; // px apart
  const arc = Math.abs(i - center) * 12; // edges dip a little
  return `translateX(calc(-50% + ${spread}px)) translateY(${arc}px) rotate(${rot}deg)`;
}

export function MemoriesFan() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  // Deal the fan in when it scrolls into view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const close = useCallback(() => setOpenIndex(null), []);
  const go = useCallback(
    (dir: number) => setOpenIndex((cur) => (cur === null ? cur : (cur + dir + ALL.length) % ALL.length)),
    []
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close, go]);

  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <>
      {/* Desktop: an overlapping polaroid fan */}
      <div
        ref={wrapRef}
        className="relative mx-auto hidden h-[24rem] max-w-3xl md:block"
      >
        {FAN.map((photo, i) => {
          const center = (FAN.length - 1) / 2;
          const spread = (i - center) * 64;
          const isHover = hovered === i;
          const target = shown
            ? isHover
              ? `translateX(calc(-50% + ${spread}px)) translateY(-40px) rotate(0deg) scale(1.05)`
              : fanTransform(i, FAN.length)
            : "translateX(-50%) translateY(48px) rotate(0deg)";
          return (
            <button
              key={photo}
              type="button"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered((h) => (h === i ? null : h))}
              onClick={() => setOpenIndex(photo)}
              aria-label="View photo"
              className="absolute bottom-10 left-1/2 cursor-pointer rounded-[2px] bg-cream-50 p-2.5 pb-8 shadow-xl shadow-ink-900/20 outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
              style={{
                transform: target,
                opacity: shown ? 1 : 0,
                zIndex: isHover ? 50 : 10 + i,
                transition: reduce
                  ? "none"
                  : `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${shown ? i * 70 : 0}ms, opacity 0.7s ease ${shown ? i * 70 : 0}ms, box-shadow 0.4s ease`,
              }}
            >
              <span className="relative block h-40 w-40 overflow-hidden bg-sage-100">
                <Image src={ALL[photo]} alt="Beth and Callum together" fill sizes="160px" className="object-cover" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile: a swipeable row of upright polaroids */}
      <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:hidden">
        {FAN.map((photo, i) => (
          <button
            key={photo}
            type="button"
            onClick={() => setOpenIndex(photo)}
            aria-label="View photo"
            className="shrink-0 snap-center cursor-pointer rounded-[2px] bg-cream-50 p-2.5 pb-7 shadow-lg shadow-ink-900/15"
            style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)` }}
          >
            <span className="relative block h-44 w-44 overflow-hidden bg-sage-100">
              <Image src={ALL[photo]} alt="Beth and Callum together" fill sizes="176px" className="object-cover" />
            </span>
          </button>
        ))}
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/90 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-cream-100/80 transition-colors hover:bg-cream-50/10 hover:text-cream-50"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            aria-label="Previous photo"
            className="absolute left-2 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-cream-100/80 transition-colors hover:bg-cream-50/10 hover:text-cream-50 sm:left-6"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="relative mx-14 my-16 h-[80vh] w-[86vw] max-w-4xl sm:mx-20" onClick={(e) => e.stopPropagation()}>
            <Image key={openIndex} src={ALL[openIndex!]} alt="Beth and Callum together" fill sizes="86vw" priority className="animate-fade-up object-contain" />
          </div>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            aria-label="Next photo"
            className="absolute right-2 z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-cream-100/80 transition-colors hover:bg-cream-50/10 hover:text-cream-50 sm:right-6"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.7rem] font-semibold tracking-[0.22em] text-cream-100/70 tabular-nums uppercase">
            {openIndex! + 1} / {ALL.length}
          </p>
        </div>
      )}
    </>
  );
}
