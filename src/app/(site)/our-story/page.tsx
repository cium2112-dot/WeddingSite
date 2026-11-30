import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TableNames } from "@/components/home/TableNames";
import { MemoriesFan } from "@/components/home/MemoriesFan";

export const metadata = { title: "Our Story | Beth & Callum" };

// The story in Beth & Callum's own words, split around the photos.
const BEGINNINGS = [
  "Our story started in East London, with Beth living in Leytonstone and Callum in Stratford. Our early dates were spent discovering cocktail bars, having picnics and going on long walks around the Olympic Park.",
  "Then came the pandemic, which somewhat accelerated our relationship. Nothing quite tests your compatibility like being legally required to spend almost all your time together. Fortunately, we discovered that we actually quite liked each other's company.",
  "Since then, life has taken us from East London to Newbury, then to Birmingham for Beth's doctorate in Educational Psychology, and most recently to Sandbach, Cheshire, where we've bought our first home together. Naturally, we thought it seemed perfectly sensible to buy a house and get married within just over six months of each other. Because why have one enormously expensive life event when you can have two?",
];

const TOGETHER = [
  "Along the way, we've accumulated a ridiculous number of board games, spent a considerable amount of money voluntarily being locked in rooms, built plenty of LEGO and listened to enough Bastille to probably qualify as honorary band members.",
  "We're both quite competitive, which makes our choice of hobbies questionable at times. Whether it's a board game, a pub quiz or an escape room, there's rarely such a thing as a casual game in our household.",
  "One of the best parts of moving around so much has been the brilliant friends we've made along the way. Whilst we'd love to have everyone living a little closer, we're incredibly lucky to have friends from so many different chapters of our lives. Seeing all those people together in one room is one of the things we're most looking forward to about our wedding.",
  "We've supported each other through career changes, university, house moves and everything else life has thrown at us. But perhaps the thing we love most is that we still genuinely look forward to spending time together, whether we're exploring somewhere new or having a night in surrounded by board games.",
];

function Passage({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-7 text-[1.0625rem] leading-[1.85] text-sage-700">
      {paragraphs.map((text) => (
        <Reveal as="p" key={text}>
          {text}
        </Reveal>
      ))}
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="How it started" title="Our Story" />

          <div className="mx-auto mt-12 max-w-xl">
            <Reveal delay={120}>
              <p className="mb-10 font-display text-2xl leading-snug font-light text-sage-800 italic sm:text-3xl">
                Like all great modern romances, ours began with a swipe on Tinder.
              </p>
            </Reveal>
            <Passage paragraphs={BEGINNINGS} />
          </div>
        </div>
      </div>

      {/* A fan of polaroids — a considered few, with the full set a tap away
          in the lightbox. */}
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
          <div className="mt-10">
            <MemoriesFan />
          </div>
        </div>
      </section>

      <div className="px-6">
        <div className="mx-auto max-w-xl">
          <div className="mt-20 sm:mt-28">
            <Passage paragraphs={TOGETHER} />
          </div>

          <Reveal className="mt-14 text-center">
            <p className="font-display text-2xl leading-snug font-light text-sage-800 italic sm:text-3xl">
              We can&apos;t wait to celebrate with you all in May and start the next chapter of our lives together.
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
