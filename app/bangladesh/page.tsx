import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { FaArrowRight, FaChalkboardUser, FaLocationDot, FaWhatsapp, FaEnvelope } from 'react-icons/fa6';
import { BANGLADESH_DIVISIONS, getDistrictsByDivision } from '@/lib/bangladesh';
import { buildMailtoUrl, buildWhatsAppUrl, CONTACT_CHANNELS } from '@/lib/partner-program';
import { SITE_URL, getBreadcrumbSchema, getFaqSchema } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Study Abroad from All 64 Districts of Bangladesh | 8 Divisions Covered',
  description:
    'Complete Bangladesh study abroad coverage across Dhaka, Chattogram, Rajshahi, Khulna, Sylhet, Barishal, Rangpur, and Mymensingh divisions — all 64 districts. Zero-fee student counseling and ৳25K–60K teacher partnerships.',
  keywords: [
    'study abroad Bangladesh',
    'study abroad consultancy 64 districts Bangladesh',
    'study abroad Dhaka Chattogram Sylhet Rajshahi Khulna Barishal Rangpur Mymensingh',
    'বিদেশে পড়াশোনা বাংলাদেশ',
  ],
  alternates: { canonical: `${SITE_URL}/bangladesh` },
  openGraph: {
    title: 'All 64 Districts of Bangladesh — Study Abroad Hub | Global Pathway Hub',
    description:
      'Direct admissions support and teacher partnerships across every division and district in Bangladesh.',
    url: `${SITE_URL}/bangladesh`,
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function BangladeshHubPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Bangladesh Coverage', url: '/bangladesh' },
  ]);
  const faqSchema = getFaqSchema([
    {
      question: 'Does Global Pathway Hub serve students outside Dhaka?',
      answer:
        'Yes. Students from all 8 divisions and all 64 districts of Bangladesh receive zero-fee university admissions counseling, document verification, and visa preparation via WhatsApp, Email, phone, and our Mirpur-10 Dhaka head office.',
    },
    {
      question: 'Can teachers from any district join the partner program?',
      answer:
        'Yes. High school, college, madrasah, and coaching teachers in all 64 districts can partner free and earn 25,000 BDT to 60,000 BDT per successfully enrolled student.',
    },
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-12 text-[#111827]">
      <JsonLd data={breadcrumb} />
      <JsonLd data={faqSchema} />

      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FBBF24] text-[#111827] text-[11px] font-black uppercase tracking-wider">
          <FaLocationDot className="h-3 w-3" />
          8 Divisions · 64 Districts · Nationwide
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight gradient-title">
          Study Abroad from Every Corner of Bangladesh
        </h1>
        <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
          Select your division or district for localized guidance, university options, Bangla &amp; English survival resources, and the ৳25,000–৳60,000 Teacher Partnership Program.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl('Hello Global Pathway Hub, I am inquiring from Bangladesh.')}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 rounded-lg text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 border border-[#128C3E]"
            style={{ background: '#25D366' }}
          >
            <FaWhatsapp className="h-4 w-4" />
            WhatsApp Desk
          </a>
          <a
            href={buildMailtoUrl('Study Abroad Inquiry from Bangladesh', 'Hello Global Pathway Hub,\nDistrict:\nQualification:\nTarget Country:')}
            className="h-10 px-5 rounded-lg bg-[#111827] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
          >
            <FaEnvelope className="h-3.5 w-3.5 text-[#FBBF24]" />
            {CONTACT_CHANNELS.email}
          </a>
        </div>
      </div>

      {/* All 8 Divisions & 64 Districts */}
      <div className="space-y-6">
        {BANGLADESH_DIVISIONS.map((div) => {
          const districts = getDistrictsByDivision(div.slug);
          return (
            <section
              key={div.slug}
              className="bg-white border border-[#111827]/15 rounded-lg p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#111827]/12 pb-3">
                <div>
                  <Link
                    href={`/bangladesh/${div.slug}`}
                    className="text-xl font-black text-[#111827] hover:text-[#047857] inline-flex items-center gap-2"
                  >
                    <span>{div.name} Division</span>
                    <span className="text-base font-bold text-[#047857]">({div.bnName})</span>
                  </Link>
                  <p className="text-xs text-[#57534E] mt-0.5">{div.summary}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#F5F5F4] text-[#111827] text-[11px] font-black flex-shrink-0">
                  {div.districtCount} Districts
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                {districts.map((dist) => (
                  <Link
                    key={dist.slug}
                    href={`/bangladesh/${dist.slug}`}
                    className="p-3 rounded-lg bg-[#FAFAF9] border border-[#111827]/12 hover:border-[#10B981] hover:bg-white transition-all flex flex-col gap-0.5 group"
                  >
                    <span className="text-sm font-black text-[#111827] group-hover:text-[#047857] flex items-center justify-between">
                      <span>{dist.name}</span>
                      <FaArrowRight className="h-2.5 w-2.5 opacity-40 group-hover:opacity-100" />
                    </span>
                    <span className="text-[11px] text-[#57534E]">{dist.bnName}</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Teacher Callout */}
      <div className="bg-[#064E3B] text-white rounded-2xl p-7 sm:p-9 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border border-[#10B981]/30">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[#FBBF24] text-xs font-black uppercase tracking-wider">
            <FaChalkboardUser className="h-4 w-4" />
            All-Bangladesh Teacher Network
          </div>
          <h2 className="text-2xl font-black">
            Are You a High School or College Teacher in Any District?
          </h2>
          <p className="text-sm text-white/80">
            Earn ৳25,000 – ৳60,000 BDT per successfully enrolled student with zero investment.
          </p>
        </div>
        <Link href="/partners" className="flex-shrink-0">
          <button
            type="button"
            className="h-11 px-5 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] font-black text-xs uppercase tracking-wider inline-flex items-center gap-2"
          >
            <span>Join Partner Program</span>
            <FaArrowRight className="h-3.5 w-3.5" />
          </button>
        </Link>
      </div>
    </div>
  );
}
