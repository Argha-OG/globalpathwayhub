import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About Us | Executive Leadership & Vision',
  description:
    'Learn about Global Pathway Hub, our executive leadership team (Abu Siam Khan CEO, Argha Biswas CTO, Shahriar Hassan Head of Marketing), and our zero-fee mission across all 64 districts of Bangladesh.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: 'About Global Pathway Hub | Leadership & Global Education Access',
    description:
      'Discover the team, history, and achievements behind Global Pathway Hub. Ethical higher education advisory with zero student service fee.',
    url: `${SITE_URL}/about`,
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
