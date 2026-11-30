import { CodeEntryForm } from "@/components/rsvp/CodeEntryForm";
import { FoliageDivider } from "@/components/decorative/FoliageDivider";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "RSVP | Beth & Callum" };

export default function RsvpEntryPage() {
  return (
    <div className="px-6 py-16 text-center sm:py-24">
      <p className="text-xs font-semibold tracking-[0.3em] text-sage-500 uppercase">
        Kindly reply
      </p>
      <h1 className="mt-4 font-display text-4xl text-sage-800 sm:text-5xl">RSVP</h1>
      <div className="mt-5 flex justify-center">
        <FoliageDivider />
      </div>
      <p className="mx-auto mt-6 max-w-md text-sage-700">
        Enter the invitation code from your card to let us know you&apos;ll be
        there — and tell us a little about how you&apos;d like the day to go.
      </p>
      <p className="mt-4 font-display text-lg text-sage-800 italic">
        Please reply by {weddingConfig.rsvpDeadline.display}.
      </p>
      <CodeEntryForm />
    </div>
  );
}
