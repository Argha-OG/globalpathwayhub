import { NextResponse } from 'next/server';

// ── Sliding-window in-memory rate limiter (edge/node safe) ───────────
const rateBuckets = new Map<string, number[]>();

export function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim().slice(0, 64);
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim().slice(0, 64);
  return 'unknown';
}

export function checkRateLimit(
  key: string,
  limit = 15,
  windowMs = 60_000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;
  const timestamps = (rateBuckets.get(key) || []).filter((t) => t > cutoff);

  if (timestamps.length >= limit) {
    const oldest = timestamps[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateBuckets.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(key, timestamps);

  // Prevent unbounded memory growth
  if (rateBuckets.size > 5000) {
    for (const [k, list] of rateBuckets.entries()) {
      const fresh = list.filter((t) => t > cutoff);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

// ── Input sanitization & length enforcement ──────────────────────────
export function cleanText(value: unknown, maxLen = 500): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/\u0000/g, '')
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function safeUrl(value: unknown): string | null {
  const raw = cleanText(value, 1000);
  if (!raw) return null;
  if (raw.startsWith('/')) return raw;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

// ── File upload validation (MIME allowlist + magic bytes check) ──────
const IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const DOC_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function matchesMagicBytes(buffer: Buffer, kind: 'image' | 'document'): string | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'image/png';
  }
  // GIF: GIF87a / GIF89a
  if (
    kind === 'image' &&
    buffer[0] === 0x47 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x38
  ) {
    return 'image/gif';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  // PDF: %PDF-
  if (
    kind === 'document' &&
    buffer[0] === 0x25 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x44 &&
    buffer[3] === 0x46 &&
    buffer[4] === 0x2d
  ) {
    return 'application/pdf';
  }
  return null;
}

const MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'application/pdf': 'pdf',
};

export function validateUploadBuffer(
  buffer: Buffer,
  declaredMime: string,
  kind: 'image' | 'document',
  maxBytes = 5 * 1024 * 1024
): { ok: boolean; mime?: string; ext?: string; error?: string } {
  if (buffer.length === 0) {
    return { ok: false, error: 'Uploaded file is empty.' };
  }
  if (buffer.length > maxBytes) {
    const mb = Math.round(maxBytes / (1024 * 1024));
    return { ok: false, error: `File size must be ${mb} MB or less.` };
  }

  const allowSet = kind === 'image' ? IMAGE_MIMES : DOC_MIMES;
  const detectedMime = matchesMagicBytes(buffer, kind);

  // Explicitly block SVG/HTML/JS disguised as images
  if (!detectedMime || !allowSet.has(detectedMime)) {
    return {
      ok: false,
      error:
        kind === 'image'
          ? 'Only verified JPG, PNG, WebP, or GIF images are allowed.'
          : 'Only verified PDF, JPG, PNG, or WebP documents are allowed.',
    };
  }

  if (declaredMime && !allowSet.has(declaredMime.toLowerCase()) && declaredMime !== 'application/octet-stream') {
    return { ok: false, error: 'Unsupported file content type.' };
  }

  return { ok: true, mime: detectedMime, ext: MIME_EXT[detectedMime] || 'bin' };
}

export function unauthorizedResponse(message = 'Unauthorized access') {
  return NextResponse.json({ success: false, message }, { status: 401 });
}

export function forbiddenResponse(message = 'Administrator privileges required') {
  return NextResponse.json({ success: false, message }, { status: 403 });
}

export function rateLimitedResponse(retryAfterSec: number) {
  return NextResponse.json(
    { success: false, message: 'Too many requests. Please wait and try again.' },
    { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
  );
}
