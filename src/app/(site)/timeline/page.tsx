import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Timeline | Beth & Callum" };

export default function TimelinePage() {
  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={weddingConfig.date.display} title="The day itself" />

        <p className="mx-auto mt-6 max-w-lg text-center text-sage-700">
          Day guests are with us from the start — evening guests, we can&apos;t
          wait to see you from 7pm for dancing, drinks and cake.
        </p>

        <ol className="relative mt-12 space-y-8 border-l border-sage-300 pl-8">
          {weddingConfig.timeline.map((item) => (
            <li key={item.time} className="relative">
              <span className="absolute -left-[2.55rem] top-1 h-3 w-3 rounded-full border-2 border-sage-500 bg-cream-50" />
              <p className="font-display text-lg text-sage-500">{item.time}</p>
              <p className="mt-0.5 font-display text-xl text-sage-800">{item.title}</p>
              {item.description && (
                <p className="mt-1 text-sage-600">{item.description}</p>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </div>
  );
}
