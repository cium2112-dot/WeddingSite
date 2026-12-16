import { NextRequest, NextResponse } from "next/server";
import { getHouseholdByCode, isPastRsvpDeadline } from "@/lib/households";
import { rsvpSubmissionSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";
import { asksForWine } from "@/lib/wine";
import { sendRsvpConfirmation, sendAdminRsvpNotification } from "@/lib/email";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);
  if (!household) {
    return NextResponse.json({ found: false }, { status: 404 });
  }
  return NextResponse.json({ found: true });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);
  if (!household) {
    return NextResponse.json({ error: "Invitation code not found." }, { status: 404 });
  }
  if (isPastRsvpDeadline()) {
    return NextResponse.json({ error: "The RSVP deadline has passed." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = rsvpSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your responses and try again." }, { status: 400 });
  }

  const { guests, songRequest, messageToCouple, contactEmail } = parsed.data;

  const validIds = new Set(household.guests.map((g) => g.id));
  const wineIds = new Set(household.guests.filter(asksForWine).map((g) => g.id));
  for (const g of guests) {
    if (!validIds.has(g.id)) {
      return NextResponse.json({ error: "Unexpected guest in submission." }, { status: 400 });
    }
  }

  await prisma.$transaction([
    ...guests.map((g) =>
      prisma.guest.update({
        where: { id: g.id },
        data: {
          attending: g.attending,
          mealChoice: g.attending ? g.mealChoice ?? null : null,
          winePreference: g.attending && wineIds.has(g.id) ? g.winePreference ?? null : null,
          allergies: g.allergies ?? "",
          accessibilityNeeds: g.accessibilityNeeds ?? "",
        },
      })
    ),
    prisma.household.update({
      where: { id: household.id },
      data: {
        songRequest: songRequest ?? "",
        messageToCouple: messageToCouple ?? "",
        contactEmail: contactEmail || household.contactEmail,
        respondedAt: household.respondedAt ?? new Date(),
        lastEditedAt: new Date(),
      },
    }),
  ]);

  const updated = await getHouseholdByCode(code);
  if (updated) {
    await Promise.all([sendRsvpConfirmation(updated), sendAdminRsvpNotification(updated)]);
  }

  return NextResponse.json({ success: true });
}
