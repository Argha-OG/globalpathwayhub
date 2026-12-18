import './globals.css';
import { Outfit, Hind_Siliguri } from 'next/font/google';
import ClientShell from '@/components/ClientShell';
import JsonLd from '@/components/JsonLd';
import { getEducationalOrganizationSchema, getWebSiteSchema, SITE_URL } from '@/lib/seo';
import type { Metadata, Viewport } from 'next';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bangla',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#047857',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Global Pathway Hub | Study Abroad from All 64 Districts of Bangladesh',
    template: '%s | Global Pathway Hub',
  },
  description:
    'Zero-fee study abroad advisory serving students across all 8 divisions & 64 districts of Bangladesh for Malaysia, UK, Canada, Australia, Germany, France, USA & Ireland. High school & college teachers earn ৳25,000–৳60,000 BDT per student.',
  keywords: [
    'Global Pathway Hub',
    'GlobalPathwayHub',
    'Study Abroad Bangladesh',
    'Study Abroad 64 Districts Bangladesh',
    'Zero Fee Education Consultancy Dhaka',
    'Mirpur 10 Study Abroad Agency',
    'Teacher Partnership Program Bangladesh',
    'Earn 25000 to 60000 BDT per student',
    'High School College Teacher Partner Bangladesh',
    'Study in Malaysia from Bangladesh',
    'Study in UK from Bangladesh',
    'Study in Canada from Bangladesh',
    'Study in Australia from Bangladesh',
    'Study in Germany from Bangladesh',
    'Study in France from Bangladesh',
    'বিদেশে পড়াশোনা বাংলাদেশ',
    'শিক্ষক পার্টনারশিপ প্রোগ্রাম',
  ],
  authors: [{ name: 'Global Pathway Hub Education Advisory' }],
  creator: 'Global Pathway Hub',
  publisher: 'Global Pathway Hub Education Advisory Ltd.',
  applicationName: 'Global Pathway Hub',
  category: 'education',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-US': SITE_URL,
      'en-GB': SITE_URL,
      'bn-BD': `${SITE_URL}/bangladesh`,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    title: 'Global Pathway Hub | Study Abroad from All 64 Districts of Bangladesh',
    description:
      'Direct zero-fee university admissions worldwide + Teacher Partners earn ৳25,000–৳60,000 BDT per successful student.',
    url: SITE_URL,
    siteName: 'Global Pathway Hub',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Global Pathway Hub — Study Abroad & Bangladesh Educator Partnerships',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Pathway Hub | Study Abroad & Bangladesh Teacher Partners',
    description:
      'Zero-fee study abroad advisory across all 64 districts of Bangladesh. Teachers earn ৳25K–৳60K BDT per student.',
    site: '@GlobalPathwayHub',
    creator: '@GlobalPathwayHub',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/logo-mark.png', sizes: '160x160', type: 'image/png' },
      { url: '/globalpathwayhub-logo.png', sizes: '320x320', type: 'image/png' },
    ],
    shortcut: '/logo-mark.png',
    apple: [{ url: '/globalpathwayhub-logo.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = getEducationalOrganizationSchema();
  const webSiteSchema = getWebSiteSchema();

  return (
    <html lang="en" className={`${outfit.variable} ${hindSiliguri.variable}`}>
      <head>
        <JsonLd data={orgSchema} />
        <JsonLd data={webSiteSchema} />
      </head>
      <body className="min-h-screen bg-background text-foreground relative overflow-x-hidden antialiased">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
