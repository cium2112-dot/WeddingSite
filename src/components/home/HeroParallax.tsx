"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// The hero illustration drifts upward a little slower than the page scrolls
// — a quiet depth cue. The image is over-sized and offset so the parallax
// travel never exposes an edge. Disabled under reduced-motion.
export function HeroParallax({ alt }: { alt: string }) {
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wrap = imgWrapRef.current;
    const section = sectionRef.current;
    if (!wrap || !section) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      // Only compute while the hero is near the viewport.
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const shift = Math.max(0, -rect.top) * 0.18;
      wrap.style.transform = `translate3d(0, ${shift}px, 0)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative h-[58vh] min-h-[420px] w-full overflow-hidden sm:h-[74vh] sm:min-h-[560px]"
    >
      <div ref={imgWrapRef} className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform">
        <Image
          src="/images/hero.png"
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-[center_38%]"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream-100 to-transparent" />
    </div>
  );
}
