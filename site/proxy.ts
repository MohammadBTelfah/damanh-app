import { NextResponse, type NextRequest } from "next/server";

/** Arabic lives at "/", English at "/en". Every page gets a CSP with its own nonce. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/ar") return NextResponse.redirect(new URL("/", request.url), 308);

  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    `style-src 'self' ${dev ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", csp);
  const init = { request: { headers } };
  const response =
    pathname === "/" ? NextResponse.rewrite(new URL("/ar", request.url), init) : NextResponse.next(init);
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = { matcher: ["/((?!_next/|.*\\.[a-z0-9]+$).*)"] };
