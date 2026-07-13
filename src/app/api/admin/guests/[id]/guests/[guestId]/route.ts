import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { INVITE_TYPES } from "@/lib/validation";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string; guestId: string }> }) {
  const { guestId } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const data: Record<string, unknown> = {};
  if (typeof body.firstName === "string") data.firstName = body.firstName.trim();
  if (typeof body.lastName === "string") data.lastName = body.lastName.trim();
  if (typeof body.inviteType === "string" && INVITE_TYPES.includes(body.inviteType)) data.inviteType = body.inviteType;
  if (typeof body.isChild === "boolean") data.isChild = body.isChild;

  const guest = await prisma.guest.update({ where: { id: guestId }, data });
  return NextResponse.json({ guest });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string; guestId: string }> }) {
  const { guestId } = await params;
  await prisma.guest.delete({ where: { id: guestId } });
  return NextResponse.json({ success: true });
}
