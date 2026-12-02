import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, ROUTES } from "@/config/routes";
import { ROLES, type Role } from "@/types/role";

/** Keeps each role inside its own area. Real authorization still happens on the API. */
export function middleware(req: NextRequest) {
  const token = req.cookies.get(COOKIE.token)?.value;
  const role = req.cookies.get(COOKIE.role)?.value as Role | undefined;
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/login")) {
    return token && role && ROLES.includes(role)
      ? NextResponse.redirect(new URL(ROUTES.home(role), req.url))
      : NextResponse.next();
  }
  if (!token || !role || !ROLES.includes(role)) return NextResponse.redirect(new URL(ROUTES.login, req.url));
  if (!pathname.startsWith(`/${role}`)) return NextResponse.redirect(new URL(ROUTES.home(role), req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/trainer/:path*", "/member/:path*", "/login"] };
