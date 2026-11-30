"use client";

import { useEffect, useRef, useState } from "react";
import {
  BowlFood,
  Cake,
  Champagne,
  DoorOpen,
  ForkKnife,
  MicrophoneStage,
  MoonStars,
  MusicNotes,
  SunHorizon,
  Taxi,
  type Icon,
} from "@phosphor-icons/react";
import { Reveal } from "@/components/ui/Reveal";

export type TimelineEvent = { time: string; title: string; description: string; icon: string };

// Phosphor has no wedding rings, so these are drawn to match its light weight.
function Rings({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12.5" cy="19" r="7.5" />
      <circle cx="19.5" cy="19" r="7.5" />
      <path d="M19.5 4.5l3 3.2-3 3.8-3-3.8 3-3.2Z" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS: Record<string, Icon> = {
  arrive: DoorOpen,
  drinks: Champagne,
  dinner: ForkKnife,
  speeches: MicrophoneStage,
  cake: Cake,
  evening: MoonStars,
  dance: MusicNotes,
  food: BowlFood,
  carriages: Taxi,
};

// Fixed positions so the server and browser draw the same sky.
const STARS = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
  delay: (i % 9) * 0.55,
}));

function EventRow({ event, index, night, last }: { event: TimelineEvent; index: number; night: boolean; last: boolean }) {
  const EventIcon = ICONS[event.icon];
  const flip = index % 2 === 1;

  return (
    <li data-event className="group/event relative grid grid-cols-[3.5rem_1fr] gap-x-5 md:grid-cols-[1fr_5rem_1fr] md:gap-x-8">
      {/* Spine: fills with gold as you scroll past */}
      {!last && (
        <span
          aria-hidden="true"
          className={`absolute top-14 bottom-0 left-[1.75rem] w-px -translate-x-1/2 md:top-20 md:left-1/2 ${
            night ? "bg-cream-100/15" : "bg-sage-200"
          }`}
        >
          <span data-fill className="absolute inset-x-[-0.5px] top-0 h-0 bg-gradient-to-b from-gold-soft to-gold" />
        </span>
      )}

      {/* Medallion */}
      <div className="relative z-10 col-start-1 row-span-2 flex justify-center self-start md:col-start-2 md:row-span-1 md:row-start-1">
        <span
          data-medallion
          className={`flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-20 md:w-20 [&>svg]:h-7 [&>svg]:w-7 md:[&>svg]:h-9 md:[&>svg]:w-9 ${
            night
              ? "border-cream-100/20 bg-[#26301f] text-cream-100/60 group-data-[lit]/event:border-gold group-data-[lit]/event:bg-gold group-data-[lit]/event:text-ink-900 group-data-[lit]/event:shadow-[0_0_0_6px_rgba(240,225,187,0.12),0_0_28px_rgba(240,225,187,0.35)]"
              : "border-sage-200 bg-cream-50 text-sage-500 group-data-[lit]/event:border-gold group-data-[lit]/event:bg-sage-700 group-data-[lit]/event:text-cream-50 group-data-[lit]/event:shadow-[0_0_0_6px_rgba(184,137,31,0.14),0_12px_24px_-10px_rgba(38,48,31,0.45)]"
          }`}
        >
          {EventIcon ? <EventIcon weight="light" aria-hidden="true" /> : <Rings />}
        </span>
      </div>

      {/* Time: opposite the card on wide screens, above it on phones */}
      <Reveal
        className={`col-start-2 self-center md:row-start-1 md:self-start md:pt-3 ${
          flip ? "md:col-start-3 md:text-left" : "md:col-start-1 md:text-right"
        }`}
      >
        <p
          className={`font-display text-2xl font-light italic tabular-nums md:text-5xl ${
            night ? "text-gold-soft" : "text-gold"
          }`}
        >
          {event.time}
        </p>
      </Reveal>

      <Reveal
        delay={120}
        className={`col-start-2 mt-1 pb-12 md:row-start-1 md:mt-0 md:pb-16 ${flip ? "md:col-start-1" : "md:col-start-3"}`}
      >
        <div
          className={`rounded-2xl border p-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 md:p-6 ${
            flip ? "md:text-right" : ""
          } ${
            night
              ? "border-cream-100/10 bg-cream-50/[0.06] hover:border-gold/50 hover:bg-cream-50/10"
              : "border-sage-200 bg-cream-50 shadow-sm shadow-ink-900/5 hover:border-gold/50 hover:shadow-lg hover:shadow-ink-900/10"
          }`}
        >
          <h3 className={`font-display text-xl leading-snug font-normal md:text-2xl ${night ? "text-cream-50" : "text-sage-800"}`}>
            {event.title}
          </h3>
          <p className={`mt-1.5 text-[0.95rem] leading-relaxed ${night ? "text-cream-100/75" : "text-sage-600"}`}>
            {event.description}
          </p>
        </div>
      </Reveal>
    </li>
  );
}

const VIEWS = [
  { id: "all", label: "The whole day" },
  { id: "evening", label: "Evening guests" },
] as const;

export function DayTimeline({ events, eveningFrom }: { events: readonly TimelineEvent[]; eveningFrom: number }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("all");
  const day = events.slice(0, eveningFrom);
  const night = events.slice(eveningFrom);

  // Lights each moment, and draws the line down to the next, as you scroll.
  // Updates the DOM directly so scrolling never re-renders.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = atEnd ? Number.POSITIVE_INFINITY : window.innerHeight * 0.66;
      root.querySelectorAll<HTMLElement>("[data-event]").forEach((row) => {
        const medallion = row.querySelector<HTMLElement>("[data-medallion]")!.getBoundingClientRect();
        row.toggleAttribute("data-lit", medallion.top + medallion.height / 2 < line);
        const fill = row.querySelector<HTMLElement>("[data-fill]");
        if (!fill?.parentElement) return;
        const track = fill.parentElement.getBoundingClientRect();
        fill.style.height = `${Math.min(1, Math.max(0, (line - track.top) / track.height)) * 100}%`;
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={rootRef}>
      <div className="flex justify-center">
        <div role="group" aria-label="Show timeline for" className="inline-flex gap-1 rounded-full border border-sage-200 bg-cream-50 p-1 shadow-sm shadow-ink-900/5">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => {
                setView(v.id);
                if (v.id === "evening") {
                  rootRef.current?.querySelector("[data-night]")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-[0.8rem] font-semibold tracking-wide transition-all duration-300 ${
                view === v.id ? "bg-sage-700 text-cream-50 shadow-sm shadow-ink-900/15" : "text-sage-600 hover:bg-sage-100"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Daytime */}
      <div className={`mx-auto mt-14 max-w-4xl transition-opacity duration-700 ${view === "evening" ? "opacity-40" : ""}`}>
        <ol>
          {day.map((event, i) => (
            <EventRow key={event.time} event={event} index={i} night={false} last={i === day.length - 1} />
          ))}
        </ol>
      </div>

      {/* Evening: the page turns to dusk */}
      <section
        data-night
        aria-label="The evening"
        className="relative mx-auto max-w-5xl scroll-mt-24 overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#5b6b43_0%,#37452b_14%,#26301f_45%,#161d12_100%)] px-4 pt-14 pb-4 shadow-2xl shadow-ink-900/25 sm:px-10 md:pt-20 md:pb-8"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STARS.map((s, i) => (
            <span
              key={i}
              className="animate-twinkle absolute rounded-full bg-gold-soft"
              style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
            />
          ))}
        </div>

        <Reveal className="relative text-center">
          <SunHorizon size={44} weight="thin" className="mx-auto text-gold-soft" aria-hidden="true" />
          <p className="mt-4 text-[0.7rem] font-semibold tracking-[0.32em] text-gold-soft uppercase">As evening falls</p>
          <p className="mt-3 font-display text-3xl font-light text-cream-50 md:text-4xl">The party begins</p>
          <p className="mx-auto mt-3 max-w-sm text-[0.95rem] leading-relaxed text-cream-100/75">
            Evening guests, join us from 7pm.
          </p>
        </Reveal>

        <ol className="relative mx-auto mt-12 max-w-4xl">
          {night.map((event, i) => (
            <EventRow key={event.time} event={event} index={i} night last={i === night.length - 1} />
          ))}
        </ol>
      </section>
    </div>
  );
}
