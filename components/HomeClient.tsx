'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaWhatsapp,
  FaEnvelope,
  FaChevronDown,
  FaLocationDot,
  FaShieldHalved,
  FaChalkboardUser,
  FaClock,
} from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { generateUniversityShareText, copyToClipboard } from '@/lib/share';
import { TEAM_LIST } from '@/lib/team';
import CountryFlag from '@/components/CountryFlag';
import Hero3DGallery from '@/components/Hero3DGallery';
import HairlineProcessDiagram from '@/components/HairlineProcessDiagram';
import HairlineBangladeshMap from '@/components/HairlineBangladeshMap';
import { DESTINATIONS } from '@/lib/destinations';
import { BANGLADESH_DIVISIONS, getDistrictsByDivision } from '@/lib/bangladesh';
import {
  ADMISSIONS_PROCESS_STEPS,
  CONTACT_CHANNELS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '@/lib/partner-program';
import { GuideArticle, isBanglaGuide } from '@/lib/guides';
import { SITE_URL } from '@/lib/seo';

function UniversityInitialsBadge({ name }: { name: string }) {
  const initials = (name || 'UN')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#111827] text-[#FBBF24] font-black text-sm flex-shrink-0 border border-[#10B981]/30">
      {initials || 'UN'}
    </div>
  );
}

const TRUST_METRICS = [
  { value: '৳0', label: 'Student Service Fee', sub: 'Direct partner representation' },
  { value: '98.4%', label: 'Visa Approval Rate', sub: 'Audited solvency & mock prep' },
  { value: '64 / 64', label: 'Bangladesh Districts', sub: 'Dhaka HQ + online nationwide' },
  { value: '৳25K–60K', label: 'Teacher Partner Reward', sub: 'Per successfully enrolled student' },
];

const HOME_FAQS = [
  {
    q: 'Is admissions counseling really free for students across Bangladesh?',
    a: 'Yes. Profile checks, shortlisting accredited universities, scholarship screening, and submitting applications through our partner portals carry zero service charge — whether you visit Mirpur-10 HQ or apply from any district online.',
  },
  {
    q: 'How can high school and college teachers earn ৳25,000 to ৳60,000 per student?',
    a: 'Teachers, lecturers, and coaching instructors from any of Bangladesh’s 64 districts can register free as an Educator Partner. Simply refer interested students via WhatsApp or email; our Dhaka team handles admissions and visas, and you earn ৳25,000–৳60,000 BDT per enrolled student via Bank, bKash, or Nagad.',
  },
  {
    q: 'Which destinations offer the most affordable total budget?',
    a: 'Germany (near-zero public tuition), Malaysia ($4,500–$9,000/yr tuition with low living costs), and France (subsidized tuition + CAF housing support) offer the strongest ROI for Bangladeshi students.',
  },
  {
    q: 'How long does an official university offer letter take?',
    a: 'Depending on the destination and intake, conditional or unconditional offer letters typically issue in 1 to 4 weeks when transcripts and English scores are ready.',
  },
  {
    q: 'Do you help with bank solvency and embassy visa interviews?',
    a: 'Yes. We audit sponsor statements, CAS/I-20/PAL/EMGS eVAL paperwork, and run one-on-one mock credibility interviews before visa submission.',
  },
  {
    q: 'How fast can I get a response on WhatsApp or Email?',
    a: 'Our Dhaka and Malaysia desks respond to WhatsApp inquiries within 15–30 minutes during office hours (Sat–Thu, 10:00 AM–6:30 PM BST) and email inquiries within 24 hours.',
  },
];

export default function HomeClient({
  initialFeaturedUnis,
  initialGuides = [],
}: {
  initialFeaturedUnis: any[];
  initialGuides?: GuideArticle[];
}) {
  const [featuredUnis] = useState<any[]>(initialFeaturedUnis);
  const [copiedUniId, setCopiedUniId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);
  const [selectedDivisionSlug, setSelectedDivisionSlug] = useState<string>('dhaka');
  const [selectedBudgetFilter, setSelectedBudgetFilter] = useState<'all' | 'low-tuition' | 'work-visa'>('all');
  const [calcStudents, setCalcStudents] = useState<number>(3);

  const selectedDivision =
    BANGLADESH_DIVISIONS.find((d) => d.slug === selectedDivisionSlug) || BANGLADESH_DIVISIONS[0];
  const divisionDistricts = getDistrictsByDivision(selectedDivision.slug);

  const handleCopyUniversity = async (e: React.MouseEvent, uni: any) => {
    e.preventDefault();
    e.stopPropagation();
    const uniUrl = `${window.location.origin}/universities/${encodeURIComponent(uni._id || uni.id)}`;
    const text = generateUniversityShareText(uni, uniUrl);
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedUniId(uni._id || uni.id);
      toast.success(`Copied ${uni.name} details`);
      setTimeout(() => setCopiedUniId(null), 2500);
    } else {
      toast.error('Copy failed');
    }
  };

  const comparedDestinations = DESTINATIONS.filter((dest) => {
    if (selectedBudgetFilter === 'low-tuition') {
      return ['Malaysia', 'Germany', 'France'].includes(dest.name);
    }
    if (selectedBudgetFilter === 'work-visa') {
      return ['Canada', 'Australia', 'United Kingdom', 'United States', 'Ireland'].includes(dest.name);
    }
    return true;
  });

  const minTotalBdt = calcStudents * 25000;
  const maxTotalBdt = calcStudents * 60000;

  const currentStep = ADMISSIONS_PROCESS_STEPS[activeProcessStep];

  return (
    <div className="w-full pb-20 text-[#111827]">
      {/* 1. Light Editorial Hero Stage + Auto-Looping 3D Gallery */}
      <section className="relative w-full bg-white border-b border-[#E7E5E4] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-4xl sm:text-5xl xl:text-[3.65rem] font-black tracking-[-0.03em] leading-[1.04] gradient-title">
                Your Global Degree.
                <span className="block mt-1">Direct Admissions.</span>
              </h1>

              <div className="w-14 h-1 bg-[#047857] rounded-full" aria-hidden="true" />

              <p className="text-base sm:text-lg text-[#111827]/80 font-medium leading-relaxed max-w-md">
                Zero-fee study abroad advisory for students across all 64 districts of Bangladesh — from honest cost sheets to offer letter and visa approval.
              </p>

              {/* Fast-Conversion Action Row */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link href="/universities">
                  <button
                    type="button"
                    className="relative overflow-hidden rounded-full bg-[#047857] hover:bg-[#065F46] text-white font-black text-xs sm:text-sm uppercase tracking-wider h-12 px-6 gap-2.5 inline-flex items-center shadow-[0_12px_24px_-8px_rgba(4,120,87,0.35)] transition-all hover:-translate-y-0.5"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 animate-shine"
                      style={{
                        background:
                          'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)',
                        width: '55%',
                      }}
                    />
                    <span>Explore Universities</span>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FBBF24] text-[#111827]">
                      <FaArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    'Hello Global Pathway Hub, I want a free profile assessment for studying abroad.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex items-center gap-2 rounded-full h-12 px-5 font-black text-xs sm:text-sm uppercase tracking-wider text-white border border-[#15803D] shadow-[0_12px_24px_-8px_rgba(22,163,74,0.35)] transition-transform hover:scale-105 animate-heartbeat"
                  style={{ background: '#25D366' }}
                >
                  <FaWhatsapp className="h-5 w-5 flex-shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Quiet secondary trust & email line */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#57534E]">
                <a
                  href={buildMailtoUrl(
                    'Free Profile Assessment Request',
                    'Hello Global Pathway Hub,\n\nName:\nDistrict:\nLast Qualification & GPA:\nPreferred Country:\nPhone/WhatsApp:'
                  )}
                  className="inline-flex items-center gap-1.5 text-[#111827] hover:text-[#047857] transition-colors"
                >
                  <FaEnvelope className="h-3.5 w-3.5 text-[#047857]" />
                  <span>{CONTACT_CHANNELS.email}</span>
                </a>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-1.5 text-[#111827] hover:text-[#047857] transition-colors"
                >
                  <FaChalkboardUser className="h-3.5 w-3.5 text-[#047857]" />
                  <span>Teachers: Earn ৳25K–60K/student</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Hero3DGallery />
            </div>
          </div>

          {/* Grounded Proof Metrics Strip */}
          <div className="mt-10 pt-8 border-t border-[#111827]/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_METRICS.map((m) => (
              <div
                key={m.label}
                className="bg-[#FAFAF9] border border-[#111827]/12 rounded-lg p-4 flex flex-col gap-0.5"
              >
                <span className="text-2xl sm:text-3xl font-black text-[#111827] tabular-nums leading-tight">
                  {m.value}
                </span>
                <span className="text-xs font-bold text-[#111827]">{m.label}</span>
                <span className="text-[11px] text-[#57534E]">{m.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-20 space-y-16 md:space-y-24">
        {/* 2. Hairline Interactive 6-Step Admissions Process */}
        <section className="space-y-6" id="process">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
                How Our Direct Process Works
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                Every stage is documented and transparent — from first WhatsApp message to landing abroad.
              </p>
            </div>
            <Link
              href="/contact"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1 flex-shrink-0"
            >
              Start Step 01 Free
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <HairlineProcessDiagram
                activeStep={activeProcessStep}
                onSelectStep={setActiveProcessStep}
              />

              {/* Active step detail card */}
              <div className="bg-white border border-[#111827]/15 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-[#FBBF24] text-[#111827] text-[11px] font-black tabular-nums">
                      STEP {currentStep.step}
                    </span>
                    <span className="text-[11px] font-bold text-[#047857] inline-flex items-center gap-1">
                      <FaClock className="h-3 w-3" />
                      {currentStep.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#111827]">{currentStep.title}</h3>
                  <p className="text-xs font-semibold text-[#047857]">{currentStep.bnTitle}</p>
                  <p className="text-sm text-[#57534E] leading-relaxed">{currentStep.desc}</p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Global Pathway Hub, I want to start Step ${currentStep.step}: ${currentStep.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider text-white border border-[#128C3E] flex-shrink-0 hover:opacity-95 transition-opacity"
                  style={{ background: '#25D366' }}
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {ADMISSIONS_PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeProcessStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveProcessStep(idx)}
                    className={`w-full text-left rounded-lg p-3.5 border transition-all flex items-start gap-3 ${
                      isActive
                        ? 'bg-[#111827] text-white border-[#111827] shadow-sm'
                        : 'bg-white text-[#111827] border-[#111827]/15 hover:border-[#10B981]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg text-xs font-black flex items-center justify-center flex-shrink-0 tabular-nums ${
                        isActive ? 'bg-[#FBBF24] text-[#111827]' : 'bg-[#F5F5F4] text-[#111827]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-black truncate">{item.title}</span>
                        <span
                          className={`text-[10px] font-bold flex-shrink-0 ${
                            isActive ? 'text-[#FBBF24]' : 'text-[#047857]'
                          }`}
                        >
                          {item.duration}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-0.5 line-clamp-1 ${
                          isActive ? 'text-white/80' : 'text-[#57534E]'
                        }`}
                      >
                        {item.bnTitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Study Destinations (8 Countries) */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
              Study Destinations
            </h2>
            <Link
              href="/universities"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1"
            >
              View Directory
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DESTINATIONS.map((dest) => {
              const destWaHref = buildWhatsAppUrl(
                `Hello Global Pathway Hub, share admissions details and total budget for ${dest.name}.`
              );

              return (
                <div
                  key={dest.name}
                  className="bg-white border border-[#111827]/15 hover:border-[#10B981] rounded-lg p-4 flex flex-col justify-between gap-3 transition-all hover:shadow-md"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag country={dest.name} size="md" />
                        <h3 className="text-base font-black text-[#111827]">
                          {dest.name}
                        </h3>
                      </div>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#FBBF24] text-[#111827]">
                        {dest.code}
                      </span>
                    </div>

                    <div className="bg-[#FAFAF9] rounded-lg p-2.5 space-y-1 text-[11px] border border-[#111827]/10 tabular-nums">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#57534E]">Work Visa:</span>
                        <span className="font-bold text-[#111827] text-right">{dest.postStudyWork}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#57534E]">Part-Time:</span>
                        <span className="font-bold text-[#111827] text-right">{dest.partTimeWork}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#57534E]">Tuition:</span>
                        <span className="font-bold text-[#111827] text-right">{dest.tuition}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/universities?country=${encodeURIComponent(dest.name)}`}
                      className="flex-1"
                    >
                      <Button
                        type="button"
                        className="w-full bg-[#111827] hover:bg-[#064E3B] text-white rounded-lg text-xs font-bold h-8"
                      >
                        Explore
                      </Button>
                    </Link>
                    <a
                      href={destWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp about ${dest.name}`}
                      className="inline-flex items-center justify-center rounded-lg h-8 px-2.5 text-white border border-[#128C3E] hover:opacity-90 transition-opacity"
                      style={{ background: '#25D366' }}
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Teacher Partnership Program Spotlight (৳25,000 – ৳60,000 BDT/student) */}
        <section
          className="rounded-2xl bg-[#064E3B] text-white border border-[#10B981]/30 overflow-hidden shadow-sm"
          id="teacher-partners"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FBBF24] text-[#111827] text-[11px] font-black uppercase tracking-wider">
                <FaChalkboardUser className="h-3.5 w-3.5" />
                Bangladesh Educator Partnership
              </span>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                High School &amp; College Teachers: Earn{' '}
                <span className="text-[#FBBF24] tabular-nums">৳25,000 – ৳60,000</span>{' '}
                Per Student
              </h2>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                Guide your SSC, HSC, and college graduates to trusted universities abroad while building respectful extra income alongside your teaching salary. Zero investment — available in all 64 districts of Bangladesh.
              </p>

              <p className="text-sm text-[#10B981] font-semibold">
                বাংলাদেশের যেকোনো স্কুল, কলেজ বা কোচিংয়ের শিক্ষকরা বিনামূল্যে পার্টনার হয়ে প্রতি সফল শিক্ষার্থীতে ২৫,০০০ থেকে ৬০,০০০ টাকা সম্মাননা আয় করতে পারবেন।
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                {[
                  { title: 'Zero Investment', desc: 'Free onboarding, no targets' },
                  { title: 'We Do Filing', desc: 'Offers, scholarships & visas' },
                  { title: 'Bank / bKash / Nagad', desc: 'Written payout confirmation' },
                ].map((b) => (
                  <div
                    key={b.title}
                    className="p-3 rounded-lg bg-white/10 border border-[#10B981]/25"
                  >
                    <p className="font-black text-[#FBBF24]">{b.title}</p>
                    <p className="text-white/75 mt-0.5">{b.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/partners">
                  <button
                    type="button"
                    className="relative overflow-hidden h-11 px-5 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Join as Teacher Partner</span>
                    <FaArrowRight className="h-3 w-3" />
                  </button>
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Global Pathway Hub, I am a teacher/educator and want details about the 25K-60K BDT Teacher Partnership Program.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-lg text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 border border-[#128C3E] hover:opacity-95 transition-opacity"
                  style={{ background: '#25D366' }}
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>Partner WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Interactive Teacher Earnings Calculator */}
            <div className="lg:col-span-5 bg-[#064E3B] p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#10B981]/25 flex flex-col justify-center space-y-5">
              <div>
                <h3 className="text-base font-black text-white">
                  Teacher Income Estimator
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Estimate extra annual income from referring students.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-white/80">Successful Students / Year</span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#FBBF24] text-[#111827] font-black tabular-nums">
                    {calcStudents} {calcStudents === 1 ? 'Student' : 'Students'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={calcStudents}
                  onChange={(e) => setCalcStudents(Number(e.target.value))}
                  aria-label="Number of referred students per year"
                  className="w-full accent-[#FBBF24] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/50 tabular-nums">
                  <span>1 student</span>
                  <span>10 students</span>
                  <span>20 students</span>
                </div>
              </div>

              <div className="rounded-lg bg-white/10 border border-[#FBBF24]/40 p-5 text-center space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                  Estimated Extra Income
                </p>
                <p className="text-2xl sm:text-3xl font-black text-[#FBBF24] tabular-nums">
                  ৳{minTotalBdt.toLocaleString()} – ৳{maxTotalBdt.toLocaleString()}
                </p>
                <p className="text-[11px] text-white/70">
                  Paid via Bank Transfer, bKash, or Nagad after visa &amp; enrollment.
                </p>
              </div>

              <a
                href={buildMailtoUrl(
                  'Teacher Partnership Registration — Global Pathway Hub',
                  `Hello Global Pathway Hub,\n\nI am interested in the Teacher Partnership Program.\nTeacher Name:\nSchool / College Name:\nDistrict:\nEstimated Students/Year: ${calcStudents}\nPhone / WhatsApp:`
                )}
                className="w-full h-10 rounded-lg border border-[#10B981]/45 text-white hover:bg-[#10B981] hover:text-[#111827] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FaEnvelope className="h-3.5 w-3.5" />
                <span>Apply via Email</span>
              </a>
            </div>
          </div>
        </section>

        {/* 5. All-Bangladesh Network Coverage (Hairline Interactive 8-Division Map) */}
        <section className="space-y-6" id="bangladesh">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
                Serving Every Corner of Bangladesh
              </h2>
              <p className="text-sm text-[#57534E] mt-1">
                In-person at Dhaka HQ plus full digital admissions &amp; teacher partner support across all 8 divisions and 64 districts.
              </p>
            </div>
            <Link
              href="/bangladesh"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1 flex-shrink-0"
            >
              Browse All 64 Districts
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6">
              <HairlineBangladeshMap
                selectedSlug={selectedDivisionSlug}
                onSelectDivision={setSelectedDivisionSlug}
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              {/* Division selector pills */}
              <div className="flex flex-wrap gap-2">
                {BANGLADESH_DIVISIONS.map((div) => {
                  const active = div.slug === selectedDivisionSlug;
                  return (
                    <button
                      key={div.slug}
                      type="button"
                      onClick={() => setSelectedDivisionSlug(div.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-[#111827] text-[#FBBF24] border-[#111827]'
                          : 'bg-white text-[#111827] border-[#111827]/15 hover:border-[#10B981]'
                      }`}
                    >
                      {div.name} ({div.districtCount})
                    </button>
                  );
                })}
              </div>

              {/* Selected division details */}
              <div className="bg-white border border-[#111827]/15 rounded-lg p-5 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-black text-[#111827]">
                      {selectedDivision.name} Division · {selectedDivision.bnName}
                    </h3>
                    <span className="px-2 py-0.5 rounded-lg bg-[#10B981]/20 text-[#047857] text-[10px] font-black uppercase">
                      {selectedDivision.districtCount} Districts
                    </span>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {selectedDivision.summary}
                  </p>
                  <p className="text-xs font-medium text-[#047857]">
                    {selectedDivision.bnSummary}
                  </p>
                </div>

                {/* Districts in this division */}
                <div className="flex flex-wrap gap-1.5">
                  {divisionDistricts.map((dist) => (
                    <Link
                      key={dist.slug}
                      href={`/bangladesh/${dist.slug}`}
                      className="px-2.5 py-1 rounded-lg bg-[#FAFAF9] border border-[#111827]/12 hover:border-[#10B981] hover:bg-[#10B981]/10 text-[11px] font-bold text-[#111827] transition-colors inline-flex items-center gap-1"
                    >
                      <FaLocationDot className="h-2.5 w-2.5 text-[#047857]" />
                      <span>{dist.name}</span>
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-[#111827]/10">
                  <Link href={`/bangladesh/${selectedDivision.slug}`}>
                    <Button className="bg-[#111827] hover:bg-[#064E3B] text-white rounded-lg text-xs font-bold h-9 px-4 gap-1.5">
                      <span>Open {selectedDivision.name} Guide</span>
                      <FaArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Global Pathway Hub, I am contacting from ${selectedDivision.name} Division, Bangladesh.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-xs font-bold text-white border border-[#128C3E]"
                    style={{ background: '#25D366' }}
                  >
                    <FaWhatsapp className="h-3.5 w-3.5" />
                    <span>WhatsApp ({selectedDivision.name})</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Cost & Work Rights Comparison */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
              Cost &amp; Work Rights Comparison
            </h2>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { key: 'all', label: 'All (8)' },
                { key: 'low-tuition', label: 'Low Tuition' },
                { key: 'work-visa', label: 'Long Post-Study Visa' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelectedBudgetFilter(tab.key as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    selectedBudgetFilter === tab.key
                      ? 'bg-[#111827] text-[#FBBF24] border-[#111827]'
                      : 'bg-white text-[#111827] border-[#111827]/15 hover:border-[#10B981]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto bg-white border border-[#111827]/15 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#111827] text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 font-black">Country</th>
                  <th className="py-3 px-4 font-black">Annual Tuition</th>
                  <th className="py-3 px-4 font-black">Living Cost</th>
                  <th className="py-3 px-4 font-black">Part-Time Cap</th>
                  <th className="py-3 px-4 font-black">Post-Study Visa</th>
                  <th className="py-3 px-4 font-black text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111827]/10 text-xs tabular-nums">
                {comparedDestinations.map((dest) => (
                  <tr key={dest.code} className="hover:bg-[#FAFAF9] transition-colors">
                    <td className="py-3 px-4 font-black text-[#111827]">
                      <div className="flex items-center gap-2">
                        <CountryFlag country={dest.name} size="sm" />
                        <span>{dest.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#111827]">{dest.tuition}</td>
                    <td className="py-3 px-4 text-[#57534E]">{dest.living}</td>
                    <td className="py-3 px-4 text-[#57534E]">{dest.partTimeWork}</td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-0.5 rounded-lg bg-[#10B981]/15 text-[#047857] font-bold">
                        {dest.postStudyWork}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/universities?country=${encodeURIComponent(dest.name)}`}
                        className="font-black text-[#111827] hover:text-[#047857] inline-flex items-center gap-1"
                      >
                        Browse
                        <FaArrowRight className="h-2.5 w-2.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Partner Universities */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
              Partner Universities
            </h2>
            <Link
              href="/universities"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1"
            >
              See All
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredUnis.map((uni) => {
              const uniId = uni._id || uni.id;
              const isCopied = copiedUniId === uniId;
              const waHref = buildWhatsAppUrl(
                `Hello Global Pathway Hub, share details for ${uni.name} (${SITE_URL}/universities/${encodeURIComponent(uniId)}).`
              );

              return (
                <div
                  key={uniId}
                  className="bg-white border border-[#111827]/15 hover:border-[#10B981] rounded-lg p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    {uni.logo ? (
                      <img
                        src={uni.logo}
                        alt={uni.name}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 object-contain rounded-lg bg-[#FAFAF9] p-1 border border-[#111827]/12 flex-shrink-0"
                      />
                    ) : (
                      <UniversityInitialsBadge name={uni.name} />
                    )}
                    <div className="min-w-0">
                      <Link
                        href={`/universities/${encodeURIComponent(uniId)}`}
                        className="text-base font-black text-[#111827] hover:text-[#047857] line-clamp-2 leading-tight block"
                      >
                        {uni.name}
                      </Link>
                      <p className="text-xs text-[#57534E] mt-1 truncate">
                        {[uni.location, uni.country].filter(Boolean).join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link href={`/universities/${encodeURIComponent(uniId)}`} className="flex-1">
                      <Button className="w-full bg-[#111827] hover:bg-[#064E3B] text-white rounded-lg text-xs font-bold h-8">
                        View Details
                      </Button>
                    </Link>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={(e) => handleCopyUniversity(e, uni)}
                      className="rounded-lg border-[#111827]/20 text-[#111827] hover:bg-[#F5F5F4] h-8 px-2.5"
                      title="Copy details for WhatsApp"
                    >
                      {isCopied ? (
                        <FaCheck className="h-3.5 w-3.5 text-[#047857]" />
                      ) : (
                        <FaCopy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp about ${uni.name}`}
                      className="inline-flex items-center justify-center rounded-lg h-8 px-2.5 text-white border border-[#128C3E]"
                      style={{ background: '#25D366' }}
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Student Survival & Reality Guides (Bangla + English) */}
        {initialGuides.length > 0 && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
                  Student Survival Guides
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Honest tuition, housing, and part-time job guides in Bangla &amp; English.
                </p>
              </div>
              <Link
                href="/guide"
                className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1 flex-shrink-0"
              >
                All Guides
                <FaArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {initialGuides.map((guide) => {
                const bn = isBanglaGuide(guide);
                return (
                  <Link
                    key={guide.id}
                    href={`/guide/${encodeURIComponent(guide.slug)}`}
                    className="group bg-white border border-[#111827]/15 hover:border-[#10B981] rounded-lg overflow-hidden flex flex-col justify-between transition-all hover:shadow-md"
                  >
                    <div>
                      <div className="relative h-36 w-full bg-[#F5F5F4] overflow-hidden">
                        {guide.coverImage ? (
                          <img
                            src={guide.coverImage}
                            alt={guide.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#111827] flex items-center justify-center p-4 text-center">
                            <span className="text-xs font-black text-[#FBBF24] uppercase tracking-wider">
                              {guide.country || 'Study Abroad'}
                            </span>
                          </div>
                        )}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#111827] text-white">
                            {guide.country || 'Global'}
                          </span>
                          {bn && (
                            <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-[#FBBF24] text-[#111827]">
                              বাংলা
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <h3 className="text-sm font-black text-[#111827] group-hover:text-[#047857] line-clamp-2 leading-snug">
                          {guide.title}
                        </h3>
                        <p className="text-xs text-[#57534E] line-clamp-2 leading-relaxed">
                          {guide.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-3.5 pt-2 flex items-center justify-between text-[11px] font-bold text-[#111827] border-t border-[#111827]/10">
                      <span className="text-[#57534E]">{guide.readTime || '5 min read'}</span>
                      <span className="inline-flex items-center gap-1 text-[#047857]">
                        Read
                        <FaArrowRight className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 9. Verified Advisory Team */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
                Direct Leadership &amp; Accountability
              </h2>
              <p className="text-sm text-[#57534E] mt-1 inline-flex items-center gap-1.5">
                <FaShieldHalved className="h-3.5 w-3.5 text-[#047857]" />
                <span>Speak directly with our directors at Mirpur-10, Dhaka — no call-center middlemen.</span>
              </p>
            </div>
            <Link
              href="/about"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1 flex-shrink-0"
            >
              About Us
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_LIST.map((member) => (
              <div
                key={member.slug}
                className="bg-white border border-[#111827]/15 hover:border-[#10B981] rounded-lg p-5 flex flex-col justify-between gap-4 transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <Link href={`/profile/${member.slug}`} className="flex-shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 rounded-lg object-cover object-top border border-[#111827]/15"
                    />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/profile/${member.slug}`}
                      className="text-base font-black text-[#111827] hover:text-[#047857] block truncate"
                    >
                      {member.name}
                    </Link>
                    <p className="text-xs font-bold text-[#047857] uppercase tracking-wider">
                      {member.role}
                    </p>
                    <a
                      href={`mailto:${member.email}`}
                      className="text-[11px] text-[#57534E] hover:text-[#111827] truncate block mt-0.5"
                    >
                      {member.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`https://api.whatsapp.com/send?phone=${member.whatsapp}&text=${encodeURIComponent(`Hello ${member.name}, I would like to discuss studying abroad with Global Pathway Hub.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      className="w-full text-white rounded-lg text-xs font-bold h-8 border border-[#128C3E]"
                      style={{ background: '#25D366' }}
                    >
                      <FaWhatsapp className="h-3.5 w-3.5 mr-1.5" />
                      WhatsApp
                    </Button>
                  </a>
                  <a href={`mailto:${member.email}`} className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full border-[#111827]/20 text-[#111827] hover:bg-[#F5F5F4] rounded-lg text-xs font-bold h-8"
                    >
                      <FaEnvelope className="h-3.5 w-3.5 mr-1.5" />
                      Email
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. FAQ Accordion (Students & Teacher Partners) */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3 border-b border-[#111827]/15 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827]">
              Common Questions
            </h2>
            <Link
              href="/support"
              className="text-xs font-black uppercase tracking-wider text-[#111827] hover:text-[#047857] inline-flex items-center gap-1"
            >
              Support Center
              <FaArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#111827]/15 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-black text-[#111827]">{item.q}</span>
                    <FaChevronDown
                      className={`h-3.5 w-3.5 text-[#047857] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#111827]/10 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 11. High-Converting Final CTA */}
        <section className="bg-[#064E3B] text-white rounded-2xl p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-[#10B981]/30">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Ready to Start Your Application — or Partner as a Teacher?
            </h2>
            <p className="text-sm text-white/80">
              Instant answers on WhatsApp ({CONTACT_CHANNELS.phoneDisplay}) or email ({CONTACT_CHANNELS.email}).
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href={buildWhatsAppUrl(
                'Hello Global Pathway Hub, I am ready to discuss studying abroad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg text-xs font-black uppercase tracking-wider h-11 px-5 inline-flex items-center gap-2 text-white border border-[#128C3E] animate-heartbeat"
              style={{ background: '#25D366' }}
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp Now
            </a>
            <a
              href={buildMailtoUrl(
                'Study Abroad Inquiry — Global Pathway Hub',
                'Hello Global Pathway Hub,\n\nI want free admissions counseling.'
              )}
              className="rounded-lg text-xs font-black uppercase tracking-wider h-11 px-5 inline-flex items-center gap-2 bg-white text-[#111827] hover:bg-[#F5F5F4] transition-colors"
            >
              <FaEnvelope className="h-3.5 w-3.5" />
              Email Us
            </a>
            <Link href="/contact">
              <button
                type="button"
                className="relative overflow-hidden rounded-lg text-xs font-black uppercase tracking-wider h-11 px-5 inline-flex items-center bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] border border-[#111827]/15 shadow-md"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 animate-shine"
                  style={{
                    background:
                      'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
                    width: '55%',
                  }}
                />
                Free Consultation
              </button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
