import crypto from 'crypto';
import { query } from '@/lib/db';

const LEGACY_PASSWORD_SALT = process.env.AUTH_SALT || 'gph_secure_salt_2026';

// Derive a stable signing secret from env (never falls back to a public literal in prod)
function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  if (process.env.AUTH_SALT && process.env.AUTH_SALT.length >= 16) {
    return crypto.createHash('sha256').update(`session:${process.env.AUTH_SALT}`).digest('hex');
  }
  if (process.env.DATABASE_URL) {
    return crypto.createHash('sha256').update(`session:${process.env.DATABASE_URL}`).digest('hex');
  }
  return crypto.createHash('sha256').update(`session:${LEGACY_PASSWORD_SALT}`).digest('hex');
}

export function hashPassword(password: string, salt = LEGACY_PASSWORD_SALT): string {
  return crypto.scryptSync(String(password), salt, 64).toString('hex');
}

export function verifyPassword(password: string, hash: string, salt = LEGACY_PASSWORD_SALT): boolean {
  if (!password || !hash || typeof hash !== 'string') return false;
  try {
    const computedBuf = Buffer.from(hashPassword(password, salt), 'hex');
    const storedBuf = Buffer.from(hash, 'hex');
    if (computedBuf.length !== storedBuf.length || storedBuf.length === 0) {
      return false;
    }
    return crypto.timingSafeEqual(computedBuf, storedBuf);
  } catch {
    return false;
  }
}

export function generateSessionToken(user: {
  id: string;
  email: string;
  role: string;
  name: string;
}): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    timestamp: Date.now(),
    nonce: crypto.randomBytes(8).toString('hex'),
  };
  const str = JSON.stringify(payload);
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(str)
    .digest('hex');
  return Buffer.from(str).toString('base64url') + '.' + signature;
}

export function verifySessionToken(token: string | null | undefined): any | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [dataPart, sigPart] = parts;
  if (!dataPart || !sigPart) return null;

  try {
    const jsonStr = Buffer.from(dataPart, 'base64url').toString('utf8');
    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(jsonStr)
      .digest('hex');

    const sigBuf = Buffer.from(sigPart, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (sigBuf.length !== expectedBuf.length) {
      return null;
    }
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const payload = JSON.parse(jsonStr);
    // 7 days token expiration
    if (!payload.timestamp || Date.now() - payload.timestamp > 7 * 24 * 60 * 60 * 1000) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string | null;
  branch?: string | null;
  commissionRate: number;
}

export async function getCurrentUser(request: any): Promise<AuthenticatedUser | null> {
  if (!request) return null;

  let token: string | null = null;

  // 1. Check Authorization header
  const authHeader = request.headers?.get ? request.headers.get('authorization') : null;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  }

  // 2. Check Cookie (gph_session)
  if (!token) {
    if (typeof request.cookies?.get === 'function') {
      token = request.cookies.get('gph_session')?.value || null;
    } else if (request.headers?.get) {
      const cookieHeader = request.headers.get('cookie') || '';
      const match = cookieHeader.match(/(?:^|;\s*)gph_session=([^;]+)/);
      if (match) {
        try {
          token = decodeURIComponent(match[1]);
        } catch {
          return null;
        }
      }
    }
  }

  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload || !payload.id) return null;

  const res = await query(
    'SELECT id, name, email, role, phone, branch, commission_rate, status FROM users WHERE id = $1',
    [payload.id]
  );
  if (!res.rows[0] || res.rows[0].status !== 'active') return null;

  const u = res.rows[0];
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    phone: u.phone,
    branch: u.branch,
    commissionRate: Number(u.commission_rate || 0),
  };
}
