import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { ThingsToDoCard } from "@/components/home/ThingsToDoCard";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Things To Do | Beth & Callum" };

export default function ThingsToDoPage() {
  return (
    <div className="px-6 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Making a weekend of it" title="Nearby &amp; Worth a Visit" />
        <p className="mx-auto mt-6 max-w-lg text-center text-sage-700">
          If you&apos;re staying over, Llangollen and the Dee Valley are worth
          exploring before or after the wedding.
        </p>

        <div className="mx-auto mt-10 max-w-xl space-y-4">
          {weddingConfig.thingsToDo.map((item) => (
            <ThingsToDoCard
              key={item.name}
              name={item.name}
              description={item.description}
              video={"video" in item ? item.video : undefined}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
