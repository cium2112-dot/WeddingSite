import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { generateHouseholdCode } from "../src/lib/codes";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

type InviteType = "DAY" | "EVENING";

type GuestSeed = { firstName: string; lastName: string; isChild?: boolean };
type HouseholdSeed = {
  label: string;
  guests: GuestSeed[];
  inviteType?: InviteType; // applies to every guest in the household
  accommodationEligible?: boolean;
  accommodationLink?: string; // repurposed as a plain-text room/note, not a URL
};

function g(full: string, isChild = false): GuestSeed {
  const parts = full.trim().split(" ");
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") || "", isChild };
}

// Reconciled from: (1) Beth's original name/plus-one list, (2) Callum's
// accommodation-priority list, (3) the venue's actual room-booking form
// (Accommodation List - New Booking 2027.docx), which assigns real people to
// real onsite rooms and settled several groupings the flat lists left
// ambiguous. Corrections made vs. the first import, and open questions,
// are called out inline — see the chat summary for the full list.
const households: HouseholdSeed[] = [
  // ---------- Beth's side ----------
  { label: "Christopher & Sarah Thomson", guests: [g("Christopher Thomson"), g("Sarah Thomson")], accommodationEligible: true, accommodationLink: "Bran (onsite double room)" },
  { label: "Mikey Thomson & Katy Jennings", guests: [g("Mikey Thomson"), g("Katy Jennings")], accommodationEligible: true, accommodationLink: "Ash (onsite double room)" },
  { label: "Jen Bowditch", guests: [g("Jen Bowditch")], accommodationEligible: true, accommodationLink: "Cedar (onsite double room)" },
  { label: "Helen Bowditch", guests: [g("Helen Bowditch")], accommodationEligible: true, accommodationLink: "Cherry (onsite double room)" },
  { label: "Alan & Edie Thomson", guests: [g("Alan Thomson"), g("Edie Thomson")], accommodationEligible: true, accommodationLink: "Offa (Coach House, easy access)" },
  // CORRECTION: originally imported as two solo households; the room form
  // books them together in a family room, so merged into one household.
  { label: "Jenny & Phil Thomson", guests: [g("Jenny Thomson"), g("Phil Thomson")], accommodationEligible: true, accommodationLink: "Elm (family room)" },
  // Room form says "Emma Thomson & Becca" but the Becca we have (Becca
  // Sealy) already has a separate room with Joe Elliot — left solo pending
  // confirmation of which Becca this is.
  { label: "Emma Thomson", guests: [g("Emma Thomson")], accommodationEligible: true, accommodationLink: "Grouse (glamping yurt) — room form also lists 'Becca', unconfirmed which Becca" },
  { label: "Paul & Martine Thomson", guests: [g("Paul Thomson"), g("Martine Thomson")], accommodationEligible: true, accommodationLink: "Carrog (Coach House)" },
  { label: "Tony, Tracey, Nansi & Jonah Eccott", guests: [g("Tony Eccott"), g("Tracey Eccott"), g("Nansi Eccott"), g("Jonah Eccott")], accommodationEligible: true, accommodationLink: "Mallard & Pheasant (two glamping yurts)" },
  { label: "Emily Davies & Ewan Haines-Davies", guests: [g("Emily Davies"), g("Ewan Haines-Davies")], accommodationEligible: true, accommodationLink: "Birch (onsite double room)" },
  { label: "Hannah Whitehouse", guests: [g("Hannah Whitehouse")], accommodationEligible: true, accommodationLink: "Pandy (Coach House)" },
  { label: "Becca Sealy & Joe Elliot", guests: [g("Becca Sealy"), g("Joe Elliot")], accommodationEligible: true, accommodationLink: "Oak (onsite double room)" },
  // CORRECTION: George Hanley confirmed as a child on Callum's list.
  { label: "Abi, Jamie & George Hanley", guests: [g("Abi Hanley"), g("Jamie Hanley"), g("George Hanley", true)], accommodationEligible: true, accommodationLink: "Willow (onsite double room)" },
  { label: "Ryan Melish & Lorren", guests: [g("Ryan Melish"), g("Lorren")] },
  { label: "Alex & Anna Clements", guests: [g("Alex Clements"), g("Anna Clements")] },
  { label: "Lewis & Emily Boycott-Beck", guests: [g("Lewis Boycott-Beck"), g("Emily Boycott-Beck")] },
  { label: "Tom Cooksey & Sarah", guests: [g("Tom Cooksey"), g("Sarah")] },
  { label: "Bernie & Gav Stratford", guests: [g("Bernie Stratford"), g("Gav Stratford")] },
  { label: "Laura, Dan & Ollie Foxler", guests: [g("Laura Foxler"), g("Dan Foxler"), g("Ollie Foxler")] },
  { label: "Johnathan, Kate, Elise & Isla Bufton", guests: [g("Johnathan Bufton"), g("Kate Bufton"), g("Elise Bufton"), g("Isla Bufton")] },
  // "Gaby" also appears solo on Callum's list (Callum's Additional) — kept
  // here as originally grouped; flagged as a possible duplicate reference.
  { label: "Anne, Les & Gaby Bufton", guests: [g("Anne Bufton"), g("Les Bufton"), g("Gaby")] },
  // CORRECTION: was solo; Matt Globe (from Callum's list) is her plus-one
  // per the room form (Holly, booked to "Matt & Sarah").
  { label: "Matt & Sarah Globe", guests: [g("Matt Globe"), g("Sarah Globe")], accommodationEligible: true, accommodationLink: "Holly (onsite double room)" },
  // CORRECTION: Kenny Everett moved out (see Sally & Kenny Everett below) —
  // matched with Sally Everett by surname on Callum's list. Also
  // cross-referenced on Callum's list as "Night" — corrected from the DAY
  // default.
  { label: "Sam BOTCT & David BOTCT", guests: [g("Sam BOTCT"), g("David BOTCT")], inviteType: "EVENING" },
  { label: "Colin & Katie Globe", guests: [g("Colin Globe"), g("Katie Globe")] },
  // Cross-referenced on Callum's list as "Night" — corrected from DAY.
  { label: "Mike Davies (Uni)", guests: [g("Mike Davies")], inviteType: "EVENING" },
  // Callum's list has "Chris Davis (Guillermo)" — treated as the same
  // person as "Craig Davies" here (likely transcription variance between
  // the two lists); flagged for confirmation.
  { label: "Helen, Craig Davies & Guillermo", guests: [g("Helen Davies"), g("Craig Davies"), g("Guillermo Garcia del Valle")] },
  { label: "Uni Girls", guests: [g("Uni Girls"), g("Uni 1"), g("Uni 2"), g("Uni 3")] },
  // Cross-referenced on Callum's list as "Night" — corrected from DAY.
  { label: "Lucy BOTCT", guests: [g("Lucy BOTCT")], inviteType: "EVENING" },
  { label: "Brandy BOTCT", guests: [g("Brandy BOTCT")], inviteType: "EVENING" },

  // ---------- Callum's side ----------
  { label: "Jennie Henderson", guests: [g("Jennie Henderson")], accommodationEligible: true, accommodationLink: "Nest (onsite double room)" },
  // Shares a cottage with the Dommetts below, but kept as her own household
  // pending confirmation of whether she & Jennie Henderson are a couple.
  { label: "Derek Henderson", guests: [g("Derek Henderson")], accommodationEligible: true, accommodationLink: "Yew Tree cottage (sharing with the Dommett family)" },
  { label: "Megan, Joel, Jonah, Bronte & Frankie Dommett", guests: [g("Megan Dommett"), g("Joel Dommett"), g("Jonah Dommett", true), g("Bronte Dommett", true), g("Frankie Dommett", true)], accommodationEligible: true, accommodationLink: "Yew Tree cottage" },
  { label: "Tom, Lily & Wilfred Waite", guests: [g("Tom Waite"), g("Lily Waite", true), g("Wilfred Waite", true)] },
  // Room form says "family (4)" but only Maisie is named — 3 more guests TBC.
  { label: "Maisie Henderson", guests: [g("Maisie Henderson")], accommodationEligible: true, accommodationLink: "Beech (family room — booked for 4, only Maisie named so far)" },
  { label: "Ian & Joan Forbes", guests: [g("Ian Forbes"), g("Joan Forbes")] },
  { label: "Rosie & Richard Bolton", guests: [g("Rosie Bolton"), g("Richard Bolton")] },
  { label: "Liz & Brian Landers", guests: [g("Liz Landers"), g("Brian Landers")] },
  { label: "Aran Crockford", guests: [g("Aran Crockford")], accommodationEligible: true, accommodationLink: "Ceiriog (Coach House)" },
  { label: "Brython Edwards", guests: [g("Brython Edwards")], accommodationEligible: true, accommodationLink: "Dinas (Coach House)" },
  // Room form says "family (3)" but only Sion is named — 2 more guests TBC.
  { label: "Sion Edwards", guests: [g("Sion Edwards")], accommodationEligible: true, accommodationLink: "Pengwern (Coach House, family room — booked for 3, only Sion named so far)" },
  { label: "Geraint Jeffreys", guests: [g("Geraint Jeffreys")], accommodationEligible: true, accommodationLink: "Glyn (Coach House)" },
  { label: "Carly Cranshaw", guests: [g("Carly Cranshaw")], accommodationEligible: true, accommodationLink: "Ptarmigan (glamping yurt)" },
  { label: "Shirley Yaw", guests: [g("Shirley Yaw")] },
  // Callum's list shows a "2" count for Liv — one unnamed plus-one, TBC.
  { label: "Liv Lumpston", guests: [g("Liv Lumpston")] },
  { label: "Mary Carson", guests: [g("Mary Carson")] },
  // Resolves the "count: 3" against Callum Carson on the original list —
  // the room form names his family as Callum Carson/Laura/Jonathan.
  { label: "Callum Carson, Laura & Jonathan", guests: [g("Callum Carson"), g("Laura"), g("Jonathan")], accommodationEligible: true, accommodationLink: "Nantyr (Coach House)" },
  { label: "Joy", guests: [g("Joy")], inviteType: "EVENING" }, // surname unknown ("Joy ??" on the source list)
  { label: "Alex & Brian Watkin", guests: [g("Alex Watkin"), g("Brian Watkin")], inviteType: "EVENING" },
  { label: "Mo", guests: [g("Mo")], inviteType: "EVENING" }, // surname unknown ("Mo ??")
  // "Bob" and "Angie" are adjacent, same group/tier/night on the source
  // list — assumed a couple; flagged for confirmation, both first-name only.
  { label: "Bob & Angie", guests: [g("Bob"), g("Angie")], inviteType: "EVENING" },
  // CORRECTION: Kenny Everett moved here from the BOTCT household — paired
  // by surname with Sally Everett on Callum's list.
  { label: "Sally & Kenny Everett", guests: [g("Sally Everett"), g("Kenny Everett")], inviteType: "EVENING" },
  { label: "Peter Denman", guests: [g("Peter Denman")] },
  { label: "Amanda", guests: [g("Amanda")], inviteType: "EVENING" }, // first name only
  { label: "Daniel Shaw", guests: [g("Daniel Shaw")] },
  { label: "Gaby (Callum's Additional)", guests: [g("Gaby")] }, // possible duplicate of the Gaby in the Bufton household — flagged
  { label: "Lizzy", guests: [g("Lizzy")] }, // first name only
  { label: "Luke Cotton", guests: [g("Luke Cotton")], inviteType: "EVENING" },
  { label: "Val", guests: [g("Val")], inviteType: "EVENING" }, // surname unknown ("Val ??")
  // Possibly the same person as "Luke Cotton" above (BOTCT nickname?) —
  // flagged as a likely duplicate rather than guessed away.
  { label: "Luke (CT) BOTCT", guests: [{ firstName: "Luke", lastName: "(CT) BOTCT" }], inviteType: "EVENING" },
  { label: "Geet", guests: [g("Geet")] }, // first name only
  { label: "Villian", guests: [g("Villian")] }, // first name only, as given
  { label: "Iris", guests: [g("Iris")] }, // first name only
  { label: "Carolyn & Martin O'Niel", guests: [g("Carolyn O'Niel"), g("Martin O'Niel")] },
];

async function main() {
  await prisma.guest.deleteMany();
  await prisma.household.deleteMany();

  for (const h of households) {
    await prisma.household.create({
      data: {
        code: generateHouseholdCode(),
        label: h.label,
        accommodationEligible: !!h.accommodationEligible,
        accommodationLink: h.accommodationLink,
        guests: {
          create: h.guests.map((guest) => ({
            firstName: guest.firstName,
            lastName: guest.lastName,
            isChild: !!guest.isChild,
            inviteType: h.inviteType ?? "DAY",
          })),
        },
      },
    });
  }

  const created = await prisma.household.findMany({ include: { guests: true }, orderBy: { label: "asc" } });
  const totalGuests = created.reduce((sum, h) => sum + h.guests.length, 0);
  console.log(`Imported ${created.length} households, ${totalGuests} guests:\n`);
  for (const h of created) {
    console.log(`  ${h.code}  ${h.label}  (${h.guests.length})${h.accommodationEligible ? "  [onsite]" : ""}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
