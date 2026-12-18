'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaXmark, FaWhatsapp } from 'react-icons/fa6';
import { buildWhatsAppUrl } from '@/lib/partner-program';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Universities', path: '/universities' },
  { name: 'Courses', path: '/courses' },
  { name: 'Guide', path: '/guide' },
  { name: 'Partners', path: '/partners' },
  { name: 'Bangladesh', path: '/bangladesh' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const waHref = buildWhatsAppUrl(
    'Hello Global Pathway Hub, I want free study abroad counseling.'
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#111827]/12 shadow-sm text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <img
            src="/logo-mark.png"
            alt="Global Pathway Hub Logo"
            width={36}
            height={36}
            decoding="async"
            className="h-8 sm:h-9 w-8 sm:w-9 object-contain transition-transform group-hover:scale-105"
          />
          <span className="font-black text-base sm:text-lg tracking-tight text-[#111827] hidden sm:block whitespace-nowrap">
            Global <span className="text-[#047857]">Pathway</span> Hub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== '/' && pathname?.startsWith(link.path + '/'));
            const isPartner = link.path === '/partners';
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#047857] text-white'
                    : isPartner
                      ? 'text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5]'
                      : 'text-[#374151] hover:text-[#111827] hover:bg-[#F5F5F4]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Conversion Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Link href="/contact" className="hidden lg:block flex-shrink-0">
            <button
              type="button"
              className="relative overflow-hidden rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] border border-[#F59E0B]/40 shadow-sm transition-all hover:shadow-md"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-shine"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
                  width: '55%',
                }}
              />
              Free Consultation
            </button>
          </Link>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg bg-[#F5F5F4] border border-[#111827]/15 text-[#111827] hover:bg-[#111827] hover:text-white transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaXmark className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-[#111827]/15 px-4 py-4 space-y-1.5 shadow-lg">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.path ||
                (link.path !== '/' && pathname?.startsWith(link.path + '/'));
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg transition-colors text-xs font-bold uppercase tracking-wider text-center ${
                    isActive
                      ? 'bg-[#111827] text-white'
                      : link.path === '/partners'
                        ? 'bg-[#FBBF24]/25 text-[#111827] border border-[#FBBF24]'
                        : 'bg-[#FAFAF9] text-[#111827] hover:bg-[#F5F5F4]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#111827]/10 grid grid-cols-2 gap-2">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <button
                type="button"
                className="relative overflow-hidden w-full rounded-lg text-xs font-black uppercase tracking-wider h-10 flex items-center justify-center bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] border border-[#111827]/20"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 animate-shine"
                  style={{
                    background:
                      'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
                    width: '55%',
                  }}
                />
                Free Consultation
              </button>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-lg text-xs font-black uppercase tracking-wider h-10 flex items-center justify-center gap-1.5 text-white border border-[#128C3E]"
              style={{ background: '#25D366' }}
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
