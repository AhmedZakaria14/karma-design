import type { Metadata } from 'next';
import { FilmsArchiveClient } from '@/components/films/FilmsArchiveClient';

export const metadata: Metadata = {
  title: 'Architectural Films',
  description:
    'Two short walkthroughs of living room and bedroom interiors by Karma Ahmed Design.',
  alternates: {
    canonical: '/films',
    languages: {
      en: '/films',
      ar: '/films?lang=ar',
    },
  },
};

export default function FilmsPage() {
  return <FilmsArchiveClient />;
}
