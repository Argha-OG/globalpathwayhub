const API_URL = '/api';

export async function safeFetchJson<T = any>(
  url: string,
  init?: RequestInit
): Promise<{ ok: boolean; status: number; data: T }> {
  const res = await fetch(url, init);
  const data = (await res.json().catch(() => ({}))) as T;
  return { ok: res.ok, status: res.status, data };
}

const getAuthHeaders = (): Record<string, string> => {
  if (typeof window === 'undefined') return { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('gph_token');
  if (token) {
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  }
  return { 'Content-Type': 'application/json' };
};

export const loginUser = async (email: string, password: string) => {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.success && data.token) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('gph_token', data.token);
        localStorage.setItem('admin_user', JSON.stringify(data.user));
      }
      return { success: true, user: data.user, token: data.token };
    }
    return { success: false, message: data.message || 'Invalid credentials' };
  } catch {
    return { success: false, message: 'Authentication request failed' };
  }
};

export const logoutUser = async () => {
  try {
    await fetch(`${API_URL}/auth/logout`, { method: 'POST' });
  } catch {
    // ignore network error on logout
  }
  if (typeof window !== 'undefined') {
    localStorage.removeItem('gph_token');
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem('user');
  }
};

export const fetchUniversities = async () => {
  const response = await fetch(`${API_URL}/universities`);
  if (!response.ok) throw new Error('Failed to fetch universities');
  return response.json();
};

export const fetchCourses = async (universityId?: string, search?: string) => {
  const params = new URLSearchParams();
  if (universityId) params.append('universityId', universityId);
  if (search) params.append('search', search);
  const response = await fetch(`${API_URL}/courses?${params.toString()}`);
  if (!response.ok) throw new Error('Failed to fetch courses');
  return response.json();
};

export const addUniversity = async (data: any) => {
  const headers = getAuthHeaders();
  if (data instanceof FormData) delete headers['Content-Type'];
  const response = await fetch(`${API_URL}/universities`, {
    method: 'POST',
    headers,
    body: data instanceof FormData ? data : JSON.stringify(data),
  });
  const resData = await response.json();
  if (!response.ok) return { success: false, message: resData.message || 'Failed to add university' };
  return { success: true, data: resData };
};
