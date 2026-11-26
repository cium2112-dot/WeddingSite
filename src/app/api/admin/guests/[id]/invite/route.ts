import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { buildInviteDetails, resolveSiteUrl } from "@/lib/invite";
import { renderInviteEmail } from "@/lib/invite-email";

// Invitations are drafted in (and sent from) the admin's own Gmail account.
const senderEmail = () => process.env.INVITE_SENDER_EMAIL || process.env.ADMIN_EMAIL || "";

function gmailCompose(to: string, subject: string) {
  const params = new URLSearchParams({ authuser: senderEmail(), view: "cm", fs: "1", to, su: subject });
  // Gmail reads "+" literally in some fields, so encode spaces as %20.
  return `https://mail.google.com/mail/?${params.toString().replace(/\+/g, "%20")}`;
}

const findHousehold = (id: string) =>
  prisma.household.findUnique({ where: { id }, include: { guests: { orderBy: { createdAt: "asc" } } } });

const validEmail = (email: string | null) => z.email().safeParse(email?.trim()).success;

type Context = { params: Promise<{ id: string }> };

/** The drafted invitation, for preview. Changes nothing. */
export async function GET(req: NextRequest, { params }: Context) {
  const { id } = await params;
  const household = await findHousehold(id);
  if (!household) return NextResponse.json({ error: "Household not found." }, { status: 404 });
  if (!validEmail(household.contactEmail)) {
    return NextResponse.json({ error: "Add a valid email address to this household first." }, { status: 400 });
  }

  const site = resolveSiteUrl(req.nextUrl.origin);
  const details = buildInviteDetails(household, site.url);
  const email = renderInviteEmail(details);
  const to = household.contactEmail!.trim();

  return NextResponse.json({
    ...email,
    to,
    from: senderEmail(),
    composeUrl: gmailCompose(to, email.subject),
    testComposeUrl: gmailCompose(senderEmail(), `[Test] ${email.subject}`),
    invitePath: `/invite/${household.code}`,
    isLocal: site.isLocal,
  });
}

/** Mark as invited. */
export async function POST(_req: NextRequest, { params }: Context) {
  const { id } = await params;
  const household = await findHousehold(id);
  if (!household) return NextResponse.json({ error: "Household not found." }, { status: 404 });
  if (!validEmail(household.contactEmail)) {
    return NextResponse.json({ error: "Add a valid email address to this household first." }, { status: 400 });
  }
  await prisma.household.update({ where: { id }, data: { invitedAt: new Date() } });
  return NextResponse.json({ success: true });
}

/** Reset back to not invited. */
export async function DELETE(_req: NextRequest, { params }: Context) {
  const { id } = await params;
  await prisma.household.update({ where: { id }, data: { invitedAt: null } });
  return NextResponse.json({ success: true });
}
