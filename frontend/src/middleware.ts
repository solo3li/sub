import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const host = request.headers.get('host');

  if (!host) return NextResponse.next();

  // Handle local development with lvh.me
  const subdomain = host.split('.')[0];

  // If there's a subdomain and it's not 'www' or 'localhost' or the base domain
  if (subdomain && subdomain !== 'www' && subdomain !== 'localhost' && !host.startsWith('localhost')) {
    // Rewrite to the tenant-specific route
    // We assume tenant routes are under /tenants/[tenant]
    if (!url.pathname.startsWith('/tenants')) {
      return NextResponse.rewrite(new URL(`/tenants/${subdomain}${url.pathname}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
