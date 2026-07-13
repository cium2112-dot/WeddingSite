import { Countdown } from "@/components/home/Countdown";
import { VenueSpotlightCard } from "@/components/home/VenueSpotlightCard";
import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { WildflowerSprig } from "@/components/decorative/WildflowerSprig";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { weddingConfig } from "@/lib/wedding-config";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-6 pt-16 pb-20 text-center sm:pt-24">
        <div className="pointer-events-none absolute -left-4 top-6 h-28 opacity-70 sm:h-40">
          <WildflowerSprig />
        </div>
        <div className="pointer-events-none absolute -right-4 top-6 h-28 -scale-x-100 opacity-70 sm:h-40">
          <WildflowerSprig />
        </div>

        <p className="text-xs font-semibold tracking-[0.3em] text-sage-500 uppercase">
          We&apos;re getting married
        </p>
        <h1 className="mt-4 font-display text-4xl text-sage-800 italic sm:text-6xl">
          {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
        </h1>

        <div className="mt-6 flex justify-center">
          <FoliageDivider />
        </div>

        <p className="mt-6 font-display text-xl text-sage-700 sm:text-2xl">
          {weddingConfig.date.display}
        </p>
        <p className="mt-1 text-sage-600">
          {weddingConfig.venue.name}, {weddingConfig.venue.addressLine2}
        </p>

        <div className="mx-auto mt-10 max-w-md">
          <Countdown />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/rsvp">RSVP now</ButtonLink>
          <ButtonLink href="/our-story" variant="secondary">
            Our story
          </ButtonLink>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <VenueSpotlightCard />
        </div>
      </section>

      <section className="bg-cream-50 px-6 py-16">
        <Container>
          <SectionHeading eyebrow="A warm Welsh welcome" title="You're invited" />
          <p className="mx-auto mt-6 max-w-xl text-center leading-relaxed text-sage-700">
            We can&apos;t wait to celebrate with the people we love most, in a
            corner of Wales we adore. Expect a country-house garden, good
            cocktails, warm company and — if we&apos;re honest — at least one
            friendly disagreement over the rules of a board game.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-center leading-relaxed text-sage-700">
            Everything — ceremony, drinks, dinner and dancing — takes place at
            Tyn Dŵr Hall, so once you arrive you needn&apos;t go anywhere else.
          </p>
        </Container>
      </section>
    </div>
  );
}
