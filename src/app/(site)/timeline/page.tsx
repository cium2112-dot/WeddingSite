import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Timeline | Beth & Callum" };

export default function TimelinePage() {
  return (
    <div className="px-6 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={weddingConfig.date.display} title="The day itself" />

        <Reveal delay={120} className="mx-auto mt-8 max-w-lg text-center text-[1.0625rem] leading-relaxed text-sage-700">
          <p>
            Day guests are with us from the start — evening guests, we
            can&apos;t wait to see you from 7pm for dancing, drinks and cake.
          </p>
        </Reveal>

        <ol className="mx-auto mt-16 max-w-xl">
          {weddingConfig.timeline.map((item, i) => (
            <Reveal as="li" key={item.time} delay={i * 60} className="group grid grid-cols-[4.5rem_1fr] gap-x-6">
              <div className="pt-1.5 text-right">
                <span className="font-display text-lg font-light tabular-nums text-sage-500">
                  {item.time}
                </span>
              </div>
              <div className="relative border-l border-sage-200 pb-10 pl-7 group-last:border-transparent group-last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-sage-400 ring-4 ring-cream-100" />
                <p className="font-display text-xl font-normal leading-snug text-sage-800">
                  {item.title}
                </p>
                {item.description && (
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-sage-600">{item.description}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </div>
  );
}
