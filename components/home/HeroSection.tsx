'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

export function HeroSection() {
  const { projects, HERO_SLIDES } = useStudio();
  const { t, pick } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, HERO_SLIDES.length]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Karma Ahmed Design Hero"
      className="studio-hero"
    >
      <div className="hero-art">
        <div className="hero-window">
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
                sizes="(max-width: 899px) 100vw, 55vw"
                referrerPolicy="no-referrer"
                style={{ objectPosition: current.objectPosition || 'center' }}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="hero-copy">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="studio-kicker text-xs tracking-[0.2em] uppercase text-umber"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-light leading-[1.06] text-ink text-balance"
          >
             {t.hero.headline.split(/(?<=\.)\s+/).map((part, index) =>
              index ? <em key={index}>{' '}{part}</em> : part
            )}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-ink/82"
          >
            {t.hero.supporting}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="hero-links"
          >
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-3 bg-ink px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-paper transition-colors duration-200 hover:bg-umber whitespace-nowrap shrink-0"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-ink/35 bg-paper px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-ink backdrop-blur-xs transition-colors duration-200 hover:border-umber hover:text-umber whitespace-nowrap shrink-0"
            >
              {t.hero.ctaSecondary}
            </Link>
          </motion.div>
        </div>

      </div>
      <div className="hero-rail">
          {/* Active Slide Caption */}
          <Link
            href={`/projects/${current.projectSlug}`}
            className="group flex flex-col gap-1 max-w-md"
          >
            <span className="text-[11px] tracking-[0.2em] uppercase text-umber">
              {pick(current.status)}
            </span>
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink/90 transition-colors group-hover:text-umber">
              <span>{pick(current.caption)}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100"
                strokeWidth={1.5}
              />
            </span>
          </Link>

          {/* Slide Index Controls + Subtle Scroll Cue */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5" dir="ltr" role="tablist" aria-label="Hero slides">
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
                        ? 'w-10 bg-ink'
                        : 'w-5 bg-ink/30 hover:bg-ink/60'
                    }`}
                  />
                </button>
              ))}
              <span className="ms-2 text-xs tabular-nums text-umber">
                {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <a
              href="#selected-projects"
              className="hidden lg:inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-umber transition-colors hover:text-ink"
            >
              <span>{t.hero.scrollCue}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
    </section>
  );
}
