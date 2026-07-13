import { prisma } from "@/lib/prisma";
import { normalizeCode } from "@/lib/codes";
import { weddingConfig } from "@/lib/wedding-config";

export function getHouseholdByCode(rawCode: string) {
  const code = normalizeCode(rawCode);
  return prisma.household.findUnique({
    where: { code },
    include: { guests: { orderBy: { createdAt: "asc" } } },
  });
}

export function isPastRsvpDeadline(): boolean {
  return Date.now() > new Date(weddingConfig.rsvpDeadline.iso).getTime();
}
