import { notFound } from "next/navigation";
import { getHouseholdByCode, isPastRsvpDeadline } from "@/lib/households";
import { RsvpForm } from "@/components/rsvp/RsvpForm";
import { RememberGuest } from "@/components/guest/RememberGuest";
import { NotYouButton } from "@/components/guest/NotYouButton";
import { joinNames } from "@/lib/names";
import { mealLabel } from "@/lib/meals";
import { wineLabel } from "@/lib/wine";
import { ButtonLink } from "@/components/ui/Button";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "RSVP | Beth & Callum" };

export default async function HouseholdRsvpPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);

  if (!household) {
    notFound();
  }

  const deadlinePassed = isPastRsvpDeadline();
  const names = joinNames(household.guests.map((g) => g.firstName));

  return (
    <div className="px-6 py-12 sm:py-16">
      <RememberGuest code={household.code} names={names} />
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-sage-500 uppercase">RSVP</p>
        <h1 className="mt-3 font-display text-3xl text-sage-800 sm:text-4xl">{household.label}</h1>
        <p className="mt-3 text-sage-700">
          Hello, <span className="font-display text-lg italic">{names}</span>
          <NotYouButton className="ml-3 text-sm text-sage-500" />
        </p>
        {!deadlinePassed && (
          <p className="mt-3 text-sm text-sage-600">
            Please reply by {weddingConfig.rsvpDeadline.display}. You can edit
            your answers anytime before then using this same link.
          </p>
        )}
      </div>

      <div className="mt-10">
        {deadlinePassed ? (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="rounded-2xl border border-sage-200 bg-cream-50 p-6 text-center">
              <p className="text-sage-700">
                The RSVP deadline has passed, so this form is now closed. If
                you need to change anything, please get in touch with Beth
                &amp; Callum directly.
              </p>
            </div>
            <div className="space-y-3">
              {household.guests.map((guest) => (
                <div key={guest.id} className="rounded-xl border border-sage-200 bg-cream-50 p-4">
                  <p className="font-medium text-sage-800">
                    {guest.firstName} {guest.lastName}
                  </p>
                  <p className="text-sm text-sage-600">
                    {guest.attending === null
                      ? "No response recorded"
                      : guest.attending
                        ? `Attending${guest.mealChoice ? ` · ${mealLabel(guest.mealChoice)}` : ""}${guest.winePreference ? ` · ${wineLabel(guest.winePreference)} wine` : ""}`
                        : "Not attending"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <RsvpForm household={household} />
        )}
      </div>

      <div className="mt-10 text-center">
        <ButtonLink href="/" variant="ghost">
          Back home
        </ButtonLink>
      </div>
    </div>
  );
}
