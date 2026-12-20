import { NextResponse, type NextRequest } from "next/server";

// Language URLs: English lives at the root ("/", "/about", "/projects/x") and French under "/fr".
// - "/fr/..." is rewritten to the same page and rendered in French (x-lang header + lang cookie).
// - "/en/..." is an alias that redirects to the root URL (one canonical English URL per page).
// - every page request gets an x-path header so metadata (canonical, hreflang) knows the current path.
const YEAR = 60 * 60 * 24 * 365;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const m = pathname.match(/^\/(en|fr)(\/.*)?$/);
  const headers = new Headers(req.headers);

  if (m) {
    const lang = m[1];
    const rest = m[2] && m[2] !== "/" ? m[2].replace(/\/$/, "") : "/";
    const url = req.nextUrl.clone();
    url.pathname = rest;

    if (lang === "en") {
      const res = NextResponse.redirect(url, 308);
      res.cookies.set("lang", "en", { path: "/", maxAge: YEAR, sameSite: "lax" });
      return res;
    }

    headers.set("x-lang", "fr");
    headers.set("x-path", rest);
    const res = NextResponse.rewrite(url, { request: { headers } });
    res.cookies.set("lang", "fr", { path: "/", maxAge: YEAR, sameSite: "lax" });
    return res;
  }

  headers.set("x-path", pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Pages only: skip API routes, Next internals and any path with a file extension (images, pdf, llms.txt, sitemap.xml...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
