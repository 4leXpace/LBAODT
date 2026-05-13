import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const ua = request.headers.get('user-agent') || '';
  const blocked = /curl|wget|python-requests|scrapy|spider/i.test(ua);
  const allowed = /Googlebot|Bingbot/i.test(ua);
  if (blocked && !allowed) {
    return new NextResponse('Access denied', { status: 403 });
  }
  return NextResponse.next();
}
