import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DayTimeline } from "@/components/timeline/DayTimeline";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Timeline | Beth & Callum" };

export default function TimelinePage() {
  const { timeline, date } = weddingConfig;
  const eveningFrom = timeline.findIndex((t) => t.icon === "evening");

  return (
    <div className="px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading eyebrow={date.display} title="The day itself" />

      <Reveal delay={120} className="mx-auto mt-8 max-w-lg text-center text-[1.0625rem] leading-relaxed text-sage-700">
        <p>
          From the first hello at noon to carriages at midnight. Day guests are
          with us from the start; evening guests, we can&apos;t wait to see you
          from 7pm.
        </p>
      </Reveal>

      {/* Not wrapped in Reveal: it is far taller than the screen. */}
      <div className="mt-10">
        <DayTimeline events={timeline} eveningFrom={eveningFrom} />
      </div>
    </div>
  );
}
