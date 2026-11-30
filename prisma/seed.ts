import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { generateHouseholdCode, generateAccommodationPin } from "../src/lib/codes";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.guest.deleteMany();
  await prisma.household.deleteMany();

  await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: "The Ranger Family",
      contactEmail: "ranger.family@example.com",
      guests: {
        create: [
          { firstName: "Amara", lastName: "Ranger", inviteType: "DAY" },
          { firstName: "Tobias", lastName: "Ranger", inviteType: "DAY" },
          { firstName: "Isla", lastName: "Ranger", inviteType: "DAY", isChild: true },
        ],
      },
    },
  });

  await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: "Mr & Mrs Okafor",
      contactEmail: "okafor@example.com",
      accommodationEligible: true,
      accommodationLink: "https://example.com/onsite-booking",
      accommodationPin: generateAccommodationPin(),
      respondedAt: new Date(),
      lastEditedAt: new Date(),
      songRequest: "Anything by Fleetwood Mac",
      messageToCouple: "So thrilled for you both — see you on the dance floor!",
      guests: {
        create: [
          { firstName: "Chidi", lastName: "Okafor", inviteType: "DAY", attending: true, mealChoice: "MEAT" },
          { firstName: "Ngozi", lastName: "Okafor", inviteType: "DAY", attending: true, mealChoice: "VEGETARIAN" },
        ],
      },
    },
  });

  await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: "The Bennett-Clarke Household",
      contactEmail: "bennettclarke@example.com",
      respondedAt: new Date(),
      lastEditedAt: new Date(),
      guests: {
        create: [
          { firstName: "Freya", lastName: "Bennett-Clarke", inviteType: "EVENING", attending: true },
          { firstName: "Owen", lastName: "Bennett-Clarke", inviteType: "EVENING", attending: true },
        ],
      },
    },
  });

  await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: "Priya & Sam",
      contactEmail: "priya.sam@example.com",
      respondedAt: new Date(),
      lastEditedAt: new Date(),
      guests: {
        create: [
          { firstName: "Priya", lastName: "Anand", inviteType: "DAY", attending: true, mealChoice: "VEGETARIAN" },
          { firstName: "Sam", lastName: "Anand", inviteType: "DAY", attending: false },
        ],
      },
    },
  });

  await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: "The Whitfield Family",
      contactEmail: "whitfield@example.com",
      guests: {
        create: [
          { firstName: "Rosalind", lastName: "Whitfield", inviteType: "DAY", attending: true, mealChoice: "MEAT" },
          { firstName: "Jasper", lastName: "Whitfield", inviteType: "EVENING" },
        ],
      },
    },
  });

  const households = await prisma.household.findMany({ include: { guests: true } });
  console.log(`Seeded ${households.length} households:`);
  for (const h of households) {
    console.log(`  ${h.label} — code ${h.code} (${h.guests.length} guests)`);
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
