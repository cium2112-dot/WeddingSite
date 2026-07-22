import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { ThingsToDoCard } from "@/components/home/ThingsToDoCard";
import { Reveal } from "@/components/ui/Reveal";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Things To Do | Beth & Callum" };

export default function ThingsToDoPage() {
  return (
    <div className="px-6 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Making a weekend of it" title="Nearby &amp; Worth a Visit" />
        <Reveal delay={100} className="mx-auto mt-6 max-w-lg text-center text-[1.0625rem] leading-relaxed text-sage-700">
          <p>
            If you&apos;re staying over, Llangollen and the Dee Valley are worth
            exploring before or after the wedding.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 max-w-xl space-y-16">
          {weddingConfig.thingsToDo.map((item, i) => (
            <Reveal as="div" key={item.name} delay={i % 2 === 0 ? 0 : 90}>
              <ThingsToDoCard name={item.name} description={item.description} media={item.media} />
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
