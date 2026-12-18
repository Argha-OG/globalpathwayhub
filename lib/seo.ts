import { TEAM_LIST } from '@/lib/team';
import { BANGLADESH_DIVISIONS } from '@/lib/bangladesh';

export const SITE_URL = 'https://globalpathwayhub.com';
export const SITE_NAME = 'Global Pathway Hub';

export const SOCIAL_PROFILES = [
  'https://www.facebook.com/GlobalPathwayHub',
  'https://www.instagram.com/globalpathwayhub',
  'https://www.linkedin.com/company/GlobalPathwayHub',
  'https://x.com/GlobalPathwayHub',
];

/**
 * Generates Schema.org EducationalOrganization structured data
 * covering all 8 divisions & 64 districts of Bangladesh.
 */
export function getEducationalOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['GlobalPathwayHub', 'Global Pathway Hub Bangladesh'],
    legalName: 'Global Pathway Hub Education Advisory Ltd.',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/globalpathwayhub-logo.png`,
      caption: 'Global Pathway Hub Official Logo',
    },
    image: `${SITE_URL}/og-image.png`,
    description:
      'Zero-fee international higher education advisory serving students across all 64 districts of Bangladesh for admissions in Malaysia, Canada, Australia, the UK, France, the USA, Germany, and Ireland. Also operates the Bangladesh Educator Partnership Program where high school and college teachers earn 25,000 BDT to 60,000 BDT per successfully enrolled student.',
    telephone: '+880 1410-555054',
    email: 'support@globalpathwayhub.com',
    sameAs: SOCIAL_PROFILES,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6-A, Jass Nibash, Section-10, Block-B, Road Avenue-1, Plot-5, Mirpur-10',
      addressLocality: 'Mirpur, Dhaka',
      addressRegion: 'Dhaka Division',
      postalCode: '1216',
      addressCountry: 'BD',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.809391,
      longitude: 90.368409,
    },
    areaServed: [
      { '@type': 'Country', name: 'Bangladesh' },
      ...BANGLADESH_DIVISIONS.map((d) => ({
        '@type': 'AdministrativeArea',
        name: `${d.name} Division, Bangladesh`,
      })),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+880 1410-555054',
        contactType: 'admissions & teacher partnerships (Abu Siam Khan, Founder & CEO)',
        email: 'ceo@globalpathwayhub.com',
        areaServed: ['BD', 'MY', 'CA', 'AU', 'GB', 'FR', 'US', 'DE', 'IE'],
        availableLanguage: ['English', 'Bengali'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+880 1999-389199',
        contactType: 'technical & admissions counseling (Argha Biswas, CTO)',
        email: 'cto@globalpathwayhub.com',
        areaServed: ['BD', 'MY', 'CA', 'AU', 'GB', 'FR', 'US', 'DE', 'IE'],
        availableLanguage: ['English', 'Bengali'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+60 17-536 0551',
        contactType: 'marketing & Malaysia operations (Shahriar Hassan, Head of Marketing)',
        email: 'hmm@globalpathwayhub.com',
        areaServed: ['BD', 'MY', 'CA', 'AU', 'GB', 'FR', 'US', 'DE', 'IE'],
        availableLanguage: ['English', 'Malay', 'Bengali'],
      },
    ],
    founder: TEAM_LIST.map((m) => ({
      '@type': 'Person',
      name: m.name,
      jobTitle: m.fullRole,
      email: m.email,
      url: `${SITE_URL}/profile/${m.slug}`,
      image: `${SITE_URL}${m.image}`,
    })),
    knowsAbout: [
      'Study Abroad from Bangladesh',
      'Zero-Fee University Admissions',
      'Teacher Partnership Program Bangladesh (25,000 to 60,000 BDT)',
      'Student Visa Filing (EMGS, CAS, PAL, Subclass 500, F-1)',
      'Scholarship Screening & Tuition Waivers',
      'Bangladesh 64 Districts Education Advisory',
    ],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: 'GlobalPathwayHub',
    inLanguage: ['en', 'bn'],
    description:
      'Direct study abroad admissions for students across all 64 districts of Bangladesh and educator partnerships paying ৳25,000–৳60,000 BDT per student.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/universities?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function getHowToSchema(
  name: string,
  description: string,
  steps: Array<{ name: string; text: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function getTeacherPartnerServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Global Pathway Hub Teacher Partnership Program (Bangladesh)',
    serviceType: 'Education Referral & Educator Partnership Program',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'Bangladesh' },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'teacher',
    },
    description:
      'High school, college, madrasah, and coaching center teachers across all 64 districts of Bangladesh earn 25,000 BDT to 60,000 BDT per successfully enrolled student by referring study abroad aspirants with zero investment.',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BDT',
      lowPrice: 25000,
      highPrice: 60000,
      offerCount: 8,
      description: 'Per-student partner honorarium paid via Bank Transfer, bKash, or Nagad.',
      url: `${SITE_URL}/partners`,
    },
  };
}

export function getBangladeshAreaSchema(area: {
  name: string;
  division: string;
  slug: string;
  bnName: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Study Abroad Advisory — ${area.name} (${area.bnName}), ${area.division}, Bangladesh`,
    serviceType: 'International University Admissions & Visa Counseling',
    provider: { '@id': `${SITE_URL}/#organization` },
    url: `${SITE_URL}/bangladesh/${area.slug}`,
    areaServed: {
      '@type': 'City',
      name: `${area.name}, ${area.division}, Bangladesh`,
    },
    description: `Zero-fee study abroad counseling for students in ${area.name} (${area.bnName}) plus educator partnerships paying ৳25,000–৳60,000 BDT per successful student.`,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'BDT',
      description: 'Free student counseling and direct university application submission.',
    },
  };
}

export function getPersonProfileSchema(slug: string) {
  const member = TEAM_LIST.find((m) => m.slug === slug);
  if (!member) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_URL}/profile/${member.slug}#person`,
      name: member.name,
      jobTitle: member.fullRole,
      worksFor: { '@id': `${SITE_URL}/#organization` },
      email: member.email,
      telephone: member.phone,
      image: `${SITE_URL}${member.image}`,
      description: member.headline,
      alumniOf: member.education,
      knowsAbout: member.expertise,
      url: `${SITE_URL}/profile/${member.slug}`,
      sameAs: SOCIAL_PROFILES,
    },
  };
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getCollegeOrUniversitySchema(uni: {
  name: string;
  country?: string;
  city?: string;
  website?: string;
  description?: string;
  slug?: string;
  id?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: uni.name,
    url: uni.website || `${SITE_URL}/universities/${uni.id || uni.slug}`,
    description:
      uni.description ||
      `Accredited higher education institution in ${uni.country || 'worldwide'}. Discover admissions and programs via Global Pathway Hub.`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: uni.city || undefined,
      addressCountry: uni.country || undefined,
    },
  };
}

export function getCourseSchema(course: {
  id?: string;
  name: string;
  university_name?: string;
  level?: string;
  duration?: string;
  fee?: number | string;
  currency?: string;
  description?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description:
      course.description ||
      `${course.level || 'Degree'} program in ${course.name} offered at ${course.university_name || 'Partner University'}.`,
    educationalLevel: course.level || 'Higher Education',
    timeRequired: course.duration || undefined,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: course.university_name || 'Accredited Partner University',
    },
    offers: course.fee
      ? {
          '@type': 'Offer',
          price: course.fee,
          priceCurrency: course.currency || 'USD',
          category: 'Tuition Fee',
          url: `${SITE_URL}/courses/${course.id}`,
        }
      : undefined,
  };
}
