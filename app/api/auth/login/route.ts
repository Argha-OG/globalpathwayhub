import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { verifyPassword, generateSessionToken } from '@/lib/auth';
import { checkRateLimit, cleanText, getClientIp, isValidEmail, rateLimitedResponse } from '@/lib/security';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) {
      return rateLimitedResponse(limit.retryAfterSec);
    }

    const body = await request.json();
    const cleanEmail = cleanText(body?.email, 254).toLowerCase();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!cleanEmail || !password || !isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: 'Valid email and password are required' },
        { status: 400 }
      );
    }

    const res = await query(
      'SELECT id, name, email, password_hash, role, phone, branch, commission_rate, status FROM users WHERE LOWER(email) = $1',
      [cleanEmail]
    );

    if (res.rows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const user = res.rows[0];

    if (user.status !== 'active') {
      return NextResponse.json(
        { success: false, message: 'Account is inactive. Please contact administration.' },
        { status: 403 }
      );
    }

    const isValid = verifyPassword(password, user.password_hash);
    if (!isValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      branch: user.branch,
      commissionRate: Number(user.commission_rate || 0),
    };

    const token = generateSessionToken(userData);

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful',
      token,
      user: userData,
    });

    response.cookies.set('gph_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
