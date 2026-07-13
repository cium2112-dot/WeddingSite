import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { INVITE_TYPES } from "@/lib/validation";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => null);

  if (!body?.firstName || !body?.lastName || !INVITE_TYPES.includes(body.inviteType)) {
    return NextResponse.json({ error: "First name, last name and invite type are required." }, { status: 400 });
  }

  const guest = await prisma.guest.create({
    data: {
      householdId: id,
      firstName: body.firstName.trim(),
      lastName: body.lastName.trim(),
      inviteType: body.inviteType,
      isChild: !!body.isChild,
    },
  });

  return NextResponse.json({ guest });
}
