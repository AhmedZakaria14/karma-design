'use client';
import { useStudio } from '@/components/Studio';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TRANSFORMATION_STUDIES } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { Reveal } from '@/components/ui/Reveal';

export function TransformationsSection() {
  const { projects, TRANSFORMATION_STUDIES } = useStudio();
  const { t, pick } = useLanguage();
  const [selectedId, setSelectedId] = useState(TRANSFORMATION_STUDIES[0].id);

  const active =
    TRANSFORMATION_STUDIES.find((item) => item.id === selectedId) ||
    TRANSFORMATION_STUDIES[0];

  return (
    <section className="bg-[#181818] py-24 lg:py-36 hairline-y">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              06 · {t.sections.transformations}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.sections.transformations}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#B3AA9A]">
              {t.sections.transformationsSubtitle}
            </p>
          </div>

          {/* Interactive Study Switcher (Functional Tabs) */}
          <div className="flex flex-wrap items-center gap-2">
            {TRANSFORMATION_STUDIES.map((study, idx) => {
              const isSelected = study.id === active.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setSelectedId(study.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? 'border-[#EDEAE4] bg-[#EDEAE4] text-[#0A0A0A]'
                      : 'border-[#EDEAE4]/20 text-[#B3AA9A] hover:border-[#B3AA9A] hover:text-[#EDEAE4]'
                  }`}
                >
                  0{idx + 1} · {pick(study.title).split('—')[0].trim()}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <BeforeAfterSlider
              key={active.id}
              afterImage={active.afterImage}
              beforeImage={active.beforeImage}
              beforeLabel={pick(active.beforeLabel)}
              afterLabel={pick(active.afterLabel)}
              alt={pick(active.title)}
              aspectClassName="aspect-[16/10]"
            />
          </div>

          <Reveal className="lg:col-span-4 space-y-5">
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4]">
              {pick(active.title)}
            </h3>
            <p className="text-sm text-[#B3AA9A]">{pick(active.subtitle)}</p>
            <p className="text-sm leading-relaxed text-[#777570]">{pick(active.note)}</p>

            <div className="pt-4">
              <Link
                href={`/projects/${active.projectSlug}`}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#EDEAE4]/40 pb-1 text-xs tracking-[0.2em] uppercase text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
              >
                <span>{t.hero.viewProject}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
