import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "FAQs | Beth & Callum" };

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "What should I wear?",
    a: "Formal attire, please.",
  },
  {
    q: "Are children invited?",
    a: "[Add your policy here — e.g. immediate family children only, or all welcome.] If your invitation includes children, a child's meal option is available on the RSVP form.",
  },
  {
    q: "Can I bring a plus-one?",
    a: "Please check your invitation and private RSVP link — it will show exactly who's invited from your household. If you're unsure, just ask us directly.",
  },
  {
    q: "What's the difference between a day and evening guest?",
    a: "Day guests join us from the start of the day (ceremony onward). Evening guests are warmly invited to arrive from 7pm for food, drinks, first dance and dancing into the night.",
  },
  {
    q: "What happens if I have allergies or dietary requirements?",
    a: weddingConfig.allergyNotice,
  },
  {
    q: "By when do I need to RSVP?",
    a: `Please let us know by ${weddingConfig.rsvpDeadline.display}, using the private link on your invitation. You can update your response anytime before the deadline.`,
  },
  {
    q: "Is there parking at the venue?",
    a: weddingConfig.travel.parkingNote,
  },
  {
    q: "Do you have gift registry details?",
    // TODO (Beth & Callum): confirm once your Giftster registry is set up, then add the link here.
    a: "We'll be setting up a Giftster registry closer to the day — details will be added here once it's ready.",
  },
  {
    q: "Is the venue accessible?",
    a: "Please let us know about any accessibility needs on your RSVP form and we'll make sure everything is arranged with the venue ahead of time.",
  },
];

export default function FaqsPage() {
  return (
    <div className="px-6 py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" />

        <div className="mx-auto mt-10 max-w-xl divide-y divide-sage-200 rounded-2xl border border-sage-200 bg-cream-50">
          {FAQS.map((item) => (
            <div key={item.q} className="p-6">
              <p className="font-display text-lg text-sage-800">{item.q}</p>
              <p className="mt-2 text-sage-600">{item.a}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
