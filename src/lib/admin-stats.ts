import { prisma } from "@/lib/prisma";

export async function getAllHouseholds() {
  return prisma.household.findMany({
    include: { guests: { orderBy: { createdAt: "asc" } } },
    orderBy: { label: "asc" },
  });
}

export async function getDashboardStats() {
  const households = await getAllHouseholds();
  const guests = households.flatMap((h) => h.guests);

  const totalInvited = guests.length;
  const attending = guests.filter((g) => g.attending === true);
  const declined = guests.filter((g) => g.attending === false);
  const dayGuests = guests.filter((g) => g.inviteType === "DAY");
  const eveningGuests = guests.filter((g) => g.inviteType === "EVENING");
  const nonResponders = households.filter((h) => h.guests.some((g) => g.attending === null));
  const responded = households.filter((h) => h.guests.every((g) => g.attending !== null));

  const mealTotals: Record<string, number> = {};
  for (const g of attending) {
    if (g.mealChoice) {
      mealTotals[g.mealChoice] = (mealTotals[g.mealChoice] ?? 0) + 1;
    }
  }

  const allergyList = guests
    .filter((g) => g.allergies && g.allergies.trim().length > 0)
    .map((g) => ({
      household: households.find((h) => h.id === g.householdId)?.label ?? "",
      name: `${g.firstName} ${g.lastName}`,
      allergies: g.allergies!,
    }));

  const accommodationHouseholds = households.filter((h) => h.accommodationEligible);

  return {
    households,
    totalHouseholds: households.length,
    totalInvited,
    respondedHouseholds: households.length - nonResponders.length,
    attendingCount: attending.length,
    declinedCount: declined.length,
    dayGuestCount: dayGuests.length,
    eveningGuestCount: eveningGuests.length,
    mealTotals,
    allergyList,
    accommodationHouseholds,
    nonResponders,
    responded,
  };
}
