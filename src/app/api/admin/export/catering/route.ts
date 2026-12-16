import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";
import { mealLabel } from "@/lib/meals";
import { wineLabel } from "@/lib/wine";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households.flatMap((h) =>
    h.guests
      .filter((g) => g.attending === true)
      .map((g) => [h.label, `${g.firstName} ${g.lastName}`, g.inviteType, g.isChild ? "Child" : "Adult", mealLabel(g.mealChoice), wineLabel(g.winePreference), g.allergies ?? ""])
  );

  const csv = toCsv(["Household", "Guest", "Invite type", "Adult/Child", "Meal choice", "Wine", "Allergies"], rows);

  return csvResponse("catering.csv", csv);
}
