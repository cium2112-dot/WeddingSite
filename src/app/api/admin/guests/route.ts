import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateHouseholdCode, generateAccommodationPin } from "@/lib/codes";
import { INVITE_TYPES } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.label !== "string" || !body.label.trim()) {
    return NextResponse.json({ error: "Household label is required." }, { status: 400 });
  }

  const guestsInput = Array.isArray(body.guests) ? body.guests : [];
  if (guestsInput.length === 0) {
    return NextResponse.json({ error: "Add at least one guest." }, { status: 400 });
  }

  for (const g of guestsInput) {
    if (!g.firstName || !g.lastName || !INVITE_TYPES.includes(g.inviteType)) {
      return NextResponse.json({ error: "Each guest needs a first name, last name and invite type." }, { status: 400 });
    }
  }

  const accommodationEligible = !!body.accommodationEligible;

  const household = await prisma.household.create({
    data: {
      code: generateHouseholdCode(),
      label: body.label.trim(),
      contactEmail: body.contactEmail || null,
      accommodationEligible,
      accommodationLink: accommodationEligible ? body.accommodationLink || null : null,
      accommodationPin: accommodationEligible ? body.accommodationPin || generateAccommodationPin() : null,
      guests: {
        create: guestsInput.map((g: { firstName: string; lastName: string; inviteType: string; isChild?: boolean }) => ({
          firstName: g.firstName.trim(),
          lastName: g.lastName.trim(),
          inviteType: g.inviteType,
          isChild: !!g.isChild,
        })),
      },
    },
    include: { guests: true },
  });

  return NextResponse.json({ household });
}
