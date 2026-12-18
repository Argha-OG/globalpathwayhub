'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FaArrowLeft, FaLock, FaEnvelope } from 'react-icons/fa6';
import toast from 'react-hot-toast';

export default function AdminLoginCard({ onLoginSuccess }: { onLoginSuccess?: (user: any) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const toastId = toast.loading('Verifying portal credentials...');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Welcome back, ${data.user.name}!`, { id: toastId });
        localStorage.setItem('gph_token', data.token);
        localStorage.setItem('admin_user', JSON.stringify(data.user));
        localStorage.setItem('user', JSON.stringify(data.user));
        if (onLoginSuccess) {
          onLoginSuccess(data.user);
        } else {
          router.push('/admin');
        }
      } else {
        toast.error(data.message || 'Invalid credentials', { id: toastId });
        setError(data.message || 'Invalid email or password');
      }
    } catch {
      toast.error('Network error. Please try again.', { id: toastId });
      setError('Something went wrong. Please check connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#FAFAF9] px-4 py-12">
      <div className="w-full max-w-md space-y-6 p-8 rounded-xl bg-white border border-[#E7E5E4] shadow-lg shadow-stone-900/5">
        <div className="text-center space-y-2">
          <img
            src="/globalpathwayhub-logo.png"
            alt="Global Pathway Hub"
            className="h-14 w-auto mx-auto mb-2"
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-xs font-semibold border border-[#A7F3D0]">
            <FaLock className="w-3 h-3" />
            Admin &amp; Agent Portal
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827]">Staff Sign In</h1>
          <p className="text-[#57534E] text-xs">
            Restricted to authorized administrators, counselors, and partner agents.
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-lg text-xs text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs font-medium text-[#44403C] flex items-center gap-1.5">
              <FaEnvelope className="w-3 h-3 text-[#78716C]" />
              Work Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="counselor@globalpathwayhub.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white border-[#D6D3D1] text-[#111827] rounded-lg text-sm focus-visible:ring-[#047857]"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs font-medium text-[#44403C] flex items-center gap-1.5">
              <FaLock className="w-3 h-3 text-[#78716C]" />
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-white border-[#D6D3D1] text-[#111827] rounded-lg text-sm focus-visible:ring-[#047857]"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-[#047857] hover:bg-[#065F46] text-white rounded-lg shadow-sm font-bold h-10 text-xs uppercase tracking-wider"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Enter Admin Portal'}
          </Button>
        </form>

        <div className="text-center text-xs text-[#57534E] pt-2 border-t border-[#E7E5E4]">
          <Link
            href="/"
            className="hover:text-[#047857] transition-colors flex items-center justify-center gap-1.5 font-medium"
          >
            <FaArrowLeft className="w-3 h-3" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
