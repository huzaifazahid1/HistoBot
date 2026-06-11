import { NextResponse } from 'next/server';

export function middleware(request) {
  // Get the user's session from the request
  const session = request.cookies.get('session');

  // If the user is not logged in and trying to access the chat page,
  // redirect them to the login page
  if (!session && request.nextUrl.pathname.startsWith('/chat')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // If the user is logged in and trying to access the login page,
  // redirect them to the chat page
  if (session && request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/chat', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/chat/:path*'],
}; 