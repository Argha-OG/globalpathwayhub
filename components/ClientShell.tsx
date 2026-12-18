'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VisitorTracker from '@/components/VisitorTracker';
import { Toaster } from 'react-hot-toast';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa6';
import { buildMailtoUrl, buildWhatsAppUrl } from '@/lib/partner-program';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname && pathname.startsWith('/admin');

  const waHref = buildWhatsAppUrl(
    'Hello Global Pathway Hub, I need guidance for studying abroad / teacher partnership.'
  );
  const mailHref = buildMailtoUrl(
    'Study Abroad Counseling Inquiry — Global Pathway Hub',
    'Hello Global Pathway Hub Team,\n\nI would like guidance regarding:\n- Preferred country / degree:\n- District in Bangladesh:\n- Phone / WhatsApp:\n\nThank you!'
  );

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#FFFFFF',
            color: '#111827',
            border: '1px solid rgba(17,24,39, 0.16)',
            boxShadow: '0 10px 25px -5px rgba(17,24,39, 0.14)',
            borderRadius: '8px',
            padding: '12px 16px',
            fontSize: '0.875rem',
            fontWeight: 500,
          },
          success: {
            iconTheme: { primary: '#111827', secondary: '#FFFFFF' },
          },
          error: {
            iconTheme: { primary: '#b91c1c', secondary: '#FFFFFF' },
          },
        }}
      />
      {isAdminRoute ? (
        children
      ) : (
        <>
          <VisitorTracker />
          <Navbar />
          <main className="min-h-screen pt-16 flex flex-col">{children}</main>
          <Footer />

          {/* Dual Fast-Conversion Dock: Email + Heartbeat WhatsApp */}
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
            <a
              href={mailHref}
              aria-label="Send Email to Global Pathway Hub"
              className="flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[#111827] hover:bg-[#047857] text-white border border-white/15 shadow-lg transition-all hover:scale-105"
            >
              <FaEnvelope className="h-4 w-4 text-[#FBBF24]" />
              <span className="text-[11px] font-bold uppercase tracking-wider hidden md:inline-block">
                Email
              </span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Support"
              className="flex items-center gap-2 h-11 px-4 rounded-full border border-[#15803D] shadow-xl hover:scale-105 transition-transform animate-heartbeat text-white"
              style={{
                background: '#25D366',
                borderColor: '#128C3E',
              }}
            >
              <FaWhatsapp className="h-5 w-5 flex-shrink-0" />
              <span className="text-xs font-black uppercase tracking-wider hidden sm:inline-block">
                WhatsApp
              </span>
            </a>
          </div>
        </>
      )}
    </>
  );
}
