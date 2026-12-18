import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(request) {
  try {
    const user = await getCurrentUser(request);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Administrator privileges required' }, { status: user ? 403 : 401 });
    }

    const { ids, status } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0 || !status) {
      return NextResponse.json({ success: false, message: 'IDs and status required' }, { status: 400 });
    }

    const res = await query('UPDATE revenues SET status = $1 WHERE id = ANY($2) RETURNING id', [status, ids]);

    return NextResponse.json({
      success: true,
      message: `Updated status for ${res.rowCount} invoices`,
      updatedCount: res.rowCount,
    });
  } catch (error) {
    console.error('Bulk revenue error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update revenues' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const user = await getCurrentUser(request);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Administrator privileges required' }, { status: user ? 403 : 401 });
    }

    const { ids } = await request.json();

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ success: false, message: 'No invoice IDs provided' }, { status: 400 });
    }

    await query('DELETE FROM agent_payouts WHERE revenue_id = ANY($1)', [ids]);
    const res = await query('DELETE FROM revenues WHERE id = ANY($1)', [ids]);

    return NextResponse.json({
      success: true,
      message: `Deleted ${res.rowCount} revenue records`,
      deletedCount: res.rowCount,
    });
  } catch (error) {
    console.error('Bulk delete revenue error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete revenue records' }, { status: 500 });
  }
}
