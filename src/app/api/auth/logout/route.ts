import { NextResponse } from 'next/server';

/**
 * POST /api/auth/logout
 * Replaces logout.php — ends the user session and clears the session cookie.
 */
export async function POST() {
  const response = NextResponse?.json(
    { success: true, message: 'Logged out successfully.' },
    { status: 200 }
  );

  // Clear the session cookie
  response?.cookies?.set('shophub_session', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0, // Expire immediately
    path: '/',
  });

  return response;
}
