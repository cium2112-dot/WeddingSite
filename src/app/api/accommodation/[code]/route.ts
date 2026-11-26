import { NextRequest, NextResponse } from "next/server";
import { getHouseholdByCode } from "@/lib/households";
import { accommodationBooking } from "@/lib/accommodation-booking";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);

  if (!household) {
    return NextResponse.json({ found: false, eligible: false });
  }

  if (!household.accommodationEligible) {
    return NextResponse.json({ found: true, eligible: false });
  }

  return NextResponse.json({
    found: true,
    eligible: true,
    room: household.accommodationLink,
    bookingUrl: accommodationBooking.bookingUrl,
    pin: accommodationBooking.pin,
  });
}
