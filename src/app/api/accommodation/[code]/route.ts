import { NextRequest, NextResponse } from "next/server";
import { getHouseholdByCode } from "@/lib/households";
import { accommodationBooking } from "@/lib/accommodation-booking";
import { joinNames } from "@/lib/names";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);

  if (!household) {
    return NextResponse.json({ found: false, eligible: false });
  }

  const names = joinNames(household.guests.map((g) => g.firstName));

  if (!household.accommodationEligible) {
    return NextResponse.json({ found: true, eligible: false, names });
  }

  return NextResponse.json({
    found: true,
    eligible: true,
    names,
    room: household.accommodationLink,
    bookingUrl: accommodationBooking.bookingUrl,
    pin: accommodationBooking.pin,
  });
}
