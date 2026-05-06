import { NextRequest, NextResponse } from 'next/server';

const CANONICAL_HOST = 'vohnetwork.com';

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') ?? '';
  const proto = request.headers.get('x-forwarded-proto') ?? 'https';

  const isWww = host.startsWith('www.');
  const isHttp = proto === 'http';

  if (isWww || isHttp) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.host = CANONICAL_HOST;
    return NextResponse.redirect(url, { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?|ttf|eot)$).*)',
  ],
};
