import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Us | Admissions Counseling & Mirpur-10 Head Office',
  description:
    'Contact Global Pathway Hub in Mirpur-10, Dhaka for free study abroad counseling or teacher partnerships across all 64 districts of Bangladesh.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Contact Global Pathway Hub | Higher Education Advisory & Support',
    description: 'Reach our Dhaka office or message a director directly on WhatsApp or Email.',
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
