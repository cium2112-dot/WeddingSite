import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";
import { mealLabel } from "@/lib/meals";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households.flatMap((h) =>
    h.guests.map((g) => [
      h.label,
      h.code,
      g.firstName,
      g.lastName,
      g.inviteType,
      g.isChild ? "Yes" : "No",
      g.attending === null ? "No response" : g.attending ? "Attending" : "Not attending",
      mealLabel(g.mealChoice),
      g.allergies ?? "",
      g.accessibilityNeeds ?? "",
      h.contactEmail ?? "",
      h.songRequest ?? "",
      h.messageToCouple ?? "",
      h.accommodationEligible ? "Yes" : "No",
      h.respondedAt ? h.respondedAt.toISOString() : "",
      h.invitedAt ? h.invitedAt.toISOString() : "",
    ])
  );

  const csv = toCsv(
    [
      "Household",
      "Code",
      "First name",
      "Last name",
      "Invite type",
      "Child",
      "Attending",
      "Meal choice",
      "Allergies",
      "Accessibility needs",
      "Contact email",
      "Song request",
      "Message to couple",
      "Accommodation eligible",
      "Responded at",
      "Invited at",
    ],
    rows
  );

  return csvResponse("rsvp-full.csv", csv);
}
