import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Wipes every RSVP response back to a clean slate for testing — clears
// attending/meal/wine/allergies/accessibility per guest and song
// request/message/responded timestamps per household. Households, guests,
// codes, email addresses, invite status and accommodation allocation are
// untouched.
export async function POST() {
  await prisma.$transaction([
    prisma.guest.updateMany({
      data: {
        attending: null,
        mealChoice: null,
        winePreference: null,
        allergies: null,
        accessibilityNeeds: null,
      },
    }),
    prisma.household.updateMany({
      data: {
        songRequest: null,
        messageToCouple: null,
        respondedAt: null,
        lastEditedAt: null,
      },
    }),
  ]);

  return NextResponse.json({ success: true });
}
