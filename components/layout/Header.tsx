'use client';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { BRAND_ASSETS } from '@/data/site';
import { EditorialMenu } from './EditorialMenu';

export function Header() {
  const { projects, services, films, BRAND_ASSETS } = useStudio();
  const pathname = usePathname();
  const { t, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/projects', label: t.nav.projects },
    ...(films.length ? [{ href: '/films', label: t.nav.films }] : []),
    { href: '/services', label: t.nav.services },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/92 backdrop-blur-md hairline-b'
            : 'bg-gradient-to-b from-[#0A0A0A]/75 via-[#0A0A0A]/30 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] sm:h-[82px] lg:h-[88px] max-w-[1440px] items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 md:px-12">
          {/* Zone 1: Large BG-Removed KA Architectural Logo alongside Brand Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5 lg:gap-4 py-1"
          >
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 shrink-0">
              <Image
                src={BRAND_ASSETS.logo}
                alt="KA — Karma Ahmed Architectural Monogram"
                fill
                sizes="(max-width: 640px) 48px, (max-width: 1024px) 56px, 64px"
                priority
                referrerPolicy="no-referrer"
                className="object-contain drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="truncate text-[11px] sm:text-xs lg:text-sm font-medium tracking-[0.14em] sm:tracking-[0.22em] lg:tracking-[0.26em] uppercase text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
              {t.brand.full}
            </span>
          </Link>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {navLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-1 text-xs tracking-[0.18em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#EDEAE4]' : 'text-[#EDEAE4]/75 hover:text-[#EDEAE4]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#B3AA9A] transition-transform duration-200 origin-start ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Discreet Language Switcher & Editorial Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              className="min-h-[40px] px-2 text-xs tracking-[0.2em] uppercase text-[#B3AA9A] transition-colors hover:text-[#EDEAE4] whitespace-nowrap shrink-0"
              aria-label={locale === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {locale === 'en' ? 'AR' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#EDEAE4] transition-colors hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
            >
              <span className="hidden sm:inline">{t.nav.menu}</span>
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <EditorialMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
