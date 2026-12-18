import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff & Counselor Portal',
  description: 'Global Pathway Hub authorized staff, agent, and counselor management platform.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
