import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/auth/login
 * Replaces login.php — validates credentials and returns session info.
 *
 * In a real app, credentials would be checked against a database (e.g. Supabase `account` table).
 * Here we use the same mock accounts that were previously hardcoded client-side.
 */

// Mock account table — mirrors the `account` table (login, password)
const ACCOUNTS = [
  { id: 1, email: 'admin@shophub.com', password: 'shophub2026', name: 'Admin User' },
  { id: 2, email: 'student@umbb.dz', password: 'student123', name: 'UMBB Student' },
  { id: 3, email: 'user@shophub.com', password: 'password123', name: 'Shop User' },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required.' },
        { status: 400 }
      );
    }

    // Check credentials against account table
    const account = ACCOUNTS.find(
      (acc) => acc.email === email.trim().toLowerCase() && acc.password === password
    );

    if (!account) {
      return NextResponse.json(
        { success: false, message: 'Incorrect email or password. Please try again.' },
        { status: 401 }
      );
    }

    // Build session payload (customer info)
    const sessionUser = {
      id: account.id,
      email: account.email,
      name: account.name,
      loggedIn: true,
    };

    // Set a session cookie (httpOnly for security)
    const response = NextResponse.json(
      { success: true, user: sessionUser },
      { status: 200 }
    );

    response.cookies.set('shophub_session', JSON.stringify(sessionUser), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Internal server error.' },
      { status: 500 }
    );
  }
}
