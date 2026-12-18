import React from 'react';
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaArrowRight,
  FaLocationDot,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
} from 'react-icons/fa6';
import CountryFlag from '@/components/CountryFlag';
import { DESTINATIONS } from '@/lib/destinations';
import { BANGLADESH_DIVISIONS } from '@/lib/bangladesh';
import { CONTACT_CHANNELS } from '@/lib/partner-program';

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-[#F5F5F4] border-t border-white/10 pt-14 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo-mark.png"
                alt="Global Pathway Hub Logo"
                width={44}
                height={44}
                decoding="async"
                className="h-11 w-11 object-contain"
              />
              <span className="font-extrabold text-lg text-white tracking-tight">
                Global <span className="text-[#10B981]">Pathway</span> Hub
              </span>
            </div>
            <p className="text-white/80 text-xs leading-relaxed max-w-sm">
              Zero-fee direct university admissions, visa solvency advisory, and nationwide educator partnerships across all 64 districts of Bangladesh.
            </p>
            <div className="pt-2 text-xs space-y-2 border-t border-[#10B981]/20">
              <div className="flex items-start gap-2">
                <FaLocationDot className="h-3.5 w-3.5 text-[#FBBF24] flex-shrink-0 mt-0.5" />
                <span className="text-[11px] leading-relaxed text-white/90">
                  {CONTACT_CHANNELS.address}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="h-3.5 w-3.5 text-[#10B981] flex-shrink-0" />
                <a
                  href={`mailto:${CONTACT_CHANNELS.email}`}
                  className="text-xs font-bold text-[#FBBF24] hover:underline"
                >
                  {CONTACT_CHANNELS.email}
                </a>
              </div>
            </div>

            {/* Active Destination Flags */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {DESTINATIONS.map((dest) => (
                <Link
                  key={dest.name}
                  href={`/universities?country=${encodeURIComponent(dest.name)}`}
                  title={`Study in ${dest.name} from Bangladesh`}
                  className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg bg-white/10 border border-[#10B981]/25 hover:border-[#FBBF24] transition-colors text-[10px] font-bold text-white"
                >
                  <CountryFlag country={dest.name} size="xs" />
                  <span>{dest.code}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#FBBF24] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {[
                { label: 'Universities Directory', href: '/universities' },
                { label: 'Degree Courses', href: '/courses' },
                { label: 'Student Survival Guide', href: '/guide' },
                { label: 'Teacher Partners (৳25K–60K)', href: '/partners' },
                { label: 'All-Bangladesh Reach', href: '/bangladesh' },
                { label: 'About & Leadership', href: '/about' },
                { label: 'Contact Admissions', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#10B981] transition-colors flex items-center gap-1.5 group"
                  >
                    <FaArrowRight className="h-2.5 w-2.5 text-[#10B981] group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 8 Divisions of Bangladesh */}
          <div>
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#FBBF24] mb-4">
              Bangladesh Divisions
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              {BANGLADESH_DIVISIONS.map((div) => (
                <li key={div.slug}>
                  <Link
                    href={`/bangladesh/${div.slug}`}
                    className="text-white/80 hover:text-[#10B981] transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{div.name} ({div.bnName})</span>
                    <span className="text-[10px] text-white/50 tabular-nums">{div.districtCount}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct WhatsApp & Social */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#FBBF24]">
              Fast Conversion
            </h3>
            <div className="space-y-2 text-[11px]">
              <a
                href={`https://api.whatsapp.com/send?phone=${CONTACT_CHANNELS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-white hover:bg-[#25D366] hover:text-white transition-colors font-bold"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                <span>+880 1410-555054 (CEO)</span>
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${CONTACT_CHANNELS.ctoWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-[#10B981]/25 text-white hover:border-[#10B981] transition-colors"
              >
                <FaPhone className="h-3.5 w-3.5 text-[#10B981]" />
                <span>+880 1999-389199 (CTO)</span>
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${CONTACT_CHANNELS.myWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-[#10B981]/25 text-white hover:border-[#10B981] transition-colors"
              >
                <FaWhatsapp className="h-3.5 w-3.5 text-[#10B981]" />
                <span>+60 17-536 0551 (MY)</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {[
                { href: 'https://www.facebook.com/GlobalPathwayHub', label: 'Facebook', icon: <FaFacebookF className="h-3.5 w-3.5" /> },
                { href: 'https://www.instagram.com/globalpathwayhub', label: 'Instagram', icon: <FaInstagram className="h-3.5 w-3.5" /> },
                { href: 'https://x.com/GlobalPathwayHub', label: 'X', icon: <FaXTwitter className="h-3.5 w-3.5" /> },
                { href: 'https://www.linkedin.com/company/GlobalPathwayHub', label: 'LinkedIn', icon: <FaLinkedinIn className="h-3.5 w-3.5" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Global Pathway Hub on ${s.label}`}
                  className="w-8 h-8 rounded-lg bg-white/10 border border-[#10B981]/25 flex items-center justify-center text-white hover:bg-[#10B981] hover:text-[#111827] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#10B981]/20 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/70 gap-4">
          <p>&copy; {new Date().getFullYear()} Global Pathway Hub Education Advisory Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px] text-white/80">
            <Link href="/partners" className="hover:text-[#FBBF24] transition-colors">
              Teacher Partners
            </Link>
            <span className="text-[#10B981]/40">|</span>
            <Link href="/support?tab=privacy" className="hover:text-[#10B981] transition-colors">
              Privacy
            </Link>
            <span className="text-[#10B981]/40">|</span>
            <Link href="/support?tab=terms" className="hover:text-[#10B981] transition-colors">
              Terms
            </Link>
            <span className="text-[#10B981]/40">|</span>
            <Link href="/sitemap.xml" className="hover:text-[#10B981] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
