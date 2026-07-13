import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateAccommodationPin } from "@/lib/codes";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.label === "string") data.label = body.label.trim();
  if (typeof body.contactEmail === "string") data.contactEmail = body.contactEmail || null;
  if (typeof body.accommodationEligible === "boolean") {
    data.accommodationEligible = body.accommodationEligible;
    if (body.accommodationEligible) {
      data.accommodationPin = body.accommodationPin || generateAccommodationPin();
      data.accommodationLink = body.accommodationLink || null;
    } else {
      data.accommodationPin = null;
      data.accommodationLink = null;
    }
  } else {
    if (typeof body.accommodationLink === "string") data.accommodationLink = body.accommodationLink || null;
    if (typeof body.accommodationPin === "string") data.accommodationPin = body.accommodationPin || null;
  }

  const household = await prisma.household.update({
    where: { id },
    data,
    include: { guests: true },
  });

  return NextResponse.json({ household });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.household.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
