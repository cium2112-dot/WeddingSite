import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { generateHouseholdCode } from "../src/lib/codes";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

type InviteType = "DAY" | "EVENING";

type GuestSeed = { firstName: string; lastName: string; inviteType: InviteType; isChild: boolean };
type HouseholdSeed = {
  label: string;
  guests: GuestSeed[];
  accommodationEligible?: boolean;
  accommodationLink?: string; // plain-text room name, not a URL
};

// Generated from "Guest List.xlsx" (the couple's own household/day-night
// spreadsheet) via scripts/import-real-guests.ts's companion script — see
// chat for the reconciliation notes against the venue's room-booking form.
// Main-house accommodation (accommodationEligible) is only set for rooms
// physically in Tyn Dŵr Hall itself (Suites + Guestrooms in Hall) — glamping
// yurts, the cottage, and the Coach House are deliberately left unmarked per
// the couple's instruction that only main-house guests see a room
// allocation on the site.
const households: HouseholdSeed[] = [
  { label: "Christopher & Sarah Thomson", guests: [{ firstName: "Christopher", lastName: "Thomson", inviteType: "DAY", isChild: false }, { firstName: "Sarah", lastName: "Thomson", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Bran" },
  { label: "Mikey Thomson & Katy Jennings", guests: [{ firstName: "Mikey", lastName: "Thomson", inviteType: "DAY", isChild: false }, { firstName: "Katy", lastName: "Jennings", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Ash" },
  { label: "Jen Bowditch", guests: [{ firstName: "Jen", lastName: "Bowditch", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Cedar" },
  { label: "Helen Bowditch", guests: [{ firstName: "Helen", lastName: "Bowditch", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Cherry" },
  { label: "Alan & Edie Thomson", guests: [{ firstName: "Alan", lastName: "Thomson", inviteType: "DAY", isChild: false }, { firstName: "Edie", lastName: "Thomson", inviteType: "DAY", isChild: false }] },
  { label: "Jenny Thomson", guests: [{ firstName: "Jenny", lastName: "Thomson", inviteType: "DAY", isChild: false }] },
  { label: "Emma Thomson", guests: [{ firstName: "Emma", lastName: "Thomson", inviteType: "DAY", isChild: false }] },
  { label: "Phil Thomson", guests: [{ firstName: "Phil", lastName: "Thomson", inviteType: "DAY", isChild: false }] },
  { label: "Paul & Martine Thomson", guests: [{ firstName: "Paul", lastName: "Thomson", inviteType: "DAY", isChild: false }, { firstName: "Martine", lastName: "Thomson", inviteType: "DAY", isChild: false }] },
  { label: "Tony, Tracey, Nansi & Jonah Eccott", guests: [{ firstName: "Tony", lastName: "Eccott", inviteType: "DAY", isChild: false }, { firstName: "Tracey", lastName: "Eccott", inviteType: "DAY", isChild: false }, { firstName: "Nansi", lastName: "Eccott", inviteType: "DAY", isChild: false }, { firstName: "Jonah", lastName: "Eccott", inviteType: "DAY", isChild: false }] },
  { label: "Emily Davies & Ewan Haines-Davies", guests: [{ firstName: "Emily", lastName: "Davies", inviteType: "DAY", isChild: false }, { firstName: "Ewan", lastName: "Haines-Davies", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Birch" },
  { label: "Hannah Whitehouse", guests: [{ firstName: "Hannah", lastName: "Whitehouse", inviteType: "DAY", isChild: false }] },
  { label: "Becca Sealy & Joe Elliot", guests: [{ firstName: "Becca", lastName: "Sealy", inviteType: "DAY", isChild: false }, { firstName: "Joe", lastName: "Elliot", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Oak" },
  { label: "Abi, Jamie & George Hanley", guests: [{ firstName: "Abi", lastName: "Hanley", inviteType: "DAY", isChild: false }, { firstName: "Jamie", lastName: "Hanley", inviteType: "DAY", isChild: false }, { firstName: "George", lastName: "Hanley", inviteType: "DAY", isChild: true }], accommodationEligible: true, accommodationLink: "Willow" },
  { label: "Ryan Melish & Lorren Doughlas", guests: [{ firstName: "Ryan", lastName: "Melish", inviteType: "DAY", isChild: false }, { firstName: "Lorren", lastName: "Doughlas", inviteType: "EVENING", isChild: false }] },
  { label: "Alex & Anna Clements", guests: [{ firstName: "Alex", lastName: "Clements", inviteType: "DAY", isChild: false }, { firstName: "Anna", lastName: "Clements", inviteType: "DAY", isChild: false }] },
  { label: "Lewis & Emily Boycott-Beck", guests: [{ firstName: "Lewis", lastName: "Boycott-Beck", inviteType: "DAY", isChild: false }, { firstName: "Emily", lastName: "Boycott-Beck", inviteType: "DAY", isChild: false }] },
  { label: "Tom Cooksey & Sarah Legg", guests: [{ firstName: "Tom", lastName: "Cooksey", inviteType: "DAY", isChild: false }, { firstName: "Sarah", lastName: "Legg", inviteType: "DAY", isChild: false }] },
  { label: "Bernie & Gav Stratford", guests: [{ firstName: "Bernie", lastName: "Stratford", inviteType: "DAY", isChild: false }, { firstName: "Gav", lastName: "Stratford", inviteType: "DAY", isChild: false }] },
  { label: "Laura, Dan & Ollie Foxler", guests: [{ firstName: "Laura", lastName: "Foxler", inviteType: "DAY", isChild: false }, { firstName: "Dan", lastName: "Foxler", inviteType: "DAY", isChild: false }, { firstName: "Ollie", lastName: "Foxler", inviteType: "DAY", isChild: true }] },
  { label: "Jonathan, Kate, Elise & Isla Bufton", guests: [{ firstName: "Jonathan", lastName: "Bufton", inviteType: "DAY", isChild: false }, { firstName: "Kate", lastName: "Bufton", inviteType: "DAY", isChild: false }, { firstName: "Elise", lastName: "Bufton", inviteType: "DAY", isChild: true }, { firstName: "Isla", lastName: "Bufton", inviteType: "DAY", isChild: true }] },
  { label: "Anne & Les Bufton", guests: [{ firstName: "Anne", lastName: "Bufton", inviteType: "DAY", isChild: false }, { firstName: "Les", lastName: "Bufton", inviteType: "DAY", isChild: false }] },
  { label: "Jennie Henderson", guests: [{ firstName: "Jennie", lastName: "Henderson", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Nest" },
  { label: "Derek Henderson", guests: [{ firstName: "Derek", lastName: "Henderson", inviteType: "DAY", isChild: false }] },
  { label: "Megan, Joel, Jonah, Bronte & Frankie Dommett", guests: [{ firstName: "Megan", lastName: "Dommett", inviteType: "DAY", isChild: false }, { firstName: "Joel", lastName: "Dommett", inviteType: "DAY", isChild: false }, { firstName: "Jonah", lastName: "Dommett", inviteType: "DAY", isChild: true }, { firstName: "Bronte", lastName: "Dommett", inviteType: "DAY", isChild: true }, { firstName: "Frankie", lastName: "Dommett", inviteType: "DAY", isChild: true }] },
  { label: "Maisie Henderson & Tom, Lily & Wilfred Waite", guests: [{ firstName: "Lily", lastName: "Waite", inviteType: "DAY", isChild: true }, { firstName: "Wilfred", lastName: "Waite", inviteType: "DAY", isChild: true }, { firstName: "Maisie", lastName: "Henderson", inviteType: "DAY", isChild: false }, { firstName: "Tom", lastName: "Waite", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Beech" },
  { label: "Joan Forbes", guests: [{ firstName: "Joan", lastName: "Forbes", inviteType: "DAY", isChild: false }] },
  { label: "Rosie & Richard Bolton", guests: [{ firstName: "Rosie", lastName: "Bolton", inviteType: "DAY", isChild: false }, { firstName: "Richard", lastName: "Bolton", inviteType: "DAY", isChild: false }] },
  { label: "Liz & Brian Landers", guests: [{ firstName: "Liz", lastName: "Landers", inviteType: "DAY", isChild: false }, { firstName: "Brian", lastName: "Landers", inviteType: "DAY", isChild: false }] },
  { label: "Aran Crockford", guests: [{ firstName: "Aran", lastName: "Crockford", inviteType: "DAY", isChild: false }] },
  { label: "Brython Edwards & Gaby McKnight", guests: [{ firstName: "Brython", lastName: "Edwards", inviteType: "DAY", isChild: false }, { firstName: "Gaby", lastName: "McKnight", inviteType: "DAY", isChild: false }] },
  { label: "Sion Edwards, Shirley Yaw & Cai Edwards", guests: [{ firstName: "Sion", lastName: "Edwards", inviteType: "DAY", isChild: false }, { firstName: "Shirley", lastName: "Yaw", inviteType: "DAY", isChild: false }, { firstName: "Cai", lastName: "Edwards", inviteType: "DAY", isChild: false }] },
  { label: "Geraint Jeffreys & Lizzy Haynes", guests: [{ firstName: "Geraint", lastName: "Jeffreys", inviteType: "DAY", isChild: false }, { firstName: "Lizzy", lastName: "Haynes", inviteType: "DAY", isChild: false }] },
  { label: "Carly Cranshaw", guests: [{ firstName: "Carly", lastName: "Cranshaw", inviteType: "DAY", isChild: false }] },
  { label: "Matt & Sarah Cox", guests: [{ firstName: "Matt", lastName: "Cox", inviteType: "DAY", isChild: false }, { firstName: "Sarah", lastName: "Cox", inviteType: "DAY", isChild: false }], accommodationEligible: true, accommodationLink: "Holly" },
  { label: "Sam & David Backhouse", guests: [{ firstName: "Sam", lastName: "Backhouse", inviteType: "EVENING", isChild: false }, { firstName: "David", lastName: "Backhouse", inviteType: "EVENING", isChild: false }] },
  { label: "Liv & Georgina Holben Lumsden", guests: [{ firstName: "Liv", lastName: "Holben Lumsden", inviteType: "DAY", isChild: false }, { firstName: "Georgina", lastName: "Holben Lumsden", inviteType: "DAY", isChild: false }] },
  { label: "Mary Carson", guests: [{ firstName: "Mary", lastName: "Carson", inviteType: "DAY", isChild: false }] },
  { label: "Callum, Nicola, Son & Seren Carson", guests: [{ firstName: "Callum", lastName: "Carson", inviteType: "DAY", isChild: false }, { firstName: "Son", lastName: "Carson", inviteType: "DAY", isChild: true }, { firstName: "Seren", lastName: "Carson", inviteType: "DAY", isChild: true }, { firstName: "Nicola", lastName: "Carson", inviteType: "DAY", isChild: false }] },
  { label: "Joy Kett", guests: [{ firstName: "Joy", lastName: "Kett", inviteType: "EVENING", isChild: false }] },
  { label: "Alex & Brian Watkin", guests: [{ firstName: "Alex", lastName: "Watkin", inviteType: "EVENING", isChild: false }, { firstName: "Brian", lastName: "Watkin", inviteType: "EVENING", isChild: false }] },
  { label: "Mo Oliviro & Bob Lerwel", guests: [{ firstName: "Mo", lastName: "Oliviro", inviteType: "EVENING", isChild: false }, { firstName: "Bob", lastName: "Lerwel", inviteType: "EVENING", isChild: false }] },
  { label: "Angie Bennett", guests: [{ firstName: "Angie", lastName: "Bennett", inviteType: "EVENING", isChild: false }] },
  { label: "Sally & Kenny Everett", guests: [{ firstName: "Sally", lastName: "Everett", inviteType: "EVENING", isChild: false }, { firstName: "Kenny", lastName: "Everett", inviteType: "EVENING", isChild: false }] },
  { label: "Colin & Katie Jackson", guests: [{ firstName: "Colin", lastName: "Jackson", inviteType: "EVENING", isChild: false }, { firstName: "Katie", lastName: "Jackson", inviteType: "EVENING", isChild: false }] },
  { label: "Mike Davies", guests: [{ firstName: "Mike", lastName: "Davies", inviteType: "EVENING", isChild: false }] },
  { label: "Helen & Craig Davies", guests: [{ firstName: "Helen", lastName: "Davies", inviteType: "EVENING", isChild: false }, { firstName: "Craig", lastName: "Davies", inviteType: "EVENING", isChild: false }] },
  { label: "Chris Davis & Guillermo Garcia del Valle", guests: [{ firstName: "Chris", lastName: "Davis", inviteType: "DAY", isChild: false }, { firstName: "Guillermo", lastName: "Garcia del Valle", inviteType: "DAY", isChild: false }] },
  { label: "Lucy Price", guests: [{ firstName: "Lucy", lastName: "Price", inviteType: "DAY", isChild: false }] },
  { label: "Bethany Rivers", guests: [{ firstName: "Bethany", lastName: "Rivers", inviteType: "DAY", isChild: false }] },
  { label: "Shannon Brooks", guests: [{ firstName: "Shannon", lastName: "Brooks", inviteType: "DAY", isChild: false }] },
  { label: "Peter Denman", guests: [{ firstName: "Peter", lastName: "Denman", inviteType: "DAY", isChild: false }] },
  { label: "Amanda Edwards", guests: [{ firstName: "Amanda", lastName: "Edwards", inviteType: "EVENING", isChild: false }] },
  { label: "Daniel Shaw", guests: [{ firstName: "Daniel", lastName: "Shaw", inviteType: "DAY", isChild: false }] },
  { label: "Luke Cotton & Val Zukova", guests: [{ firstName: "Luke", lastName: "Cotton", inviteType: "EVENING", isChild: false }, { firstName: "Val", lastName: "Zukova", inviteType: "EVENING", isChild: false }] },
  { label: "Lucy Hargrave", guests: [{ firstName: "Lucy", lastName: "Hargrave", inviteType: "EVENING", isChild: false }] },
  { label: "Brandy Hughes", guests: [{ firstName: "Brandy", lastName: "Hughes", inviteType: "EVENING", isChild: false }] },
  { label: "Luke Gardner", guests: [{ firstName: "Luke", lastName: "Gardner", inviteType: "EVENING", isChild: false }] },
  { label: "Richard Pinnock", guests: [{ firstName: "Richard", lastName: "Pinnock", inviteType: "EVENING", isChild: false }] },
  { label: "Geetalika Anand", guests: [{ firstName: "Geetalika", lastName: "Anand", inviteType: "DAY", isChild: false }] },
  { label: "Villian Ng", guests: [{ firstName: "Villian", lastName: "Ng", inviteType: "DAY", isChild: false }] },
  { label: "Iris Ho", guests: [{ firstName: "Iris", lastName: "Ho", inviteType: "DAY", isChild: false }] },
  { label: "Carolyn & Martin O'Niel", guests: [{ firstName: "Carolyn", lastName: "O'Niel", inviteType: "DAY", isChild: false }, { firstName: "Martin", lastName: "O'Niel", inviteType: "DAY", isChild: false }] },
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
            isChild: guest.isChild,
            inviteType: guest.inviteType,
          })),
        },
      },
    });
  }

  const created = await prisma.household.findMany({ include: { guests: true }, orderBy: { label: "asc" } });
  const totalGuests = created.reduce((sum, h) => sum + h.guests.length, 0);
  console.log(`Imported ${created.length} households, ${totalGuests} guests:\n`);
  for (const h of created) {
    console.log(`  ${h.code}  ${h.label}  (${h.guests.length})${h.accommodationEligible ? "  [main house]" : ""}`);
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
