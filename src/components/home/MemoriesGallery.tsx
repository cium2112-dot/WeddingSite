"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

// Every memory, in order. The page shows a curated, generously-spaced few;
// the lightbox lets you browse the whole set. Swap or extend freely — the
// originals live in /public/images/memories.
const ALL = Array.from({ length: 42 }, (_, i) => `/images/memories/mem-${String(i + 1).padStart(2, "0")}.jpg`);

// Intrinsic [width, height] of each photo (probed once from the files), so
// each tile reserves its correct aspect-ratio box before the image loads —
// which also lets lazy-loading work and prevents any layout shift.
const MEMORY_DIMS: Array<[number, number]> = [
  [1824, 1368], [1368, 1824], [1824, 1368], [1824, 1368], [1536, 2048], [1536, 2040],
  [1536, 2040], [1536, 2048], [1600, 1200], [2048, 1536], [1368, 1824], [1824, 1368],
  [1824, 1368], [1368, 1824], [1824, 1368], [1824, 1368], [1824, 1368], [1824, 1368],
  [1200, 1600], [1368, 1824], [1419, 1200], [1368, 1824], [1536, 2048], [1368, 1824],
  [2048, 1536], [2048, 1536], [1536, 2040], [1824, 1368], [1200, 1600], [2040, 1536],
  [1824, 1368], [1024, 768], [1200, 1600], [1200, 1600], [768, 1024], [1280, 960],
  [1200, 1600], [1200, 1600], [1280, 960], [1600, 1202], [1200, 1600], [1600, 1202],
];

// Curated feature set (indices into ALL), chosen to span years, moments, and
// a pleasing mix of portrait and landscape for the masonry.
const FEATURED = [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 36, 39];

export function MemoriesGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close, go]);

  return (
    <>
      <div className="columns-2 gap-4 sm:gap-5 md:columns-3 [&>*]:mb-4 sm:[&>*]:mb-5">
        {FEATURED.map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setOpenIndex(idx)}
            className="group block w-full cursor-zoom-in overflow-hidden rounded-xl shadow-sm shadow-ink-900/10 transition-shadow duration-500 hover:shadow-xl hover:shadow-ink-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100"
          >
            <Image
              src={ALL[idx]}
              alt="Beth and Callum together"
              width={MEMORY_DIMS[idx][0]}
              height={MEMORY_DIMS[idx][1]}
              sizes="(min-width: 768px) 30vw, 45vw"
              className="block h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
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

          <div
            className="relative mx-14 my-16 h-[80vh] w-[86vw] max-w-4xl sm:mx-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={openIndex}
              src={ALL[openIndex!]}
              alt="Beth and Callum together"
              fill
              sizes="86vw"
              priority
              className="animate-fade-up object-contain"
            />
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
