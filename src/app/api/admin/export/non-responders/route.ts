import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households
    .filter((h) => h.guests.some((g) => g.attending === null))
    .map((h) => [
      h.label,
      h.code,
      h.contactEmail ?? "",
      h.guests.filter((g) => !g.isChild).length,
      h.guests.filter((g) => g.isChild).length,
      h.guests.map((g) => `${g.firstName} ${g.lastName}${g.isChild ? " (child)" : ""}`).join("; "),
    ]);

  const csv = toCsv(["Household", "Code", "Contact email", "Adults", "Children", "Guests"], rows);

  return csvResponse("non-responders.csv", csv);
}
