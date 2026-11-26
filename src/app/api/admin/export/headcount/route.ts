import { getDashboardStats } from "@/lib/admin-stats";
import { toCsv, csvResponse } from "@/lib/csv";

export async function GET() {
  const { headcount } = await getDashboardStats();

  const groups = [
    ["Day", headcount.day],
    ["Evening", headcount.evening],
    ["Everyone", headcount.all],
  ] as const;

  const rows = groups.flatMap(([invite, split]) =>
    (
      [
        ["Adults", split.adults],
        ["Children", split.children],
        ["Total", split.total],
      ] as const
    ).map(([age, t]) => [invite, age, t.invited, t.attending, t.declined, t.awaiting])
  );

  const csv = toCsv(["Invite type", "Age group", "Invited", "Attending", "Declined", "Awaiting"], rows);

  return csvResponse("headcount.csv", csv);
}
