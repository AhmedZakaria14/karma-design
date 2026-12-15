'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useStudio } from '@/components/Studio';

import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/components/providers/LanguageProvider';



export function EditorialRibbon() {
  const { DISCIPLINES } = useStudio();
  const { locale } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const items = DISCIPLINES[locale];

  const track = (
    <div className="flex shrink-0 items-center gap-8 pe-8">
      {items.map((label, idx) => (
        <React.Fragment key={`${label}-${idx}`}>
          <span className="text-[11px] tracking-[0.26em] uppercase text-umber whitespace-nowrap">
            {label}
          </span>
          <span aria-hidden="true" className="text-muted/60">
            ·
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      dir="ltr"
      aria-label="Studio Disciplines"
      className="relative overflow-hidden bg-sand py-4 hairline-y select-none"
    >
      {prefersReduced ? (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
          {items.map((label, idx) => (
            <span
              key={idx}
              className="text-[11px] tracking-[0.22em] uppercase text-umber"
            >
              {label}
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: 38,
          }}
        >
          {track}
          {track}
        </motion.div>
      )}
    </div>
  );
}
