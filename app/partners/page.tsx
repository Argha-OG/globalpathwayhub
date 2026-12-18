import React from 'react';
import type { Metadata } from 'next';
import PartnersClient from '@/components/PartnersClient';
import JsonLd from '@/components/JsonLd';
import {
  SITE_URL,
  getBreadcrumbSchema,
  getFaqSchema,
  getHowToSchema,
  getTeacherPartnerServiceSchema,
} from '@/lib/seo';
import { TEACHER_PARTNER_FAQS, TEACHER_PARTNER_STEPS } from '@/lib/partner-program';

export const metadata: Metadata = {
  title: 'Teacher Partnership Program Bangladesh | Earn ৳25,000–৳60,000 Per Student',
  description:
    'High school, college, madrasah, and coaching teachers across all 64 districts of Bangladesh can partner free with Global Pathway Hub and earn 25,000 BDT to 60,000 BDT per successfully enrolled student.',
  keywords: [
    'teacher partnership Bangladesh',
    'earn extra income teacher Bangladesh',
    'study abroad referral commission Bangladesh',
    'college teacher partner program',
    'high school teacher earn 25000 60000 BDT',
    'শিক্ষক পার্টনারশিপ বিদেশে পড়াশোনা',
    'Global Pathway Hub partner',
  ],
  alternates: { canonical: `${SITE_URL}/partners` },
  openGraph: {
    title: 'Teacher Partners: Earn ৳25,000–৳60,000 Per Student | Global Pathway Hub',
    description:
      'Zero-investment partnership for high school & college teachers in all 64 districts of Bangladesh.',
    url: `${SITE_URL}/partners`,
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function PartnersPage() {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Teacher Partners', url: '/partners' },
  ]);
  const serviceSchema = getTeacherPartnerServiceSchema();
  const faqSchema = getFaqSchema(TEACHER_PARTNER_FAQS);
  const howToSchema = getHowToSchema(
    'How High School & College Teachers Earn 25,000–60,000 BDT Per Student',
    'Step-by-step free educator partnership onboarding across Bangladesh.',
    TEACHER_PARTNER_STEPS.map((s) => ({ name: s.title, text: s.desc }))
  );

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={howToSchema} />
      <PartnersClient />
    </>
  );
}
