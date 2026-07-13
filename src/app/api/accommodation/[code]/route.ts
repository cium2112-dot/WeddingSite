import { NextRequest, NextResponse } from "next/server";
import { getHouseholdByCode } from "@/lib/households";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const household = await getHouseholdByCode(code);

  if (!household || !household.accommodationEligible) {
    return NextResponse.json({ eligible: false });
  }

  return NextResponse.json({
    eligible: true,
    link: household.accommodationLink,
    pin: household.accommodationPin,
  });
}
