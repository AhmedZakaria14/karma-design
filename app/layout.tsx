import { IntroCurtain } from '@/components/layout/IntroCurtain';
import {Studio} from '@/components/Studio';
import {readStudio} from '@/lib/readStudio';
import type { Metadata } from 'next';
import { Allura, Cormorant_Garamond, Manrope, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { PageTransition } from '@/components/layout/PageTransition';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { SocialConciergeDock } from '@/components/layout/SocialConciergeDock';

const signature = Allura({ weight: '400', subsets: ['latin'], variable: '--font-signature', display: 'swap' });

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Karma Ahmed Design — Interior Architecture & Spatial Design',
    template: '%s — Karma Ahmed Design',
  },
  description:
    'Bespoke interior architecture and spatial design studio led by Karma Ahmed. Thoughtfully designed residential, villa, apartment, and commercial environments.',
  keywords: [
    'Karma Ahmed Design',
    'Karma Ahmed',
    'Interior Architecture',
    'Luxury Interior Design',
    'Residential Design',
    '3D Architectural Visualization',
    'كارما أحمد ديزاين',
    'تصميم داخلي',
  ],
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      ar: '/?lang=ar',
    },
  },
  openGraph: {
    title: 'Karma Ahmed Design — Interior Architecture & Spatial Design',
    description:
      'Bespoke interior architecture and spatial design studio led by Karma Ahmed. Beyond spaces. Beyond expectations.',
    type: 'website',
    siteName: 'Karma Ahmed Design',
    locale: 'en_US',
    alternateLocale: ['ar_EG'],
    images: [
      {
        url: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
        width: 1600,
        height: 900,
        alt: 'Karma Ahmed Design — Interior Architecture Exhibition',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karma Ahmed Design — Interior Architecture & Spatial Design',
    description:
      'Bespoke interior architecture and spatial design studio led by Karma Ahmed.',
    images: ['/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Karma Ahmed Design',
  alternateName: 'كارما أحمد ديزاين',
  description:
    'Bespoke interior architecture and spatial design studio led by Karma Ahmed.',
  url: siteUrl,
  image: `${siteUrl}/karma/ka-dark.svg`,
  founder: {
    '@type': 'Person',
    name: 'Karma Ahmed',
    jobTitle: 'Principal Designer',
  },
  serviceType: [
    'Interior Design',
    'Space Planning',
    'Architectural Design',
    '3D Visualization',
    'Finishing & Execution',
    'Furniture & Material Selection',
    'Design Consultation',
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${cormorant.variable} ${manrope.variable} ${ibmArabic.variable} ${signature.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-paper text-ink antialiased selection:bg-umber selection:text-paper"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Studio content={(await readStudio()).body} admin={children}>
        <LanguageProvider>
          <IntroCurtain />
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <main className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <SocialConciergeDock />
        </LanguageProvider></Studio>
      </body>
    </html>
  );
}
