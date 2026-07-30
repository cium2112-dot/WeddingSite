import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";
import { VenueMap } from "@/components/travel/VenueMap";
import { JourneyTabs } from "@/components/travel/JourneyTabs";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Travel | Beth & Callum" };

const dirGoogle = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  weddingConfig.venue.fullAddress
)}`;

function RailGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="4" width="10" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10h10M10 13h.01M14 13h.01M9 16l-1.5 2.5M15 16l1.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RoadGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 11l1.3-3.6A1.6 1.6 0 0 1 8.8 6.3h6.4a1.6 1.6 0 0 1 1.5 1.1L18 11m-12 0h12m-12 0a1.6 1.6 0 0 0-1.6 1.6V15H6m12-4a1.6 1.6 0 0 1 1.6 1.6V15H18m-10 0h8M7 15h.01M17 15h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TravelPage() {
  const { venue, travel } = weddingConfig;

  return (
    <div className="px-6 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Getting there" title="Travel &amp; Directions" />

        <Reveal delay={100} className="mx-auto mt-6 max-w-xl text-center text-[1.0625rem] leading-relaxed text-sage-700">
          <p>
            Tyn Dŵr Hall sits just outside Llangollen, tucked into its own
            grounds in the Dee Valley — a few minutes from the town centre.
            Here&apos;s everything you need to find your way to us.
          </p>
        </Reveal>

        {/* ── The map: themed, interactive, with a floating venue card ─────── */}
        <Reveal delay={140} className="mt-12">
          <div className="relative h-[440px] overflow-hidden rounded-[1.75rem] border border-sage-200 shadow-xl shadow-ink-900/10 sm:h-[560px]">
            <VenueMap />

            {/* Soft gradients melt the map edges into the page. Kept below
                Leaflet's marker pane (z 600) so the pin stays crisp. */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-[450] h-16 bg-gradient-to-b from-cream-100/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[450] h-20 bg-gradient-to-t from-cream-100/45 to-transparent" />

            {/* Floating venue card — above Leaflet's control layer (z 1000). */}
            <div className="absolute inset-x-4 bottom-4 z-[1100] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm">
              <div className="rounded-2xl border border-sage-200/70 bg-cream-50/90 p-5 shadow-lg shadow-ink-900/20 backdrop-blur-md">
                <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-sage-500 uppercase">
                  The venue
                </p>
                <p className="mt-1.5 font-display text-xl font-light text-sage-800">
                  {venue.name}
                </p>
                <p className="mt-1 text-sm text-sage-600">
                  {venue.addressLine1}, {venue.addressLine2}, {venue.postcode}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={dirGoogle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-sage-700 px-4 py-2 text-xs font-semibold tracking-wide text-cream-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-800"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 21c4-4.4 6-7.6 6-10.5a6 6 0 1 0-12 0C6 13.4 8 16.6 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                      <circle cx="12" cy="10.5" r="2" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    Directions
                  </a>
                  <CopyButton value={venue.postcode} label="Copy postcode" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ── Pre-book taxis notice: important enough to sit in the open ──── */}
        <Reveal delay={80} className="mx-auto mt-8 max-w-2xl">
          <div className="flex items-start gap-4 rounded-2xl border border-gold/30 bg-gold-soft/40 p-5 sm:p-6">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="12" cy="16.5" r="1" fill="currentColor" />
                <path d="M10.3 4.3 3.2 17a2 2 0 0 0 1.7 3h14.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="font-display text-lg text-sage-800">Book your taxi home in advance</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-sage-700">
                Taxis around Llangollen get very busy on wedding nights — especially
                for the carriages home at midnight. Please pre-book your return
                journey as soon as you know your plans. Firms are listed under{" "}
                <span className="font-medium text-sage-800">By taxi</span> below.
              </p>
            </div>
          </div>
        </Reveal>

        {/* ── How to get here: interactive switcher ───────────────────────── */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <Reveal className="text-center">
            <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-sage-500 uppercase">
              Choose your journey
            </p>
            <h3 className="mt-3 font-display text-3xl font-light text-sage-800">
              How to get here
            </h3>
          </Reveal>
          <Reveal delay={120} className="mt-9">
            <JourneyTabs />
          </Reveal>
        </div>

        {/* ── Drive times reference ───────────────────────────────────────── */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <Reveal className="text-center">
            <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-sage-500 uppercase">
              Roughly how far?
            </p>
            <h3 className="mt-3 font-display text-3xl font-light text-sage-800">
              Approximate driving times
            </h3>
          </Reveal>
          <Reveal delay={120} className="mt-9">
            <div className="overflow-hidden rounded-[1.5rem] border border-sage-200 bg-cream-50 shadow-sm shadow-ink-900/5">
              <ul className="divide-y divide-sage-100">
                {travel.journeyTimes.map((j) => (
                  <li
                    key={j.place}
                    className="group flex items-center gap-4 px-6 py-4 transition-colors duration-300 hover:bg-cream-100"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600 transition-colors group-hover:bg-sage-700 group-hover:text-cream-50">
                      {j.mode === "rail" ? <RailGlyph /> : <RoadGlyph />}
                    </span>
                    <span className="flex-1 text-[1.0625rem] text-sage-800">{j.place}</span>
                    <span className="font-display text-lg font-light text-sage-700 tabular-nums transition-colors group-hover:text-gold">
                      {j.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 px-2 text-center text-[0.8rem] text-sage-500">
              Times are a guide only — allow a little extra for traffic and the
              scenic final stretch.
            </p>
          </Reveal>
        </div>

        {/* ── Venue contact ───────────────────────────────────────────────── */}
        <Reveal delay={80} className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <div className="flex flex-col items-center gap-4 rounded-[1.5rem] border border-sage-200 bg-cream-50 p-7 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-display text-lg text-sage-800">Any trouble finding us?</p>
              <p className="mt-1 text-sm text-sage-600">
                The team at Tyn Dŵr Hall are happy to help on the day.
              </p>
            </div>
            <a
              href={`tel:${venue.phone.replace(/\s/g, "")}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-sage-300 bg-cream-50 px-5 py-2.5 text-sm font-semibold text-sage-700 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-sage-100"
            >
              {venue.phone}
            </a>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
