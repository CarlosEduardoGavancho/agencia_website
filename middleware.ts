import { NextRequest, NextResponse } from 'next/server';

const LOCALES = ['en', 'es', 'pt'];
const DEFAULT = 'en';

function detectLocale(req: NextRequest): string {
  const cookie = req.cookies.get('NEXT_LOCALE')?.value;
  if (cookie && LOCALES.includes(cookie)) return cookie;
  const accept = req.headers.get('Accept-Language') ?? '';
  for (const part of accept.split(',')) {
    const code = part.trim().split(/[-;]/)[0].toLowerCase();
    if (LOCALES.includes(code)) return code;
  }
  return DEFAULT;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    /\.(.+)$/.test(pathname)          // static files
  ) return NextResponse.next();

  const hasLocale = LOCALES.some(l => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  const locale = detectLocale(req);
  return NextResponse.redirect(new URL(`/${locale}${pathname}`, req.url));
}

export const config = {
  matcher: ['/((?!_next|api|admin|favicon\\.ico).*)'],
};
