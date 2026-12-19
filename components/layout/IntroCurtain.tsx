'use client';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_ASSETS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';

const INTRO_SESSION_KEY = 'kad_intro_shown_v1';

export function IntroCurtain() {
  const { BRAND_ASSETS } = useStudio();
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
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
      }, 2150);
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] px-6 select-none"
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
                d="M 48 188 L 48 34 L 182 88 L 182 188 Z"
                stroke="#B3AA9A"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M 76 188 L 76 58 L 218 22 L 218 188"
                stroke="#777570"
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
                stroke="#EDEAE4"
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
                alt="KA — Karma Ahmed Architectural Monogram"
                fill
                priority
                referrerPolicy="no-referrer"
                sizes="320px"
                className="object-contain mix-blend-lighten"
              />
            </motion.div>

            {/* Wordmark Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-col items-center text-center"
            >
              <span className="font-sans text-sm sm:text-base font-light tracking-[0.38em] text-[#EDEAE4] uppercase">
                KARMA AHMED
              </span>
              <span className="mt-2 h-px w-24 bg-[#B3AA9A]/45" aria-hidden="true" />
              <span className="mt-2 font-sans text-[11px] font-light tracking-[0.65em] text-[#B3AA9A] uppercase">
                DESIGN
              </span>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 end-8 min-h-[40px] px-3 text-xs tracking-[0.22em] uppercase text-[#777570] transition-colors hover:text-[#EDEAE4]"
          >
            {t.nav.skipIntro}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
