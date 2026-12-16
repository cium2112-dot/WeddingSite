import { Resend } from "resend";
import { weddingConfig } from "@/lib/wedding-config";
import { mealLabel } from "@/lib/meals";
import { wineLabel } from "@/lib/wine";
import type { Household, Guest } from "@prisma/client";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

function guestLine(guest: Guest) {
  const status = guest.attending === null ? "No response" : guest.attending ? "Attending" : "Not attending";
  const meal = guest.mealChoice ? ` · ${mealLabel(guest.mealChoice)}` : "";
  const wine = guest.winePreference ? ` · ${wineLabel(guest.winePreference).toLowerCase()} wine` : "";
  return `${guest.firstName} ${guest.lastName} — ${status}${meal}${wine}`;
}

async function send(to: string, subject: string, text: string) {
  if (!resend) {
    console.log(`[email:skip - no RESEND_API_KEY] to=${to} subject="${subject}"\n${text}`);
    return;
  }
  await resend.emails.send({
    from: process.env.NOTIFY_FROM_EMAIL ?? "Beth & Callum <wedding@example.com>",
    to,
    subject,
    text,
  });
}

export async function sendRsvpConfirmation(household: Household & { guests: Guest[] }) {
  if (!household.contactEmail) return;
  const lines = household.guests.map(guestLine).join("\n");
  const text = `Thank you for your RSVP, ${household.label}!\n\n${lines}\n\nYou can review or update your RSVP anytime before ${weddingConfig.rsvpDeadline.display} at:\n${siteUrl()}/rsvp/${household.code}\n\nWith love,\n${weddingConfig.couple.partnerOneShort} & ${weddingConfig.couple.partnerTwoShort}`;
  await send(household.contactEmail, "Your RSVP is confirmed", text);
}

export async function sendAdminRsvpNotification(household: Household & { guests: Guest[] }) {
  const to = process.env.NOTIFY_COUPLE_EMAIL;
  if (!to) return;
  const lines = household.guests.map(guestLine).join("\n");
  const extras = [
    household.songRequest ? `Song request: ${household.songRequest}` : null,
    household.messageToCouple ? `Message: ${household.messageToCouple}` : null,
  ]
    .filter(Boolean)
    .join("\n");
  const text = `${household.label} just submitted their RSVP.\n\n${lines}\n${extras ? `\n${extras}\n` : ""}`;
  await send(to, `RSVP update: ${household.label}`, text);
}
