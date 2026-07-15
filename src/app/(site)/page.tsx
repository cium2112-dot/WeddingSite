import Image from "next/image";
import { Countdown } from "@/components/home/Countdown";
import { VenueGallery } from "@/components/home/VenueGallery";
import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { weddingConfig } from "@/lib/wedding-config";

export default function HomePage() {
  return (
    <div>
      <section className="relative">
        <div className="relative h-[52vh] min-h-[360px] w-full overflow-hidden sm:h-[68vh] sm:min-h-[480px]">
          <Image
            src="/images/hero.png"
            alt={`Illustration of ${weddingConfig.couple.partnerOneShort} & ${weddingConfig.couple.partnerTwoShort} at ${weddingConfig.venue.name}`}
            fill
            priority
            sizes="100vw"
            className="animate-hero-zoom object-cover object-[center_38%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cream-100 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto -mt-20 max-w-2xl px-6 sm:-mt-28">
          <div
            className="animate-fade-up rounded-[2rem] border border-sage-200 bg-cream-50 px-6 py-10 text-center opacity-0 shadow-xl shadow-ink-900/5 sm:px-12 sm:py-14"
            style={{ animationDelay: "0.35s" }}
          >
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
          </div>
        </div>
      </section>

      <section className="bg-cream-50 px-6 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="A warm Welsh welcome" title="You're invited" />
          <p className="mx-auto mt-6 max-w-xl text-center leading-relaxed text-sage-700">
            We can&apos;t wait to celebrate with the people we love most, in a
            corner of Wales we adore. Expect a beautiful garden, good
            cocktails, warm company and — if we&apos;re honest — at least one
            friendly disagreement over the rules of a board game.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-center leading-relaxed text-sage-700">
            Everything — ceremony, drinks, dinner and dancing — takes place at
            Tyn Dŵr Hall, so once you arrive you needn&apos;t go anywhere else.
          </p>
        </Container>
      </section>

      <section className="px-6 py-16 sm:py-20">
        <SectionHeading eyebrow="A glimpse of the day" title="Tyn Dŵr Hall" />
        <div className="mt-10">
          <VenueGallery />
        </div>
      </section>
    </div>
  );
}
