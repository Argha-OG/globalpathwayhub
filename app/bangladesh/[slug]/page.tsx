import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  FaArrowRight,
  FaChalkboardUser,
  FaEnvelope,
  FaLocationDot,
  FaWhatsapp,
} from 'react-icons/fa6';
import {
  BANGLADESH_DISTRICTS,
  BANGLADESH_DIVISIONS,
  getDistrictBySlug,
  getDistrictsByDivision,
  getDivisionBySlug,
} from '@/lib/bangladesh';
import { DESTINATIONS } from '@/lib/destinations';
import {
  ADMISSIONS_PROCESS_STEPS,
  CONTACT_CHANNELS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '@/lib/partner-program';
import { SITE_URL, getBangladeshAreaSchema, getBreadcrumbSchema, getFaqSchema } from '@/lib/seo';
import CountryFlag from '@/components/CountryFlag';
import JsonLd from '@/components/JsonLd';

export const revalidate = 86400;

export async function generateStaticParams() {
  const uniqueSlugs = new Set<string>([
    ...BANGLADESH_DIVISIONS.map((d) => d.slug),
    ...BANGLADESH_DISTRICTS.map((d) => d.slug),
  ]);
  return Array.from(uniqueSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const dist = getDistrictBySlug(params.slug);
  const div = getDivisionBySlug(params.slug);
  if (!dist && !div) return { title: 'Area Not Found' };

  const placeName = dist ? dist.name : `${div!.name} Division`;
  const bnName = dist ? dist.bnName : div!.bnName;
  const divisionName = dist ? dist.division : div!.name;
  const canonical = `${SITE_URL}/bangladesh/${params.slug}`;

  return {
    title: `Study Abroad from ${placeName} (${bnName}) | Zero-Fee Admissions & Teacher Partner`,
    description: `Direct study abroad counseling for students in ${placeName}, ${divisionName}, Bangladesh. Apply to Malaysia, UK, Canada, Australia, Germany & France with zero service fee. Local school & college teachers can earn ৳25,000–৳60,000 BDT per student.`,
    keywords: [
      `study abroad from ${placeName}`,
      `study abroad consultancy ${placeName}`,
      `student visa agency ${placeName}`,
      `${bnName} থেকে বিদেশে পড়াশোনা`,
      `teacher partner program ${placeName}`,
      `${divisionName} division study abroad`,
    ],
    alternates: { canonical },
    openGraph: {
      title: `Study Abroad from ${placeName} | Global Pathway Hub`,
      description: `Free admissions & visa advisory for ${placeName} (${bnName}) + ৳25K–60K BDT educator partner program.`,
      url: canonical,
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
  };
}

export default function BangladeshAreaPage({ params }: { params: { slug: string } }) {
  const dist = getDistrictBySlug(params.slug);
  const div = getDivisionBySlug(params.slug);

  if (!dist && !div) notFound();

  const isDivisionOnly = !dist && Boolean(div);
  const placeName = dist ? dist.name : `${div!.name} Division`;
  const bnName = dist ? dist.bnName : div!.bnName;
  const divisionName = dist ? dist.division : div!.name;
  const divisionSlug = dist ? dist.divisionSlug : div!.slug;
  const parentDiv = getDivisionBySlug(divisionSlug)!;
  const siblings = getDistrictsByDivision(divisionSlug);
  const localHighlights = dist ? dist.localHubs : parentDiv.majorInstitutions;

  const faqs = [
    {
      question: `How can students from ${placeName} apply to study abroad with Global Pathway Hub?`,
      answer: `Students in ${placeName} (${bnName}) can message our Dhaka headquarters directly on WhatsApp (+880 1410-555054) or email (${CONTACT_CHANNELS.email}) for a free profile check, university shortlist, scholarship screening, offer letter, and visa preparation — with zero service charge.`,
    },
    {
      question: `Is there a branch or online desk serving ${placeName}, ${divisionName}?`,
      answer: `Yes. Our Mirpur-10 Dhaka head office provides in-person counseling, while students and teachers across ${placeName} and all ${parentDiv.districtCount} districts of ${divisionName} Division receive full end-to-end digital processing via WhatsApp, Email, and phone.`,
    },
    {
      question: `How can high school and college teachers in ${placeName} earn 25,000–60,000 BDT per student?`,
      answer: `Educators at schools, colleges, madrasahs, and coaching centers in ${placeName} can register free at globalpathwayhub.com/partners. When you refer a student who successfully enrolls abroad, you earn 25,000 BDT to 60,000 BDT via Bank Transfer, bKash, or Nagad.`,
    },
  ];

  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Bangladesh', url: '/bangladesh' },
    { name: placeName, url: `/bangladesh/${params.slug}` },
  ]);
  const areaSchema = getBangladeshAreaSchema({
    name: placeName,
    division: divisionName,
    slug: params.slug,
    bnName,
  });
  const faqSchema = getFaqSchema(faqs);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12 text-[#111827]">
      <JsonLd data={breadcrumb} />
      <JsonLd data={areaSchema} />
      <JsonLd data={faqSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-[#57534E] flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-[#111827]">Home</Link>
        <span>/</span>
        <Link href="/bangladesh" className="hover:text-[#111827]">Bangladesh</Link>
        <span>/</span>
        <span className="text-[#111827] font-black">{placeName}</span>
      </nav>

      {/* Local Hero */}
      <section className="bg-white border border-[#111827]/15 rounded-lg p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FBBF24] text-[#111827] text-[11px] font-black uppercase tracking-wider">
            <FaLocationDot className="h-3 w-3" />
            {divisionName} Division · {bnName}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#10B981]/15 text-[#047857] text-[11px] font-black uppercase tracking-wider">
            ৳0 Student Counseling Fee
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight gradient-title leading-tight">
          Study Abroad from {placeName} ({bnName})
        </h1>

        <p className="text-sm sm:text-base text-[#57534E] max-w-3xl leading-relaxed">
          {isDivisionOnly
            ? div!.summary
            : `Trusted direct university admissions and student visa guidance for students across ${placeName} (${dist!.regionHint}) in ${divisionName} Division. Compare real tuition fees, claim scholarships, and apply online with zero agency fee.`}
        </p>

        <p className="text-sm font-semibold text-[#047857]">
          {bnName} থেকে মালয়েশিয়া, যুক্তরাজ্য, কানাডা, অস্ট্রেলিয়া, জার্মানি ও ফ্রান্সে উচ্চশিক্ষার বিনামূল্যে পরামর্শ এবং সরাসরি বিশ্ববিদ্যালয়ে ভর্তির সহায়তা।
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={buildWhatsAppUrl(
              `Hello Global Pathway Hub, I am a student from ${placeName}, ${divisionName}. I want free study abroad counseling.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-lg text-white font-black text-xs uppercase tracking-wider inline-flex items-center gap-2 border border-[#128C3E] animate-heartbeat"
            style={{ background: '#25D366' }}
          >
            <FaWhatsapp className="h-4 w-4" />
            <span>WhatsApp ({placeName} Desk)</span>
          </a>
          <a
            href={buildMailtoUrl(
              `Study Abroad Inquiry from ${placeName}, Bangladesh`,
              `Hello Global Pathway Hub,\n\nDistrict: ${placeName} (${divisionName})\nStudent Name:\nQualification & GPA:\nPreferred Country:\nPhone / WhatsApp:`
            )}
            className="h-11 px-5 rounded-lg bg-[#111827] hover:bg-[#064E3B] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2"
          >
            <FaEnvelope className="h-3.5 w-3.5 text-[#FBBF24]" />
            <span>Email Counseling</span>
          </a>
          <Link href="/universities">
            <button
              type="button"
              className="h-11 px-5 rounded-lg bg-[#F5F5F4] hover:bg-[#10B981]/25 text-[#111827] font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 border border-[#111827]/15"
            >
              <span>Browse Universities</span>
              <FaArrowRight className="h-3 w-3" />
            </button>
          </Link>
        </div>

        {/* Local Hubs */}
        <div className="pt-3 border-t border-[#111827]/10 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#57534E]">Serving nearby areas:</span>
          {localHighlights.map((hub) => (
            <span
              key={hub}
              className="px-2.5 py-1 rounded-lg bg-[#FAFAF9] border border-[#111827]/12 font-semibold text-[#111827]"
            >
              {hub}
            </span>
          ))}
        </div>
      </section>

      {/* Teacher Partner Callout for this district */}
      <section className="bg-[#064E3B] text-white rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-[#10B981]/30">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[#FBBF24] text-xs font-black uppercase tracking-wider">
            <FaChalkboardUser className="h-4 w-4" />
            For High School &amp; College Teachers in {placeName}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            Earn <span className="text-[#FBBF24] tabular-nums">৳25,000 – ৳60,000</span> Per Student from {placeName}
          </h2>
          <p className="text-sm text-white/85">
            {bnName} জেলার স্কুল, কলেজ ও কোচিংয়ের শিক্ষকরা বিনামূল্যে আমাদের পার্টনার হয়ে প্রতি সফল শিক্ষার্থীতে ২৫,০০০–৬০,০০০ টাকা সম্মাননা আয় করতে পারেন।
          </p>
        </div>
        <div className="flex flex-wrap gap-3 flex-shrink-0">
          <Link href="/partners">
            <button
              type="button"
              className="h-11 px-5 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] font-black text-xs uppercase tracking-wider inline-flex items-center gap-2"
            >
              <span>Become a Partner</span>
              <FaArrowRight className="h-3.5 w-3.5" />
            </button>
          </Link>
        </div>
      </section>

      {/* 6-Step Process */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-[#111827]">
          6-Step Application Process for {placeName} Students
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADMISSIONS_PROCESS_STEPS.map((s) => (
            <div key={s.step} className="bg-white border border-[#111827]/15 rounded-lg p-5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-lg bg-[#111827] text-[#FBBF24] text-[11px] font-black tabular-nums">
                  {s.step}
                </span>
                <span className="text-[11px] font-bold text-[#047857]">{s.duration}</span>
              </div>
              <h3 className="text-base font-black text-[#111827]">{s.title}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-[#111827]">
          Popular Study Destinations from {placeName}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DESTINATIONS.map((d) => (
            <Link
              key={d.code}
              href={`/universities?country=${encodeURIComponent(d.name)}`}
              className="bg-white border border-[#111827]/15 hover:border-[#10B981] rounded-lg p-4 space-y-2 transition-colors"
            >
              <div className="flex items-center gap-2">
                <CountryFlag country={d.name} size="sm" />
                <span className="font-black text-sm text-[#111827]">{d.name}</span>
              </div>
              <p className="text-xs text-[#57534E] tabular-nums">{d.tuition}</p>
              <p className="text-[11px] font-bold text-[#047857]">{d.postStudyWork}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-[#111827]">
          Frequently Asked Questions — {placeName}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((f) => (
            <div key={f.question} className="bg-white border border-[#111827]/15 rounded-lg p-5 space-y-2">
              <h3 className="text-sm font-black text-[#111827]">{f.question}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sibling Districts in Division */}
      <section className="bg-[#FAFAF9] border border-[#111827]/12 rounded-lg p-5 space-y-3">
        <h2 className="text-sm font-black uppercase tracking-wider text-[#111827]">
          Other Districts in {divisionName} Division
        </h2>
        <div className="flex flex-wrap gap-2">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={`/bangladesh/${s.slug}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                s.slug === params.slug
                  ? 'bg-[#111827] text-[#FBBF24] border-[#111827]'
                  : 'bg-white text-[#111827] border-[#111827]/15 hover:border-[#10B981]'
              }`}
            >
              {s.name} ({s.bnName})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
