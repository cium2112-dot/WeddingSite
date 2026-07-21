import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TableNames } from "@/components/home/TableNames";
import { MemoriesGallery } from "@/components/home/MemoriesGallery";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Our Story | Beth & Callum" };

export default function OurStoryPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="How it started" title="Our Story" />

          <Reveal delay={120} className="mx-auto mt-12 max-w-xl">
            <p className="font-display text-2xl font-light leading-snug text-sage-800 italic sm:text-3xl">
              Like all great modern romances, ours began with a swipe on Tinder.
            </p>
            <div className="mt-8 space-y-6 text-[1.0625rem] leading-[1.8] text-sage-700">
              <p>
                {`At the time, ${weddingConfig.couple.partnerOneShort} was living in Leytonstone and ${weddingConfig.couple.partnerTwoShort} was in Stratford. What started as a few messages soon turned into dates, cocktails, picnics, long walks around the Olympic Park, and the realisation that we had found someone we could be completely ourselves with.`}
              </p>
              <p>
                Then the pandemic happened, and like many couples, we suddenly
                found ourselves spending far more time together than expected.
                Luckily, it turns out we make a pretty good team. Between
                lockdown walks, cosy nights in, pub quizzes, board games, and an
                ever-growing obsession with LEGO, our relationship grew into the
                life we love now.
              </p>
              <p>
                Since then, we&apos;ve built a world full of laughter, little
                adventures, shared obsessions, and the kind of memories that make
                even ordinary days feel special. From quiet nights in to days
                out, from competitive board games to planning our future
                together, we&apos;ve loved building a life that feels completely
                ours.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Curated editorial gallery — a considered few, with the full set a
          click away in the lightbox. */}
      <section className="px-6">
        <div className="mx-auto mt-24 max-w-5xl sm:mt-32">
          <Reveal className="text-center">
            <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-sage-500 uppercase">
              Us, so far
            </p>
            <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-sage-600">
              A few of our favourite moments together. Tap any photo to look closer.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <MemoriesGallery />
          </Reveal>
        </div>
      </section>

      <div className="px-6">
        <div className="mx-auto max-w-xl">
          <Reveal delay={120} className="mt-20 space-y-6 text-[1.0625rem] leading-[1.8] text-sage-700 sm:mt-28">
            <p>
              Now we&apos;re so excited to celebrate the next chapter of our
              story with the people we love most.
            </p>
            <p>
              {`We can't wait to see you at Tyn Dŵr Hall as we say "I do" and begin married life together.`}
            </p>
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-20 max-w-lg text-center">
            <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-sage-500 uppercase">
              A small confession
            </p>
            <p className="mt-4 font-display text-2xl font-light text-sage-800">
              Your table is named after board games we love
            </p>
            <p className="mt-3 text-sm text-sage-600">
              Don&apos;t worry — no rules knowledge required to enjoy the wedding breakfast.
            </p>
            <TableNames />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
