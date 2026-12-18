import React from 'react';
import HomeClient from '@/components/HomeClient';
import JsonLd from '@/components/JsonLd';
import { getCachedFeaturedUniversities, getCachedPublishedGuides } from '@/lib/public-data';
import {
  getHowToSchema,
  getFaqSchema,
  getTeacherPartnerServiceSchema,
} from '@/lib/seo';
import { ADMISSIONS_PROCESS_STEPS, TEACHER_PARTNER_FAQS } from '@/lib/partner-program';

export const revalidate = 60;

const HOME_SCHEMA_FAQS = [
  {
    question: 'Is admissions counseling really free for Bangladeshi students?',
    answer:
      'Yes. Profile assessment, university shortlisting, scholarship screening, and direct partner portal submissions carry zero service charge from Global Pathway Hub.',
  },
  {
    question: 'Which study abroad destinations are best on a tight budget from Bangladesh?',
    answer:
      'Germany (near-zero public tuition), Malaysia ($4,500–$9,000/yr tuition with low living cost), and France (subsidized tuition plus CAF housing allowance) offer the strongest ROI.',
  },
  {
    question: 'How long does a university offer letter take?',
    answer:
      'Conditional or unconditional offer letters typically issue in 1 to 4 weeks depending on the country and intake once transcripts and English scores are ready.',
  },
  ...TEACHER_PARTNER_FAQS.slice(0, 2),
];

export default async function HomePage() {
  const [featuredUnis, guides] = await Promise.all([
    getCachedFeaturedUniversities(6),
    getCachedPublishedGuides(),
  ]);

  const howToSchema = getHowToSchema(
    'How to Study Abroad from Bangladesh with Global Pathway Hub',
    'Step-by-step zero-fee university admissions and visa process serving all 64 districts of Bangladesh.',
    ADMISSIONS_PROCESS_STEPS.map((s) => ({
      name: s.title,
      text: s.desc,
    }))
  );
  const faqSchema = getFaqSchema(HOME_SCHEMA_FAQS);
  const teacherServiceSchema = getTeacherPartnerServiceSchema();

  return (
    <>
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={teacherServiceSchema} />
      <HomeClient
        initialFeaturedUnis={featuredUnis}
        initialGuides={guides.slice(0, 4)}
      />
    </>
  );
}
