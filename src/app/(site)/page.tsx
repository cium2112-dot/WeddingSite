import Image from "next/image";
import { Countdown } from "@/components/home/Countdown";
import { VenueGallery } from "@/components/home/VenueGallery";
import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { weddingConfig } from "@/lib/wedding-config";

export default function HomePage() {
  return (
    <div>
      <section className="relative">
        <div className="relative h-[58vh] min-h-[420px] w-full overflow-hidden sm:h-[74vh] sm:min-h-[560px]">
          <Image
            src="/images/hero.png"
            alt={`Illustration of ${weddingConfig.couple.partnerOneShort} & ${weddingConfig.couple.partnerTwoShort} at ${weddingConfig.venue.name}`}
            fill
            priority
            sizes="100vw"
            className="animate-hero-zoom object-cover object-[center_38%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream-100 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto -mt-24 max-w-2xl px-6 sm:-mt-36">
          <div
            className="animate-fade-up rounded-[2.5rem] border border-sage-200/80 bg-cream-50/95 px-6 py-12 text-center opacity-0 shadow-2xl shadow-ink-900/[0.07] backdrop-blur-sm sm:px-16 sm:py-16"
            style={{ animationDelay: "0.35s" }}
          >
            <p className="text-[0.7rem] font-semibold tracking-[0.34em] text-sage-500 uppercase">
              We&apos;re getting married
            </p>
            <h1 className="mt-5 font-display text-[3.25rem] font-light leading-[0.95] tracking-[-0.02em] text-sage-800 italic sm:text-8xl">
              {weddingConfig.couple.partnerOneShort} &amp; {weddingConfig.couple.partnerTwoShort}
            </h1>

            <div className="mt-8 flex justify-center">
              <FoliageDivider />
            </div>

            <p className="mt-8 font-display text-xl font-normal text-sage-700 sm:text-2xl">
              {weddingConfig.date.display}
            </p>
            <p className="mt-1.5 text-sage-600">
              {weddingConfig.venue.name}, {weddingConfig.venue.addressLine2}
            </p>

            <div className="mx-auto mt-12 max-w-md">
              <Countdown />
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/rsvp">RSVP now</ButtonLink>
              <ButtonLink href="/our-story" variant="secondary">
                Our story
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-50 px-6 py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="A warm Welsh welcome" title="You're invited" />
          <Reveal delay={120} className="mx-auto mt-10 max-w-lg space-y-5 text-center text-[1.0625rem] leading-[1.75] text-sage-700">
            <p>
              We can&apos;t wait to celebrate with the people we love most, in a
              corner of Wales we adore. Expect a beautiful garden, good
              cocktails, warm company and — if we&apos;re honest — at least one
              friendly disagreement over the rules of a board game.
            </p>
            <p>
              Everything — ceremony, drinks, dinner and dancing — takes place at
              Tyn Dŵr Hall, so once you arrive you needn&apos;t go anywhere else.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="px-6 py-24 sm:py-32">
        <SectionHeading eyebrow="A glimpse of the day" title="Tyn Dŵr Hall" />
        <Reveal delay={120} className="mt-14">
          <VenueGallery />
        </Reveal>
      </section>
    </div>
  );
}
