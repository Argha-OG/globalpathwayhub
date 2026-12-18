import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { checkRateLimit, cleanText, getClientIp, rateLimitedResponse } from '@/lib/security';

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized access' }, { status: 401 });
    }

    const [totalRes, sourceRes, pathRes, countryRes] = await Promise.all([
      query(`
        SELECT 
          COUNT(*) as total_hits,
          COUNT(DISTINCT ip_hash) as unique_visitors,
          COUNT(CASE WHEN visited_at >= NOW() - INTERVAL '24 HOURS' THEN 1 END) as last_24h_visitors
        FROM visitors
      `),
      query(`
        SELECT 
          COALESCE(utm_source, 'direct') as source,
          COUNT(*) as count
        FROM visitors
        GROUP BY COALESCE(utm_source, 'direct')
        ORDER BY count DESC
        LIMIT 6
      `),
      query(`
        SELECT path, COUNT(*) as count 
        FROM visitors 
        GROUP BY path 
        ORDER BY count DESC 
        LIMIT 6
      `),
      query(`
        SELECT COALESCE(country, 'Bangladesh') as country, COUNT(*) as count 
        FROM visitors 
        GROUP BY COALESCE(country, 'Bangladesh') 
        ORDER BY count DESC 
        LIMIT 6
      `),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalHits: Number(totalRes.rows[0].total_hits || 0),
        uniqueVisitors: Number(totalRes.rows[0].unique_visitors || 0),
        last24hVisitors: Number(totalRes.rows[0].last_24h_visitors || 0),
        bySource: sourceRes.rows,
        byPath: pathRes.rows,
        byCountry: countryRes.rows,
      },
    });
  } catch (error) {
    console.error('Error fetching visitor stats:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch visitor analytics' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`vis:${ip}`, 30, 60_000);
    if (!limit.allowed) {
      return rateLimitedResponse(limit.retryAfterSec);
    }

    const body = await request.json();
    const path = cleanText(body?.path || '/', 200);
    const referrer = cleanText(body?.referrer, 300) || null;
    const utmSource = cleanText(body?.utmSource, 80) || 'direct';
    const utmMedium = cleanText(body?.utmMedium, 80) || null;
    const utmCampaign = cleanText(body?.utmCampaign, 120) || null;

    const userAgent = cleanText(request.headers.get('user-agent') || 'Unknown', 200);
    const ipHash = crypto.createHash('sha256').update(ip + userAgent).digest('hex').slice(0, 16);
    const device = /mobile/i.test(userAgent) ? 'Mobile' : 'Desktop';

    const id = 'vis_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    await query(
      `INSERT INTO visitors (id, ip_hash, path, referrer, country, city, device, utm_source, utm_medium, utm_campaign)
       VALUES ($1, $2, $3, $4, 'Bangladesh', 'Dhaka', $5, $6, $7, $8)`,
      [id, ipHash, path, referrer, device, utmSource, utmMedium, utmCampaign]
    );

    return NextResponse.json({ success: true });
  } catch {
    // Visitor logging should never crash the frontend
    return NextResponse.json({ success: false }, { status: 200 });
  }
}
