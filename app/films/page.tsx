import type { Metadata } from 'next';
import { FilmsArchiveClient } from '@/components/films/FilmsArchiveClient';

export const metadata: Metadata = {
  title: 'Architectural Films',
  description:
    'Interior walkthroughs by Karma Ahmed Design.',
  alternates: {
    canonical: '/films',
    languages: {
      en: '/films',
      ar: '/films?lang=ar',
    },
  },
};

import { redirect } from 'next/navigation';
import { readStudio } from '@/lib/readStudio';

export default async function FilmsPage() {
  if (!(await readStudio()).body.films.length) redirect('/projects');
  return <FilmsArchiveClient />;
}
