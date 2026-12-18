import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Executive Leadership Profiles',
  description:
    'Portfolios, verified credentials, and strategic responsibilities of Global Pathway Hub executive leadership: Abu Siam Khan (CEO), Argha Biswas (CTO), and Shahriar Hassan (Head of Marketing).',
  alternates: { canonical: `${SITE_URL}/profile` },
  openGraph: {
    title: 'Executive Leadership Portfolios | Global Pathway Hub',
    description: 'Connect directly with Global Pathway Hub leadership in Dhaka and Malaysia.',
    url: `${SITE_URL}/profile`,
  },
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
