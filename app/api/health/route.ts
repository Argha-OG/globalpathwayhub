import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await query('SELECT 1');
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Health check DB error:', err);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Service temporarily unavailable',
      },
      { status: 503 }
    );
  }
}
