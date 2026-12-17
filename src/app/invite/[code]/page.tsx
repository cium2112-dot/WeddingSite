import Link from "next/link";
import { notFound } from "next/navigation";
import { EnvelopeInvite } from "@/components/invite/EnvelopeInvite";
import { RememberGuest } from "@/components/guest/RememberGuest";
import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { ButtonLink } from "@/components/ui/Button";
import { getHouseholdByCode } from "@/lib/households";
import { buildInviteDetails } from "@/lib/invite";

export const metadata = { title: "You're invited | Beth & Callum" };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[0.7rem] font-semibold tracking-[0.32em] text-gold uppercase">{children}</p>;
}

const Divider = () => (
  <div className="my-10 flex justify-center">
    <FoliageDivider />
  </div>
);

const textLink = "text-sage-700 underline underline-offset-4 hover:text-sage-900";

export default async function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);
  if (!household) notFound();

  // Relative links: this page is already on the wedding website.
  const d = buildInviteDetails(household, "");
  const mixed = d.groups.length > 1;

  return (
    <main className="px-4 pt-4 sm:px-6">
      <RememberGuest code={d.code} names={d.greetingNames} />
      <h1 className="sr-only">
        Wedding invitation from {d.coupleNames} for {d.greetingNames}
      </h1>
      <EnvelopeInvite forNames={d.greetingNames} coupleNames={d.coupleNames} dateLine={d.dateLine} venueName={d.venueName}>
        <div className="mx-auto my-12 max-w-xl border border-gold/30 bg-cream-50 p-2 shadow-xl shadow-ink-900/10">
          <div className="border border-gold/40 px-6 py-12 text-center sm:px-12">
            <p className="font-display text-xl font-light text-sage-800 italic">Dear {d.greetingNames},</p>
            <p className="mt-4 leading-relaxed text-sage-700">{d.inviteLine}</p>
            {d.roomCallout && (
              <p className="mt-6 border border-gold/40 bg-cream-100 px-4 py-4 font-medium leading-relaxed text-sage-800">
                {d.roomCallout}
              </p>
            )}

            <Divider />
            <p className="font-display text-2xl text-ink-900">{d.dateLine}</p>
            <p className="mt-3 font-display text-lg text-sage-800">{d.venueName}</p>
            <p className="text-sm text-sage-600">{d.venueAddress}</p>
            <p className="mt-2 text-sm text-sage-600">
              <a href={d.links.directions} target="_blank" rel="noopener noreferrer" className={textLink}>
                Get directions
              </a>{" "}
              · what3words {d.what3words}
            </p>
            <p className="mt-5 text-[0.7rem] font-semibold tracking-[0.32em] text-gold uppercase">
              Dress code · {d.dressCode}
            </p>

            {d.groups.map((g) => (
              <section key={g.type}>
                <Divider />
                <Eyebrow>{mixed ? g.title : "Invited with love"}</Eyebrow>
                <ul className="mt-3">
                  {g.names.map((n) => (
                    <li key={n} className="font-display text-2xl font-light text-sage-800 italic">
                      {n}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-sage-600">{g.arrival}</p>
                <ol className="mx-auto mt-5 max-w-xs space-y-1.5 text-left">
                  {g.schedule.map((s) => (
                    <li key={`${s.time}-${s.title}`} className="grid grid-cols-[4.5rem_1fr] gap-3">
                      <span className="text-right font-display text-gold tabular-nums">{s.time}</span>
                      <span className="border-l border-gold/30 pl-3 text-sage-800">{s.title}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ))}

            <Divider />
            <Eyebrow>{d.roomNote ? "Two things to do" : "Kindly reply"}</Eyebrow>
            <p className="mt-3 font-display text-2xl font-light text-sage-800">by {d.rsvpDeadline}</p>
            {d.roomNote && <p className="mt-4 text-sage-800">1. Reply to your invitation</p>}
            <div className="mt-6">
              <ButtonLink href={d.links.rsvp}>RSVP online</ButtonLink>
            </div>
            <p className="mt-5 text-xs text-sage-500">Your private RSVP code</p>
            <p className="mt-1 font-display text-2xl tracking-[0.3em] text-ink-900">{d.code}</p>

            {d.roomNote && (
              <div className="mt-10">
                <p className="text-sage-800">2. Book your room</p>
                <p className="mt-3 leading-relaxed text-sage-700">{d.roomNote}</p>
                <div className="mt-6">
                  <ButtonLink href={d.links.stay}>Book your room</ButtonLink>
                </div>
              </div>
            )}

            <Divider />
            <Eyebrow>Good to know</Eyebrow>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-sage-700">
              {d.goodToKnow.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center gap-3">
              <ButtonLink href={d.links.googleCalendar} variant="secondary" target="_blank" rel="noopener noreferrer">
                Add to calendar
              </ButtonLink>
              <a href={d.links.calendarFile} className={`text-xs ${textLink}`}>
                Apple or Outlook calendar
              </a>
            </div>

            <Divider />
            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
              <Link href="/" className={textLink}>
                Our website
              </Link>
              <Link href={d.links.travel} className={textLink}>
                Travel
              </Link>
              <Link href={d.links.stay} className={textLink}>
                Where to stay
              </Link>
              <Link href={d.links.faqs} className={textLink}>
                FAQs
              </Link>
            </nav>
          </div>
        </div>
      </EnvelopeInvite>
    </main>
  );
}
