import { NextResponse } from 'next/server';
import { jwtVerify, SignJWT } from 'jose';

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/account') || pathname.startsWith('/admin')) {
    const accessToken = req.cookies.get('accessToken')?.value;
    const refreshToken = req.cookies.get('refreshToken')?.value;

    const accessSecret = new TextEncoder().encode(process.env.JWT_SECRET || 'default_secret');
    const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET || 'default_refresh_secret');

    try {
       if (accessToken) {
          await jwtVerify(accessToken, accessSecret);
          return NextResponse.next();
       }
    } catch (e) {
       // Access token invalid/expired, continue to check refresh token
    }

    if (refreshToken) {
       try {
          const { payload } = await jwtVerify(refreshToken, refreshSecret);
          // Refresh token is valid. Issue new access token.
          const newAccessToken = await new SignJWT({ id: payload.id })
             .setProtectedHeader({ alg: 'HS256' })
             .setIssuedAt()
             .setExpirationTime('15m')
             .sign(accessSecret);
          
          const response = NextResponse.next();
          response.cookies.set('accessToken', newAccessToken, { 
             httpOnly: true, 
             secure: process.env.NODE_ENV === 'production',
             sameSite: 'strict',
             path: '/'
          });
          return response;
       } catch (e) {
          // Refresh token invalid
       }
    }

    // Both invalid or missing
    return NextResponse.redirect(new URL('/signin', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/account/:path*', '/admin/:path*'],
};
