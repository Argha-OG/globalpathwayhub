import { NextResponse } from 'next/server';
import { query, formatApplication } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import {
  checkRateLimit,
  cleanText,
  getClientIp,
  isValidEmail,
  rateLimitedResponse,
  validateUploadBuffer,
} from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`app:${ip}`, 8, 15 * 60 * 1000);
    if (!limit.allowed) {
      return rateLimitedResponse(limit.retryAfterSec);
    }

    const id = Date.now().toString() + Math.random().toString(36).substring(2, 8);
    const contentType = request.headers.get('content-type') || '';

    let fullName = '';
    let email = '';
    let phone = '';
    let country = 'Bangladesh';
    let universityId = '';
    let courseId = '';
    let payloadData: Record<string, any> = {};

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      fullName = cleanText(formData.get('fullName'), 120);
      email = cleanText(formData.get('email'), 254).toLowerCase();
      phone = cleanText(formData.get('phone'), 40);
      country = cleanText(formData.get('country'), 80) || 'Bangladesh';
      universityId = cleanText(formData.get('universityId'), 120);
      courseId = cleanText(formData.get('courseId'), 120);

      const uploadedDocs: Record<string, string> = {};

      const tryUpload = async (field: string) => {
        const file = formData.get(field);
        if (file && typeof file === 'object' && 'name' in file && (file as File).size > 0) {
          const fileObj = file as File;
          const buffer = Buffer.from(await fileObj.arrayBuffer());
          const check = validateUploadBuffer(buffer, fileObj.type || '', 'document', 5 * 1024 * 1024);
          if (!check.ok) {
            throw new Error(`Invalid file for ${field}: ${check.error}`);
          }
          try {
            const { uploadToR2 } = await import('@/lib/r2');
            const key = `applications/${id}-${field}.${check.ext}`;
            const url = await uploadToR2(buffer, key, check.mime);
            uploadedDocs[field] = url;
          } catch (r2Err) {
            console.warn(`Could not upload ${field} to R2, saving reference only`);
            uploadedDocs[field] = `pending_${field}.${check.ext}`;
          }
        }
      };

      await tryUpload('sscFile');
      await tryUpload('hscFile');
      await tryUpload('bsFile');
      await tryUpload('passportFile');
      await tryUpload('additionalFile');

      formData.forEach((value, key) => {
        if (typeof value === 'string') {
          payloadData[cleanText(key, 60)] = cleanText(value, 1000);
        }
      });

      payloadData.uploadedDocuments = uploadedDocs;
    } else {
      const raw = await request.json();
      fullName = cleanText(raw?.fullName, 120);
      email = cleanText(raw?.email, 254).toLowerCase();
      phone = cleanText(raw?.phone, 40);
      country = cleanText(raw?.country, 80) || 'Bangladesh';
      universityId = cleanText(raw?.universityId, 120);
      courseId = cleanText(raw?.courseId, 120);
      payloadData = {
        fullName,
        email,
        phone,
        country,
        universityId,
        courseId,
        notes: cleanText(raw?.notes, 2000),
      };
    }

    if (!fullName || !phone || !email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Valid name, contact number, and email address are mandatory.' },
        { status: 400 }
      );
    }

    const insertSql = `
      INSERT INTO applications (id, full_name, email, phone, country, university_id, course_id, status, data, submitted_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
      RETURNING *
    `;

    await query(insertSql, [
      id,
      fullName,
      email,
      phone,
      country,
      universityId || null,
      courseId || null,
      'pending',
      JSON.stringify(payloadData),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: 'Application submitted successfully',
        data: { id, status: 'pending' },
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('Error in POST /api/applications:', err);
    const isValidation = typeof err?.message === 'string' && err.message.startsWith('Invalid file for');
    return NextResponse.json(
      { success: false, message: isValidation ? err.message : 'Unable to submit application.' },
      { status: 400 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser(request);
    if (!user || user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access' },
        { status: user ? 403 : 401 }
      );
    }

    const result = await query('SELECT * FROM applications ORDER BY submitted_at DESC');
    const formatted = result.rows.map(formatApplication);
    return NextResponse.json(formatted);
  } catch (err: any) {
    console.error('Error in GET /api/applications:', err);
    return NextResponse.json({ message: 'Failed to load applications' }, { status: 500 });
  }
}
