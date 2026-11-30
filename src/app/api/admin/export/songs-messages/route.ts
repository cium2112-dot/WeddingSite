import { getAllHouseholds } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";

export async function GET() {
  const households = await getAllHouseholds();

  const rows = households
    .filter((h) => h.songRequest?.trim() || h.messageToCouple?.trim())
    .map((h) => [h.label, h.songRequest ?? "", h.messageToCouple ?? ""]);

  const csv = toCsv(["Household", "Song request", "Message to couple"], rows);

  return csvResponse("songs-and-messages.csv", csv);
}
