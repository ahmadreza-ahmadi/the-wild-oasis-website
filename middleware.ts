import { MiddlewareConfig } from 'next/server';
import { auth } from './app/_lib/next-auth';

// export function middleware(request: NextRequest) {
//   return NextResponse.redirect(new URL('/about', request.url));
// }

export const middleware = auth;

export const config = {
  matcher: ['/account'],
} satisfies MiddlewareConfig;
