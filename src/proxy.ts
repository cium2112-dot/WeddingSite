import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/admin-session";
import { isRateLimited } from "@/lib/rate-limit";

const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/api/admin/login"]);

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin") || pathname.startsWith("/api/admin");

  if (isAdminRoute && !PUBLIC_ADMIN_PATHS.has(pathname)) {
    const token = req.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const session = await verifySessionToken(token);
    if (!session) {
      if (pathname.startsWith("/api/admin")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  const isInvite = pathname.startsWith("/invite/");
  if (isInvite || pathname.startsWith("/api/rsvp/") || pathname.startsWith("/api/accommodation/")) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    // One bucket per area, never per code, so guessing codes is limited.
    if (isRateLimited(`${ip}:${isInvite ? "invite" : pathname.split("/")[2]}`)) {
      return NextResponse.json({ error: "Too many attempts — please try again shortly." }, { status: 429 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/rsvp/:path*", "/api/accommodation/:path*", "/invite/:path*"],
};
