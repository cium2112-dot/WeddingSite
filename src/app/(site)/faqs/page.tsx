import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/faqs/FaqAccordion";
import { weddingConfig } from "@/lib/wedding-config";

export const metadata = { title: "FAQs | Beth & Callum" };

const { venue, travel, menu } = weddingConfig;

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Where is the wedding?",
    a: `Everything takes place at ${venue.name}, ${venue.addressLine1}, ${venue.addressLine2}, ${venue.postcode}: the ceremony, drinks, wedding breakfast and dancing. Directions and what3words are on our Travel page.`,
  },
  {
    q: "What time should I arrive?",
    a: "Day guests, please arrive from 12 noon, ready for the ceremony at 1pm. Evening guests, join us from 7pm. Carriages are at midnight.",
  },
  {
    q: "What's the difference between a day and evening guest?",
    a: "Day guests join us from the start of the day (ceremony onward). Evening guests are warmly invited to arrive from 7pm for food, drinks, first dance and dancing into the night.",
  },
  {
    q: "What should I wear?",
    a: "Formal attire, please — think your smartest evening wear. We can't wait to see you all dressed up with us.",
  },
  {
    q: "Can I bring a plus-one?",
    a: "Please check your invitation and private RSVP link — it will show exactly who's invited from your household. If you're unsure, just ask us directly.",
  },
  {
    q: "Are children invited?",
    a: "Your invitation and private RSVP link name everyone invited from your household, including any children. There's a children's menu for our younger day guests.",
  },
  {
    q: "Can I change my RSVP after sending it?",
    a: "Yes. Use the same private link to update your answers at any point before the RSVP deadline on your invitation. After that, please get in touch with us directly.",
  },
  {
    q: "I can't find my invitation code. What should I do?",
    a: "It's in your invitation email, and the link there fills it in for you. If you still can't find it, reply to that email or ask us directly.",
  },
  {
    q: "What's on the menu?",
    a: `There's a meat menu, a vegetarian / vegan menu and a children's menu. Day guests can see the courses and choose when they RSVP. ${menu.notFinal}`,
  },
  {
    q: "What happens if I have allergies or dietary requirements?",
    a: weddingConfig.allergyNotice,
  },
  {
    q: "Is there a bar?",
    a: "Yes. The Dickens Bar opens as guests arrive from 12 noon.",
  },
  {
    q: "Can I request a song?",
    a: "Please do. There's a space for your song request on the RSVP form.",
  },
  {
    q: "Is there somewhere to stay?",
    a: "Some households have a room set aside in the main house, and the accommodation page will tell you if that's you. For everyone else, it lists recommended places to stay nearby.",
  },
  {
    q: "When can I check in to a room at the hall?",
    a: "Check-in begins from 12 noon on the day.",
  },
  {
    q: "Is there parking at the venue?",
    a: [travel.parkingNote, ...travel.parkingDetails, travel.overnightNote].join(" "),
  },
  {
    q: "Can I get there by train?",
    a: "Yes. The nearest stations are Chirk and Ruabon, both fifteen to twenty minutes from the venue. We'd recommend pre-booking a taxi from the station.",
  },
  {
    q: "How do I get home at the end of the night?",
    a: `${travel.taxiNote} Local firms are listed on our Travel page.`,
  },
  {
    q: "Is the venue accessible?",
    a: "Please let us know about any accessibility needs on your RSVP form and we'll make sure everything is arranged with the venue ahead of time. There's priority / disabled parking on site.",
  },
  {
    q: "Do you have gift registry details?",
    // TODO (Beth & Callum): confirm once your Giftster registry is set up, then add the link here.
    a: "We'll be setting up a Giftster registry closer to the day — details will be added here once it's ready.",
  },
];

export default function FaqsPage() {
  return (
    <div className="px-6 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Good to know" title="Frequently Asked Questions" />

        <Reveal delay={120} className="mt-12">
          <FaqAccordion items={FAQS} />
        </Reveal>
      </Container>
    </div>
  );
}
