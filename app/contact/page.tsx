import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact & Project Inquiry',
  description:
    'Begin a private residential, villa, apartment, or commercial architectural inquiry with Karma Ahmed Design.',
  alternates: {
    canonical: '/contact',
    languages: {
      en: '/contact',
      ar: '/contact?lang=ar',
    },
  },
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper pt-36 px-6 md:px-12 text-xs tracking-[0.2em] uppercase text-muted">
          Karma Ahmed Design
        </div>
      }
    >
      <ContactPageClient />
    </Suspense>
  );
}
