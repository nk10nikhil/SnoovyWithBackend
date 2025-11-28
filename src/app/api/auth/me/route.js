import { NextResponse } from 'next/server';
import { verifyToken, verifyRefreshToken, generateToken } from '@/lib/auth';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  await dbConnect();
  const cookieStore = cookies();
  let accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  let decoded = verifyToken(accessToken);
  let newAccessToken = null;

  if (!decoded && refreshToken) {
    // Access token expired, try refresh token
    const decodedRefresh = verifyRefreshToken(refreshToken);
    if (decodedRefresh) {
      decoded = decodedRefresh;
      newAccessToken = generateToken(decoded.id);
    }
  }

  if (!decoded) {
    return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
  }

  const user = await User.findById(decoded.id).select('-password');

  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

  const response = NextResponse.json(user);

  if (newAccessToken) {
    response.cookies.set('accessToken', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60, // 15 minutes
      path: '/',
    });
  }

  return response;
}
