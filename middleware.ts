import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * TEMPORARY: Minimal CSP while we verify the app works on Vercel.
 *
 * The previous nonce-based CSP was blocking Next.js production scripts because
 * the nonce was never threaded from middleware → layout → <Script> tags, which
 * is required for 'strict-dynamic' to work in App Router. Until that wiring is
 * in place, a permissive-but-still-protective CSP is used instead.
 *
 * See SECURITY.md for the production-ready CSP plan.
 */
export function middleware(request: NextRequest) {
  // Minimal CSP: self-only for most directives, unsafe-inline for scripts/styles
  // (required by Next.js runtime without nonce wiring). Still blocks framing,
  // object embeds, and all external origins.
  const cspHeader = [
    "default-src 'self'",
    // Next.js requires unsafe-inline for its hydration scripts in production
    // when nonce wiring is absent.
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join('; ');

  const response = NextResponse.next();
  response.headers.set('Content-Security-Policy', cspHeader);
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, sitemap.xml, robots.txt (metadata)
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
