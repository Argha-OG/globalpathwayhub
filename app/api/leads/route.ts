import { NextResponse } from 'next/server';
import { query, formatLead } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import {
  checkRateLimit,
  cleanText,
  getClientIp,
  isValidEmail,
  rateLimitedResponse,
} from '@/lib/security';

const PUBLIC_LEAD_SOURCES = new Set([
  'website_inquiry',
  'teacher_partner',
  'whatsapp_callback',
  'district_page',
]);

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized access' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const status = searchParams.get('status');
    const source = searchParams.get('source');
    const priority = searchParams.get('priority');

    let sql = `
      SELECT l.*, u.name as agent_name 
      FROM leads l 
      LEFT JOIN users u ON l.assigned_agent_id = u.id 
      WHERE 1=1
    `;
    const params: any[] = [];

    // Non-admin agents only see their assigned leads
    if (user.role !== 'admin') {
      params.push(user.id);
      sql += ` AND l.assigned_agent_id = $${params.length}`;
    }

    if (search) {
      params.push(`%${search.toLowerCase().slice(0, 120)}%`);
      sql += ` AND (LOWER(l.full_name) LIKE $${params.length} OR LOWER(l.phone) LIKE $${params.length} OR LOWER(l.email) LIKE $${params.length})`;
    }

    if (status && status !== 'all') {
      params.push(status);
      sql += ` AND l.status = $${params.length}`;
    }

    if (source && source !== 'all') {
      params.push(source);
      sql += ` AND l.lead_source = $${params.length}`;
    }

    if (priority && priority !== 'all') {
      params.push(priority);
      sql += ` AND l.priority = $${params.length}`;
    }

    sql += ` ORDER BY l.created_at DESC`;

    const res = await query(sql, params);
    const leads = res.rows.map(formatLead);

    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request);
    const ip = getClientIp(request);

    // Rate-limit public form submissions
    if (!user) {
      const limit = checkRateLimit(`lead:${ip}`, 10, 10 * 60 * 1000);
      if (!limit.allowed) {
        return rateLimitedResponse(limit.retryAfterSec);
      }
    }

    const body = await request.json();
    const fullName = cleanText(body?.fullName, 120);
    const rawEmail = cleanText(body?.email, 254).toLowerCase();
    const email = rawEmail && isValidEmail(rawEmail) ? rawEmail : null;
    const phone = cleanText(body?.phone, 40);
    const city = cleanText(body?.city, 80) || null;
    const preferredCountry = cleanText(body?.preferredCountry, 80) || null;
    const preferredDegree = cleanText(body?.preferredDegree, 120) || null;
    const notes = cleanText(body?.notes, 2000) || null;

    if (!fullName || !phone) {
      return NextResponse.json({ success: false, message: 'Name and phone are required' }, { status: 400 });
    }

    // Prevent mass-assignment on public submissions
    const isAdmin = user?.role === 'admin';
    const rawSource = cleanText(body?.leadSource, 40);
    const leadSource = isAdmin
      ? rawSource || 'website_inquiry'
      : PUBLIC_LEAD_SOURCES.has(rawSource)
        ? rawSource
        : 'website_inquiry';
    const status = isAdmin ? cleanText(body?.status, 40) || 'new' : 'new';
    const priority = isAdmin ? cleanText(body?.priority, 20) || 'medium' : leadSource === 'teacher_partner' ? 'high' : 'medium';
    const assignedAgentId = isAdmin ? cleanText(body?.assignedAgentId, 80) || null : null;
    const estimatedCommission = isAdmin ? Math.max(0, Number(body?.estimatedCommission) || 0) : 0;

    const id = 'lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    const res = await query(
      `INSERT INTO leads (
        id, full_name, email, phone, city, preferred_country, preferred_degree, 
        lead_source, status, priority, assigned_agent_id, estimated_commission, notes
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *`,
      [
        id,
        fullName,
        email,
        phone,
        city,
        preferredCountry,
        preferredDegree,
        leadSource,
        status,
        priority,
        assignedAgentId,
        estimatedCommission,
        notes,
      ]
    );

    return NextResponse.json({
      success: true,
      lead: isAdmin ? formatLead(res.rows[0]) : { id: res.rows[0].id, status: 'received' },
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json({ success: false, message: 'Failed to submit inquiry' }, { status: 500 });
  }
}
