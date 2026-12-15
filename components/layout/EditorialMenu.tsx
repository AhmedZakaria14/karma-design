'use client';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { BRAND_ASSETS } from '@/data/site';
import { SocialLinksRow } from '@/components/ui/SocialLinksRow';

interface EditorialMenuProps {
  open: boolean;
  onClose: () => void;
}



export function EditorialMenu({ open, onClose }: EditorialMenuProps) {
  const { BRAND_ASSETS, MENU_ITEMS, additionalText, films } = useStudio();
  const pathname = usePathname();
  const { t, locale, toggleLocale } = useLanguage();
  const [hoveredPreview, setHoveredPreview] = useState(MENU_ITEMS[0].preview);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="editorial-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0A0A0A] text-[#EDEAE4]"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          {/* Top bar inside menu */}
          <div className="flex h-[76px] sm:h-[82px] shrink-0 items-center justify-between gap-3 px-4 sm:px-6 md:px-12 hairline-b">
            <Link
              href="/"
              onClick={onClose}
              className="flex min-w-0 items-center gap-2.5 sm:gap-3.5"
            >
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0">
                <Image
                  src={BRAND_ASSETS.logo}
                  alt="KA Monogram"
                  fill
                  sizes="56px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
              <span className="truncate text-[11px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.26em] uppercase text-[#EDEAE4]">
                {t.brand.full}
              </span>
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-5">
              <button
                type="button"
                onClick={toggleLocale}
                className="min-h-[44px] px-2.5 text-xs tracking-[0.16em] uppercase text-[#B3AA9A] transition-colors hover:text-[#EDEAE4] whitespace-nowrap shrink-0"
              >
                {locale === 'en' ? 'العربية' : 'English'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 border border-[#EDEAE4]/30 bg-[#181818] px-3 text-xs tracking-[0.16em] uppercase text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
                aria-label={t.nav.close}
              >
                <span className="hidden sm:inline">{t.nav.close}</span>
                <X className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Menu Body */}
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-12 px-6 md:px-12 py-10 lg:py-16 gap-12 items-center overflow-y-auto">
            <nav className="lg:col-span-7 flex flex-col divide-y divide-[#EDEAE4]/10">
              {MENU_ITEMS.filter(item => films.length || item.href !== "/films").map((item, idx) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      onMouseEnter={() => setHoveredPreview(item.preview)}
                      className="group flex items-baseline justify-between py-4 sm:py-5 transition-colors"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span className="font-sans text-xs tabular-nums text-[#777570] transition-colors group-hover:text-[#B3AA9A]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-serif text-3xl sm:text-5xl font-light transition-colors ${
                            active
                              ? 'text-[#B3AA9A]'
                              : 'text-[#EDEAE4] group-hover:text-[#B3AA9A]'
                          }`}
                        >
                          {t.nav[item.key]}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 text-[#777570] opacity-50 transition-all duration-200 group-hover:opacity-100 group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                        strokeWidth={1.25}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Desktop Architectural Preview Frame */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-5">
              <div className="relative aspect-[4/5] w-full max-w-[440px] ms-auto overflow-hidden bg-[#141414]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredPreview}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={hoveredPreview}
                      alt="Karma Ahmed Design Architectural Preview"
                      fill
                      sizes="440px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="ms-auto max-w-[440px] w-full flex items-center justify-between text-xs text-[#777570]">
                <span>{t.brand.full}</span>
                <span>{t.brand.principal}</span>
              </div>
            </div>
          </div>

          {/* Direct Social & Communication Bar inside Menu */}
          <div className="shrink-0 px-4 sm:px-6 md:px-12 py-4 hairline-t bg-[#0A0A0A]">
            <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[11px] tracking-[0.22em] uppercase text-[#777570]">
                {additionalText.EditorialMenu10[locale]}
              </span>
              <SocialLinksRow variant="compact" onNavigate={onClose} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
