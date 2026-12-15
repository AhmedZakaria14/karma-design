'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { DESIGN_PROCESS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';

export function ServicesPageClient() {
  const { services, DESIGN_PROCESS } = useStudio();
  const { t, pick } = useLanguage();

  return (
    <div className="bg-paper pt-32 pb-28 lg:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <Reveal className="pb-12 hairline-b">
          <p className="text-xs tracking-[0.26em] uppercase text-umber">
            {t.brand.full}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-ink text-balance">
              {t.servicesPage.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-umber">
              {t.servicesPage.lead}
            </p>
          </div>
        </Reveal>

        {/* Alternating Architectural Discipline Monographs */}
        <div className="divide-y divide-ink/12">
          {services.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <section
                id={service.id}
                key={service.id}
                className="scroll-mt-28 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ImageMaskReveal>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-sand">
                      <ArchitecturalImage
                        src={service.previewImage}
                        alt={pick(service.title)}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </ImageMaskReveal>
                </div>

                <Reveal
                  delay={0.08}
                  className={`lg:col-span-6 ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-xs tabular-nums tracking-[0.22em] text-muted">
                    {service.number}
                  </span>
                  <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-ink">
                    {pick(service.title)}
                  </h2>
                  <p className="mt-5 max-w-prose text-sm sm:text-base leading-[1.85] text-umber">
                    {pick(service.description)}
                  </p>

                  <div className="mt-8 pt-6 hairline-t">
                    <p className="text-xs tracking-[0.2em] uppercase text-muted">
                      {t.servicesPage.deliverablesLabel}
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-baseline gap-3">
                          <span className="text-xs tabular-nums text-muted">
                            0{i + 1}
                          </span>
                          <span>{pick(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.id)}`}
                      className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink/40 pb-1 text-xs tracking-[0.2em] uppercase text-ink transition-colors hover:border-umber hover:text-umber"
                    >
                      <span>{t.servicesPage.discussDiscipline}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
                    </Link>
                  </div>
                </Reveal>
              </section>
            );
          })}
        </div>

        {/* Integrated 5-Stage Process Summary */}
        <section className="mt-12 pt-20 hairline-t">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-xs tracking-[0.24em] uppercase text-umber">
              {t.sections.process}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-ink">
              {t.sections.process}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-umber">
              {t.sections.processSubtitle}
            </p>
          </Reveal>

          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {DESIGN_PROCESS.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 items-baseline"
              >
                <span className="md:col-span-1 text-xs tabular-nums text-muted">
                  {step.number}
                </span>
                <h3 className="md:col-span-4 font-serif text-2xl font-light text-ink">
                  {pick(step.title)}
                </h3>
                <p className="md:col-span-5 text-sm leading-relaxed text-umber">
                  {pick(step.summary)}
                </p>
                <span className="md:col-span-2 md:text-end text-xs text-muted">
                  {pick(step.deliverable)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
