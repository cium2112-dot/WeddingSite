import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households.flatMap((h) =>
    h.guests
      .filter((g) => g.allergies && g.allergies.trim().length > 0)
      .map((g) => [h.label, `${g.firstName} ${g.lastName}`, g.isChild ? "Child" : "Adult", g.allergies ?? "", g.accessibilityNeeds ?? ""])
  );

  const csv = toCsv(["Household", "Guest", "Adult/Child", "Allergies", "Accessibility needs"], rows);

  return csvResponse("allergies.csv", csv);
}
