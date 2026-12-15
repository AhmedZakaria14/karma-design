'use client';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function HeroSection() {
  const { projects, HERO_SLIDES } = useStudio();
  const { t, pick } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Karma Ahmed Design Hero"
      className="relative h-screen min-h-[680px] max-h-[1080px] w-full overflow-hidden bg-[#0A0A0A]"
    >
      {/* Rotating Full-Bleed Architectural Photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={pick(current.caption)}
            fill
            priority={activeIndex === 0}
            sizes="100vw"
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.objectPosition || 'center' }}
            className="object-cover"
          />
          {/* Measured architectural scrims for >=4.5:1 legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-[#0A0A0A]/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/75 via-[#0A0A0A]/25 to-transparent rtl:bg-gradient-to-l" />
        </motion.div>
      </AnimatePresence>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 md:px-12 pb-10 sm:pb-14 pt-28">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs tracking-[0.28em] uppercase text-[#B3AA9A]"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-light leading-[1.06] text-[#EDEAE4] text-balance"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#EDEAE4]/82"
          >
            {t.hero.supporting}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#EDEAE4] px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#B3AA9A] whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#EDEAE4]/35 bg-[#0A0A0A]/30 px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#EDEAE4] backdrop-blur-xs transition-colors duration-200 hover:border-[#B3AA9A] hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
            >
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>
        </div>

        {/* Bottom Architectural Metadata & Slide Control Rail */}
        <div className="mt-12 sm:mt-16 pt-6 hairline-t flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          {/* Active Slide Caption */}
          <Link
            href={`/projects/${current.projectSlug}`}
            className="group flex flex-col gap-1 max-w-md"
          >
            <span className="text-[11px] tracking-[0.2em] uppercase text-[#B3AA9A]">
              {pick(current.status)}
            </span>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#EDEAE4]/90 transition-colors group-hover:text-[#B3AA9A]">
              <span>{pick(current.caption)}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                strokeWidth={1.5}
              />
            </span>
          </Link>

          {/* Slide Index Controls + Subtle Scroll Cue */}
          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-8">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className="py-2 flex items-center"
                >
                  <span
                    className={`block h-px transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-10 bg-[#EDEAE4]'
                        : 'w-5 bg-[#EDEAE4]/30 hover:bg-[#EDEAE4]/60'
                    }`}
                  />
                </button>
              ))}
              <span className="ms-2 text-xs tabular-nums text-[#B3AA9A]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <a
              href="#selected-projects"
              className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#B3AA9A] transition-colors hover:text-[#EDEAE4]"
            >
              <span>{t.hero.scrollCue}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
