import type { Metadata } from 'next';
import { ServicesPageClient } from '@/components/services/ServicesPageClient';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Interior design, space planning, architectural design, 3D visualization, turnkey finishing and execution, furniture curation, and consultation by Karma Ahmed Design.',
  alternates: {
    canonical: '/services',
    languages: {
      en: '/services',
      ar: '/services?lang=ar',
    },
  },
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
