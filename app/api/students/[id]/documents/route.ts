import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { uploadToR2, deleteFromR2 } from '@/lib/r2';
import { getCurrentUser } from '@/lib/auth';
import { cleanText, validateUploadBuffer } from '@/lib/security';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized access' }, { status: 401 });
    }

    const { id: studentId } = params;

    // Authorization check: admins or assigned agent only
    if (user.role !== 'admin') {
      const ownCheck = await query('SELECT assigned_agent_id FROM students WHERE id = $1', [studentId]);
      if (ownCheck.rows.length === 0 || ownCheck.rows[0].assigned_agent_id !== user.id) {
        return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
      }
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    if (!file || typeof file !== 'object' || !('arrayBuffer' in file)) {
      return NextResponse.json({ success: false, message: 'File is required' }, { status: 400 });
    }

    const title = cleanText(formData.get('title') || file.name, 160) || 'Document';
    const documentType = cleanText(formData.get('documentType'), 60) || 'other';

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const validation = validateUploadBuffer(buffer, file.type || '', 'document', 8 * 1024 * 1024);
    if (!validation.ok) {
      return NextResponse.json({ success: false, message: validation.error }, { status: 400 });
    }

    const sizeInKB = Math.round(buffer.length / 1024);
    const fileSize = sizeInKB > 1024 ? `${(sizeInKB / 1024).toFixed(1)} MB` : `${sizeInKB} KB`;

    const safeStudentId = studentId.replace(/[^a-zA-Z0-9_-]/g, '');
    const r2Key = `students/${safeStudentId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${validation.ext}`;

    let fileUrl: string;
    try {
      fileUrl = await uploadToR2(buffer, r2Key, validation.mime);
    } catch (r2Err: any) {
      console.error('R2 upload failed:', r2Err?.message);
      return NextResponse.json(
        { success: false, message: 'Document storage service is currently unavailable.' },
        { status: 503 }
      );
    }

    const docId = 'doc_' + Date.now();
    const res = await query(
      `INSERT INTO student_documents (id, student_id, title, document_type, file_url, r2_key, file_size, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'verified')
       RETURNING *`,
      [docId, studentId, title, documentType, fileUrl, r2Key, fileSize]
    );

    return NextResponse.json({ success: true, document: res.rows[0] });
  } catch (error) {
    console.error('Error uploading student document:', error);
    return NextResponse.json({ success: false, message: 'Failed to upload document' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser(request);
    if (!user || user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access. Administrator privileges required.' },
        { status: user ? 403 : 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const documentId = searchParams.get('documentId');

    if (!documentId) {
      return NextResponse.json({ success: false, message: 'Document ID required' }, { status: 400 });
    }

    const res = await query(
      'SELECT r2_key FROM student_documents WHERE id = $1 AND student_id = $2',
      [documentId, params.id]
    );
    if (res.rows.length > 0 && res.rows[0].r2_key) {
      await deleteFromR2(res.rows[0].r2_key);
    }

    await query('DELETE FROM student_documents WHERE id = $1 AND student_id = $2', [
      documentId,
      params.id,
    ]);
    return NextResponse.json({ success: true, message: 'Document deleted' });
  } catch (error) {
    console.error('Error deleting document:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete document' }, { status: 500 });
  }
}
