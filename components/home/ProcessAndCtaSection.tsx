'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { DESIGN_PROCESS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { Reveal } from '@/components/ui/Reveal';

export function ProcessAndCtaSection() {
  const { DESIGN_PROCESS, ctaImage } = useStudio();
  const { t, pick } = useLanguage();

  return (
    <>
      {/* Design Process Section */}
      <section className="bg-[#0A0A0A] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              07 · {t.sections.process}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.sections.process}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#B3AA9A]">
              {t.sections.processSubtitle}
            </p>
          </Reveal>

          <div className="divide-y divide-[#EDEAE4]/12 border-y border-[#EDEAE4]/12">
            {DESIGN_PROCESS.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.06}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-baseline"
              >
                <div className="md:col-span-1 text-xs tabular-nums text-[#777570]">
                  {step.number}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl font-light text-[#EDEAE4]">
                    {pick(step.title)}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#B3AA9A]">
                    {pick(step.summary)}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-end">
                  <span className="text-xs text-[#777570]">
                    {pick(step.deliverable)}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Atmospheric Start Your Project Closing Invitation */}
      <section className="relative overflow-hidden bg-[#121212] py-28 lg:py-40 hairline-t">
        <div className="absolute inset-0 opacity-28">
          <Image
            src={ctaImage}
            alt="Karma Ahmed Design Interior Perspective"
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal className="max-w-3xl">
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              08 · {t.sections.startProject}
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-6xl font-light leading-[1.1] text-[#EDEAE4] text-balance">
              {t.sections.startProjectHeadline}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B3AA9A]">
              {t.sections.startProjectBody}
            </p>

            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-3 bg-[#EDEAE4] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#B3AA9A] whitespace-nowrap shrink-0"
              >
                <span>{t.sections.startProjectCta}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
