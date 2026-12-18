import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';
import { getCurrentUser } from '@/lib/auth';
import { uploadToR2 } from '@/lib/r2';
import { validateUploadBuffer } from '@/lib/security';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file || typeof file !== 'object' || !file.name) {
      return NextResponse.json({ message: 'Image file is required' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Strictly verify raster magic bytes (blocks SVG/HTML stored XSS!)
    const validation = validateUploadBuffer(buffer, file.type || '', 'image', 5 * 1024 * 1024);
    if (!validation.ok) {
      return NextResponse.json({ message: validation.error }, { status: 400 });
    }

    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${validation.ext}`;
    const r2Key = `guides/${uniqueName}`;

    try {
      const publicUrl = await uploadToR2(buffer, r2Key, validation.mime);
      return NextResponse.json({ success: true, url: publicUrl, r2Key });
    } catch (r2Err: any) {
      console.warn('[Guides Upload] R2 unavailable, saving locally:', r2Err?.message);
      try {
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'guides');
        await fs.mkdir(uploadDir, { recursive: true });
        await fs.writeFile(path.join(uploadDir, uniqueName), buffer);
        return NextResponse.json({
          success: true,
          url: `/uploads/guides/${uniqueName}`,
          r2Key: null,
        });
      } catch (fsErr: any) {
        console.warn('[Guides Upload] Local disk write failed, using data URL fallback:', fsErr?.message);
        const base64Url = `data:${validation.mime};base64,${buffer.toString('base64')}`;
        return NextResponse.json({ success: true, url: base64Url, r2Key: null });
      }
    }
  } catch (err: any) {
    console.error('Error uploading guide image:', err);
    return NextResponse.json({ message: 'Failed to upload image' }, { status: 500 });
  }
}
