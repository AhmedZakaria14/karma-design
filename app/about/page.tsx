import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about/AboutPageClient';

export const metadata: Metadata = {
  title: 'About Karma Ahmed',
  description:
    'Discover the architectural philosophy, studio identity, and direct site execution ethos of Karma Ahmed Design led by Karma Ahmed.',
  alternates: {
    canonical: '/about',
    languages: {
      en: '/about',
      ar: '/about?lang=ar',
    },
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
