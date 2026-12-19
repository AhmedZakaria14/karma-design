'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import { PHILOSOPHY_PILLARS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { Reveal } from '@/components/ui/Reveal';

export function PhilosophySection() {
  const { PHILOSOPHY_PILLARS } = useStudio();
  const { t, pick } = useLanguage();

  return (
    <section className="bg-[#181818] py-24 lg:py-36 hairline-y">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Architectural Manifesto */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              02 · {t.sections.philosophy}
            </p>
            <h2 className="mt-6 font-serif text-3xl sm:text-5xl font-light leading-[1.15] text-[#EDEAE4] text-balance">
              {t.sections.philosophyHeadline}
            </h2>
            <p className="mt-8 max-w-xl text-base leading-[1.8] text-[#B3AA9A]">
              {t.sections.philosophyBody}
            </p>
          </Reveal>

          {/* Right Hairline-Divided Pillars */}
          <div className="lg:col-span-6 divide-y divide-[#EDEAE4]/12 border-t border-[#EDEAE4]/12">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08} className="py-8">
                <div className="flex items-baseline gap-6">
                  <span className="text-xs tabular-nums text-[#777570] shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-light text-[#EDEAE4]">
                      {pick(pillar.title)}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#B3AA9A]">
                      {pick(pillar.description)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
