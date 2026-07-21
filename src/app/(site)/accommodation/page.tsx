import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccommodationCodeCheck } from "@/components/accommodation/AccommodationCodeCheck";

export const metadata = { title: "Accommodation | Beth & Callum" };

export default async function AccommodationPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;

  return (
    <div className="px-6 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading eyebrow="Somewhere to rest your head" title="Accommodation" />

        <div className="mt-10">
          <AccommodationCodeCheck initialCode={code ?? ""} />
        </div>
      </div>
    </div>
  );
}
