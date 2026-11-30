"use client";

import { useState } from "react";
import { CopyButton } from "@/components/ui/CopyButton";
import { weddingConfig } from "@/lib/wedding-config";

const { venue, travel } = weddingConfig;

const dirGoogle = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  venue.fullAddress
)}`;
const dirApple = `https://maps.apple.com/?daddr=${encodeURIComponent(
  venue.fullAddress
)}&dirflg=d`;

type TabId = "car" | "train" | "taxi";

const CarIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={p.className} aria-hidden="true">
    <path
      d="M5 11l1.5-4.2A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.3L19 11m-14 0h14m-14 0a2 2 0 0 0-2 2v3h2m14-5a2 2 0 0 1 2 2v3h-2m-12 0h10m-10 0v1.5m10-1.5v1.5M6.5 16h.01M17.5 16h.01"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrainIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={p.className} aria-hidden="true">
    <rect x="6" y="4" width="12" height="13" rx="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 10h12M9.5 14h.01M14.5 14h.01M8 17l-1.5 2.5M16 17l1.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TaxiIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={p.className} aria-hidden="true">
    <path d="M10 4h4l1 2.5M5 11l1.5-4.2A2 2 0 0 1 8.4 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 11l1.5-4.2A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.3L19 11m-14 0h14m-14 0a2 2 0 0 0-2 2v3h2m14-5a2 2 0 0 1 2 2v3h-2m-12 0h10m-10 0v1.5m10-1.5v1.5M6.5 16h.01M17.5 16h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PhoneIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={p.className} aria-hidden="true">
    <path
      d="M4.5 6.5c0 7 5 12 12 12 .9 0 1.5-.7 1.5-1.5v-2a1.3 1.3 0 0 0-1-1.3l-2.2-.5a1.3 1.3 0 0 0-1.3.5l-.5.7a9.3 9.3 0 0 1-3.6-3.6l.7-.5a1.3 1.3 0 0 0 .5-1.3l-.5-2.2a1.3 1.3 0 0 0-1.3-1H6C5.2 5 4.5 5.7 4.5 6.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TABS: { id: TabId; label: string; Icon: (p: { className?: string }) => React.JSX.Element }[] = [
  { id: "car", label: "By car", Icon: CarIcon },
  { id: "train", label: "By train", Icon: TrainIcon },
  { id: "taxi", label: "By taxi", Icon: TaxiIcon },
];

export function JourneyTabs() {
  const [active, setActive] = useState<TabId>("car");

  return (
    <div>
      {/* Segmented control */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="How to get here"
          className="inline-flex gap-1 rounded-full border border-sage-200 bg-cream-50 p-1 shadow-sm shadow-ink-900/5"
        >
          {TABS.map(({ id, label, Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(id)}
                className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[0.8rem] font-semibold tracking-wide transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 ${
                  isActive
                    ? "bg-sage-700 text-cream-50 shadow-sm shadow-ink-900/15"
                    : "text-sage-600 hover:bg-sage-100 hover:text-sage-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel */}
      <div className="mt-8">
        <div
          key={active}
          className="animate-fade-up rounded-[1.5rem] border border-sage-200 bg-cream-50 p-7 shadow-sm shadow-ink-900/5 sm:p-9"
        >
          {active === "car" && <CarPanel />}
          {active === "train" && <TrainPanel />}
          {active === "taxi" && <TaxiPanel />}
        </div>
      </div>
    </div>
  );
}

function PanelHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-sage-700">
        {icon}
      </span>
      <p className="font-display text-2xl font-light text-sage-800">{title}</p>
    </div>
  );
}

function CarPanel() {
  return (
    <div>
      <PanelHeading icon={<CarIcon className="h-5 w-5" />} title="By car" />
      <p className="mt-5 text-[1.0625rem] leading-[1.8] text-sage-700">
        Tyn Dŵr Hall sits just off the A5, a few minutes from Llangollen town
        centre. Drop the postcode or what3words into your sat nav and follow the
        private drive up to the hall.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={dirGoogle}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-sage-700 px-6 py-3 text-[0.8rem] font-semibold tracking-wide text-cream-50 shadow-sm shadow-ink-900/15 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-800"
        >
          Directions in Google Maps <ArrowIcon />
        </a>
        <a
          href={dirApple}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-sage-300 bg-cream-50 px-6 py-3 text-[0.8rem] font-semibold tracking-wide text-sage-700 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-100"
        >
          Apple Maps <ArrowIcon />
        </a>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-cream-100 p-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-sage-500 uppercase">
            Postcode
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="font-display text-lg text-sage-800">{venue.postcode}</span>
            <CopyButton value={venue.postcode} label="Copy" />
          </div>
        </div>
        <div className="rounded-2xl bg-cream-100 p-4">
          <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-sage-500 uppercase">
            what3words
          </p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <a
              href={`https://what3words.com/${venue.what3words}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg text-sage-800 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-sage-600"
            >
              {`///${venue.what3words}`}
            </a>
            <CopyButton value={`///${venue.what3words}`} label="Copy" />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-gold-soft bg-gold-soft/40 p-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-gold/50 font-display text-sm font-semibold text-gold">
            P
          </span>
          <div>
            <p className="text-[0.95rem] font-medium text-sage-800">Parking</p>
            <p className="mt-0.5 text-[0.95rem] leading-relaxed text-sage-700">{travel.parkingNote}</p>
          </div>
        </div>
        <ul className="mt-3 space-y-2 pl-10">
          {[...travel.parkingDetails, travel.overnightNote].map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-sage-700">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TrainPanel() {
  return (
    <div>
      <PanelHeading icon={<TrainIcon className="h-5 w-5" />} title="By train" />
      <p className="mt-5 text-[1.0625rem] leading-[1.8] text-sage-700">
        The nearest stations are <strong className="font-medium text-sage-800">Chirk</strong> and{" "}
        <strong className="font-medium text-sage-800">Ruabon</strong>, both fifteen to twenty
        minutes from the venue. They sit on the Chester–Shrewsbury line, with connections from Wrexham,
        Crewe and Birmingham.
      </p>
      <p className="mt-4 text-[1.0625rem] leading-[1.8] text-sage-700">
        There&apos;s no direct bus from either station up to the hall, so we&apos;d recommend
        pre-booking a taxi for your arrival — and, especially, for the journey home.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href="https://www.nationalrail.co.uk/journey-planner/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-sage-700 px-6 py-3 text-[0.8rem] font-semibold tracking-wide text-cream-50 shadow-sm shadow-ink-900/15 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-800"
        >
          Plan a train journey <ArrowIcon />
        </a>
      </div>
    </div>
  );
}

function TaxiPanel() {
  return (
    <div>
      <PanelHeading icon={<TaxiIcon className="h-5 w-5" />} title="By taxi" />
      <p className="mt-5 text-[1.0625rem] leading-[1.8] text-sage-700">{travel.taxiNote}</p>
      <p className="mt-3 text-[0.85rem] text-sage-500">Tap a number to call.</p>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {travel.taxiContacts.map((c) => (
          <li key={c.name}>
            <a
              href={`tel:${c.phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-3 rounded-2xl border border-sage-200 bg-cream-100 px-4 py-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-sage-300 hover:bg-cream-50 hover:shadow-sm hover:shadow-ink-900/10"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600 transition-colors group-hover:bg-sage-700 group-hover:text-cream-50">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.9rem] font-medium text-sage-800">
                  {c.name}
                </span>
                <span className="block text-sm tracking-wide text-sage-600 tabular-nums">
                  {c.phone}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
