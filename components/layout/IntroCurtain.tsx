'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

const INTRO_SESSION_KEY = 'kad_intro_shown_v2';

export function IntroCurtain() {
  const { BRAND_ASSETS } = useStudio();
  const { t } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frameId = 0;
    let timerId = 0;
    try {
      const seen = window.sessionStorage.getItem(INTRO_SESSION_KEY);
      if (seen === '1') return;
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');

      frameId = window.requestAnimationFrame(() => {
        setVisible(true);
      });

      timerId = window.setTimeout(() => {
        setVisible(false);
      }, 1750);
    } catch {
      return;
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kad-intro-curtain"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper px-6 select-none"
          aria-label="Karma Ahmed Design Opening Sequence"
        >
          {/* Subtle architectural drafting frame inspired by original KA logo geometry */}
          <div className="relative flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 280 210"
              className="pointer-events-none absolute h-[240px] w-[320px] sm:h-[280px] sm:w-[370px] opacity-35"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 61 188 V 103 A 79 79 0 0 1 219 103 V 188"
                stroke="#B69A72"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 68 188 V 103 A 72 72 0 0 1 212 103 V 188"
                stroke="#B69A72"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.line
                x1="28"
                y1="188"
                x2="252"
                y2="188"
                stroke="#B69A72"
                strokeWidth="0.6"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.45 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            {/* Unaltered original KA architectural logo reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-36 w-64 sm:h-44 sm:w-80 overflow-hidden"
            >
              <Image
                src={BRAND_ASSETS.logo}
                style={{ filter: "brightness(0) saturate(100%) invert(61%) sepia(24%) saturate(622%) hue-rotate(355deg) brightness(94%)" }}
                alt="KA — Karma Ahmed Architectural Monogram"
                fill
                priority
                referrerPolicy="no-referrer"
                sizes="320px"
                className="object-contain"
              />
            </motion.div>

            {/* Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-col items-center text-center"
            >
              <span className="font-sans text-sm sm:text-base font-light tracking-[0.38em] text-ink uppercase">
                KARMA AHMED
              </span>
              <span className="mt-2 h-px w-24 bg-umber/45" aria-hidden="true" />
              <span className="mt-2 font-sans text-[11px] font-light tracking-[0.65em] text-umber uppercase">
                DESIGN
              </span>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 end-8 min-h-[40px] px-3 text-xs tracking-[0.22em] uppercase text-muted transition-colors hover:text-ink"
          >
            {t.nav.skipIntro}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
