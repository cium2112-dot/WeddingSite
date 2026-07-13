import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { TableNames } from "@/components/home/TableNames";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "Our Story | Beth & Callum" };

export default function OurStoryPage() {
  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="How it started" title="Our Story" />

        <div className="mx-auto mt-8 max-w-xl space-y-6 leading-relaxed text-sage-700">
          <p>Like all great modern romances, ours began with a swipe on Tinder.</p>
          <p>
            {`At the time, ${weddingConfig.couple.partnerOneShort} was living in Leytonstone and ${weddingConfig.couple.partnerTwoShort} was in Stratford. What started as a few messages soon turned into dates, cocktails, picnics, long walks around the Olympic Park, and the realisation that we had found someone we could be completely ourselves with.`}
          </p>
          <p>
            Then the pandemic happened, and like many couples, we suddenly
            found ourselves spending far more time together than expected.
            Luckily, it turns out we make a pretty good team. Between
            lockdown walks, cosy nights in, pub quizzes, board games, an
            ever-growing obsession with LEGO, and many, many cups of tea, our
            relationship grew into the life we love now.
          </p>
          <p>
            Since then, we&apos;ve built a world full of laughter, little
            adventures, shared obsessions, and the kind of memories that make
            even ordinary days feel special. From quiet nights in to days
            out, from competitive board games to planning our future
            together, we&apos;ve loved building a life that feels completely
            ours.
          </p>
          <p>
            Now we&apos;re so excited to celebrate the next chapter of our
            story with the people we love most.
          </p>
          <p>
            {`We can't wait to see you at Tyn Dŵr Hall as we say "I do" and begin married life together.`}
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-lg text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-sage-500 uppercase">
            A small confession
          </p>
          <p className="mt-3 font-display text-xl text-sage-800">
            Your table is named after a game we love
          </p>
          <p className="mt-2 text-sm text-sage-600">
            Don&apos;t worry — no rules knowledge required to enjoy the wedding breakfast.
          </p>
          <TableNames />
        </div>
      </Container>
    </div>
  );
}
