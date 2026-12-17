// Everything a household's invitation says, worked out once and shared by the
// email, the online invitation page and the calendar file. Server-side only:
// it imports weddingConfig, which also holds private booking details.
import { weddingConfig } from "@/lib/wedding-config";
import { joinNames } from "@/lib/names";
import type { Guest, Household } from "@prisma/client";

export type HouseholdForInvite = Household & { guests: Guest[] };

export type InviteGroup = {
  type: "DAY" | "EVENING";
  title: string;
  names: string[];
  arrival: string;
  schedule: { time: string; title: string }[];
};

export type InviteDetails = ReturnType<typeof buildInviteDetails>;

// Bump ?v= whenever the GIF is re-rendered: email apps cache images by address.
export const GIF_PATH = "/images/invite/envelope-open.gif?v=2";

// 24 May 2027 is in British Summer Time (UTC+1); calendars want UTC.
const CALENDAR_START = { DAY: "20270524T110000Z", EVENING: "20270524T180000Z" };
const CALENDAR_END = "20270524T230000Z";

export function buildInviteDetails(household: HouseholdForInvite, siteUrl: string) {
  const { couple, venue, date, rsvpDeadline, timeline, travel } = weddingConfig;
  const base = siteUrl.replace(/\/$/, "");
  const coupleNames = `${couple.partnerOneShort} & ${couple.partnerTwoShort}`;

  const dayGuests = household.guests.filter((g) => g.inviteType !== "EVENING");
  const eveningGuests = household.guests.filter((g) => g.inviteType === "EVENING");
  const fullName = (g: Guest) => `${g.firstName} ${g.lastName}`.trim();
  const eveningStart = timeline.findIndex((t) => t.title.startsWith("Evening Guests"));

  const groups: InviteGroup[] = [];
  if (dayGuests.length) {
    groups.push({
      type: "DAY",
      title: "The whole day",
      names: dayGuests.map(fullName),
      arrival: "Please arrive from 12 noon, ready for the ceremony at 1pm.",
      schedule: timeline.map(({ time, title }) => ({ time, title })),
    });
  }
  if (eveningGuests.length) {
    groups.push({
      type: "EVENING",
      title: "The evening celebration",
      names: eveningGuests.map(fullName),
      arrival: "Please join us from 7pm.",
      schedule: timeline.slice(Math.max(eveningStart, 0)).map(({ time, title }) => ({
        time,
        title: title === "Evening Guests Arrive" ? "Your arrival" : title,
      })),
    });
  }

  const eveningOnly = dayGuests.length === 0 && eveningGuests.length > 0;
  const calendarType = eveningOnly ? "EVENING" : "DAY";
  const location = venue.fullAddress;
  const calendarTitle = `${coupleNames}'s Wedding`;

  return {
    code: household.code,
    coupleNames,
    greetingNames: joinNames(household.guests.map((g) => g.firstName)),
    groups,
    eveningOnly,
    subject: eveningOnly
      ? `${coupleNames} invite you to their wedding evening · ${date.display}`
      : `You're invited to the wedding of ${coupleNames} · ${date.display}`,
    inviteLine: eveningOnly
      ? "We would love you to join us for an evening of food, drinks and dancing to celebrate our wedding."
      : "We would be so happy to have you with us as we say “I do” and begin married life together.",
    dateLine: `Monday ${date.display}`,
    venueName: venue.name,
    venueAddress: `${venue.addressLine1}, ${venue.addressLine2}, ${venue.postcode}`,
    what3words: `///${venue.what3words}`,
    rsvpDeadline: rsvpDeadline.display,
    dressCode: "Formal attire",
    // Only main-house households: they have two things to do by the deadline.
    roomCallout: household.accommodationEligible
      ? `A room is set aside for you, so please RSVP and book your room by ${rsvpDeadline.display}.`
      : null,
    roomNote: household.accommodationEligible
      ? `You're one of a select few guests we've reserved ${
          household.accommodationLink ? `the ${household.accommodationLink} room` : "a room"
        } for in the main house at ${venue.name}, and we'd really love you to stay with us. Please book your room by ${
          rsvpDeadline.display
        }; the booking link and PIN are on your accommodation page. If you're not able to stay, please let us know as soon as you can, so we can offer your room to someone else.`
      : null,
    goodToKnow: [
      "This invitation is for the guests named above.",
      `${venue.name} is a nut-free venue, so please don't bring any food containing nuts.`,
      travel.parkingNote,
      travel.overnightNote,
      "Please pre-book your taxi home — they get very busy around midnight.",
    ],
    links: {
      invite: `${base}/invite/${household.code}`,
      rsvp: `${base}/rsvp/${household.code}`,
      website: base,
      travel: `${base}/travel`,
      stay: `${base}/accommodation?code=${household.code}`,
      faqs: `${base}/faqs`,
      directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location)}`,
      googleCalendar: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        calendarTitle
      )}&dates=${CALENDAR_START[calendarType]}/${CALENDAR_END}&location=${encodeURIComponent(location)}`,
      calendarFile: `${base}/invite/${household.code}/calendar.ics`,
      gif: `${base}${GIF_PATH}`,
    },
    calendar: { title: calendarTitle, location, start: CALENDAR_START[calendarType], end: CALENDAR_END },
  };
}

/**
 * The public address to put in invitations. Prefers the configured site URL,
 * falling back to wherever the admin is being used from. `isLocal` means the
 * links and animation would only work on this computer.
 */
export function resolveSiteUrl(requestOrigin: string) {
  const isLocalUrl = (u: string) => /\/\/(localhost|127\.0\.0\.1|\[::1\]|192\.168\.|10\.)/.test(u);
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const url = configured && !isLocalUrl(configured) ? configured : requestOrigin;
  return { url, isLocal: isLocalUrl(url) };
}
