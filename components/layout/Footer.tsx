'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { BRAND_ASSETS } from '@/data/site';
import { projects } from '@/data/projects';
import { SocialLinksRow } from '@/components/ui/SocialLinksRow';

export function Footer() {
  const { projects, services, films, BRAND_ASSETS, additionalText } = useStudio();
  const { t, pick, locale, toggleLocale } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-paper text-ink hairline-t">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 hairline-b">
          {/* Brand Column with BG-Removed Logo beside Studio Name */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link href="/" className="group flex items-center gap-4 sm:gap-5">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0">
                <Image
                  src={BRAND_ASSETS.logo}
                  alt="KA — Karma Ahmed Architectural Logo"
                  fill
                  sizes="(max-width: 640px) 64px, 80px"
                  referrerPolicy="no-referrer"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-medium tracking-[0.2em] uppercase text-ink transition-colors group-hover:text-umber">
                  {t.brand.full}
                </span>
                <span className="mt-1 text-xs tracking-[0.14em] text-muted">
                  {t.brand.principal}
                </span>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-umber">
              {t.footer.statement}
            </p>

            <div className="mt-8 w-full">
              <p className="mb-3 text-[11px] tracking-[0.22em] uppercase text-muted">
                {additionalText.Footer9[locale]}
              </p>
              <SocialLinksRow variant="compact" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.22em] uppercase text-muted">
              {t.footer.navigation}
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink/85">
              <li>
                <Link href="/" className="transition-colors hover:text-umber">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-umber">
                  {t.nav.projects}
                </Link>
              </li>
              {films.length > 0 && (
              <li>
                <Link href="/films" className="transition-colors hover:text-umber">
                  {t.nav.films}
                </Link>
              </li>
              )}
              <li>
                <Link href="/services" className="transition-colors hover:text-umber">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-umber">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-umber">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Selected Archive Links */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.22em] uppercase text-muted">
              {t.footer.archive}
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink/85">
              {projects.slice(0, 5).map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex items-baseline gap-3 transition-colors hover:text-umber"
                  >
                    <span className="text-xs tabular-nums text-muted">
                      {project.number}
                    </span>
                    <span>{pick(project.title)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Copyright & Actions */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={toggleLocale}
              className="min-h-[36px] text-xs tracking-[0.18em] uppercase text-umber transition-colors hover:text-ink"
            >
              {locale === 'en' ? 'العربية' : 'English'}
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[36px] items-center gap-2 text-xs tracking-[0.18em] uppercase text-ink/80 transition-colors hover:text-umber"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
