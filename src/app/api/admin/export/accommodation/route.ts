import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households
    .filter((h) => h.accommodationEligible)
    .map((h) => [
      h.label,
      h.code,
      h.contactEmail ?? "",
      h.accommodationLink ?? "",
      h.accommodationPin ?? "",
      h.guests.map((g) => `${g.firstName} ${g.lastName}`).join("; "),
    ]);

  const csv = toCsv(["Household", "Code", "Contact email", "Booking link", "PIN", "Guests"], rows);

  return csvResponse("accommodation.csv", csv);
}
