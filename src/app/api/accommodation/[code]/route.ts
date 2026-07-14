import { NextRequest, NextResponse } from "next/server";
import { getHouseholdByCode } from "@/lib/households";
import { weddingConfig } from "@/lib/wedding-config";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);

  if (!household || !household.accommodationEligible) {
    return NextResponse.json({ eligible: false });
  }

  return NextResponse.json({
    eligible: true,
    room: household.accommodationLink,
    bookingUrl: weddingConfig.accommodation.bookingUrl,
    pin: weddingConfig.accommodation.pin,
  });
}
