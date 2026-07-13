import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Things To Do | Beth & Callum" };

export default function ThingsToDoPage() {
  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Making a weekend of it" title="Nearby &amp; Worth a Visit" />
        <p className="mx-auto mt-6 max-w-lg text-center text-sage-700">
          If you&apos;re staying over, Llangollen and the Dee Valley are worth
          exploring before or after the wedding.
        </p>

        <div className="mx-auto mt-10 max-w-xl space-y-4">
          {weddingConfig.thingsToDo.map((item) => (
            <div key={item.name} className="rounded-2xl border border-sage-200 bg-cream-50 p-5">
              <p className="font-display text-lg text-sage-800">{item.name}</p>
              <p className="mt-1 text-sage-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
