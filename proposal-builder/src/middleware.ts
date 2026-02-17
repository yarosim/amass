import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_PATHS = [
  '/',
  '/pricing',
  '/privacy',
  '/terms',
  '/login',
  '/register',
  '/demo',
  '/offline',
];

const PUBLIC_PREFIXES = [
  '/api/auth/',
  '/api/demo/',
  '/api/stripe/webhook',
  '/_next/',
  '/favicon',
  '/icons/',
  '/manifest.json',
  '/robots.txt',
  '/sitemap.xml',
  '/sw.js',
  '/workbox-',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();
  if (PUBLIC_PREFIXES.some(p => pathname.startsWith(p))) return NextResponse.next();

  // Check session cookie for app routes
  const session = request.cookies.get('__session')?.value;

  if (!session && pathname.startsWith('/app')) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!session && pathname === '/subscribe') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons|manifest.json|robots.txt|sitemap.xml|sw.js|workbox-).*)',
  ],
};
