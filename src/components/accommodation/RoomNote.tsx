import Link from "next/link";
import { roomSentence } from "@/lib/names";

// A gentle nudge about rooms at the venue. Guests with a room set aside are
// invited to book it; everyone else is asked to enquire before looking
// elsewhere, as rooms may still be free.
export function RoomNote({
  allocated,
  room,
  accommodationHref,
}: {
  allocated: boolean;
  room?: string | null;
  /** Adds a link to the accommodation page, for use away from it. */
  accommodationHref?: string;
}) {
  const link = "font-medium text-sage-800 underline underline-offset-4 hover:text-sage-900";

  return (
    <div className="rounded-2xl border border-gold/30 bg-gold-soft/40 p-6 text-center" role="note">
      <p className="text-[0.7rem] font-semibold tracking-[0.28em] text-gold uppercase">
        {allocated ? "Staying at the hall" : "Where to stay"}
      </p>
      {allocated ? (
        <>
          <p className="mt-2 font-display text-xl text-sage-800">A room has been set aside for you</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-sage-700">
            You&apos;re one of a select few guests we&apos;ve reserved a room for at Tyn Dŵr Hall
            {roomSentence(room)}, and we&apos;d really love you to stay with us. We&apos;d like the venue
            to be full of the people we love most. If you&apos;re not able to stay at the venue, please let Callum
            or Beth know as soon as you can, so we can offer your room to someone else.
          </p>
          {accommodationHref && (
            <p className="mt-3 text-sm">
              <Link href={accommodationHref} className={link}>
                Book your room →
              </Link>
            </p>
          )}
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-xl text-sage-800">Looking for a room?</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-sage-700">
            We&apos;d love the venue to be as full as possible on the night. You haven&apos;t been allocated a
            room, but there may still be some available, so please get in touch with Callum or Beth to ask before
            you book anywhere else.
            {accommodationHref && " If there's nothing free, we've listed some lovely places to stay nearby."}
          </p>
          {accommodationHref && (
            <p className="mt-3 text-sm">
              <Link href={accommodationHref} className={link}>
                See places to stay nearby →
              </Link>
            </p>
          )}
        </>
      )}
    </div>
  );
}
