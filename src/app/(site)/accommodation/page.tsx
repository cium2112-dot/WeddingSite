import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { AccommodationCodeCheck } from "@/components/accommodation/AccommodationCodeCheck";
import { WhereToStay } from "@/components/accommodation/WhereToStay";

export const metadata = { title: "Accommodation | Beth & Callum" };

export default async function AccommodationPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;

  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Somewhere to rest your head" title="Accommodation" />

        <div className="mx-auto mt-10 max-w-xl space-y-4">
          <AccommodationCodeCheck initialCode={code ?? ""} />
        </div>
      </Container>

      <div className="mx-auto mt-12 max-w-4xl px-0">
        <p className="font-display text-lg text-sage-800">Where to stay</p>
        <p className="mt-1 text-sm text-sage-600">
          If you don&apos;t have onsite access, here&apos;s how nearby places
          compare for distance from Tyn Dŵr Hall — please confirm
          availability and rates directly.
        </p>
        <div className="mt-4">
          <WhereToStay />
        </div>
      </div>
    </div>
  );
}
