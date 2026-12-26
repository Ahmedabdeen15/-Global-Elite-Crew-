import { NextRequest, NextResponse } from "next/server";

const DEFAULT_LOCALE = "en";

/**
 * Root language negotiation (`proxy` replaces the deprecated `middleware`
 * convention as of Next.js 16). Legacy paths are redirected in next.config.ts;
 * unknown paths pass through so Next.js can return the global 404 directly.
 *
 * "/"                  -> "/en" (or "/ar" when Accept-Language prefers Arabic)
 */
export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  if (pathname !== "/") return NextResponse.next();

  const acceptLanguage =
    request.headers.get("accept-language")?.toLowerCase() ?? "";
  const wantsArabic = acceptLanguage
    .split(",")
    .some((tag) => tag.trim().startsWith("ar"));

  const locale = wantsArabic ? "ar" : DEFAULT_LOCALE;
  // Never cache a language guess client- or CDN-side.
  return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
}

export const config = {
  // Skip static assets, metadata routes and Next internals.
  matcher: [
    "/((?!api|_next/static|_next/image|images|robots.txt|sitemap.xml|llms.txt|favicon.ico).*)",
  ],
};