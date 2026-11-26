import { getHouseholdByCode } from "@/lib/households";
import { buildInviteDetails, resolveSiteUrl } from "@/lib/invite";

const escapeIcs = (v: string) => v.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);
  if (!household) return new Response("Invitation not found.", { status: 404 });

  const d = buildInviteDetails(household, resolveSiteUrl(new URL(req.url).origin).url);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Beth and Callum//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:wedding-${d.code}@beth-and-callum`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART:${d.calendar.start}`,
    `DTEND:${d.calendar.end}`,
    `SUMMARY:${escapeIcs(d.calendar.title)}`,
    `LOCATION:${escapeIcs(d.calendar.location)}`,
    `DESCRIPTION:${escapeIcs(`Your invitation: ${d.links.invite}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="beth-and-callum-wedding.ics"',
    },
  });
}
