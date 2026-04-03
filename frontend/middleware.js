import { NextResponse } from "next/server";

const PROTECTED_PREFIXES = ["/home", "/chat", "/profile", "/settings"];

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!isProtected) return NextResponse.next();

  const token = req.cookies.get("findme_token")?.value;
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/home/:path*", "/chat/:path*", "/profile/:path*", "/settings/:path*"],
};

