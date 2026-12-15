'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_LABELS, STATUS_LABELS, projects } from '@/data/projects';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';

export function SelectedProjectsSection() {
  const { projects, CATEGORY_LABELS, STATUS_LABELS } = useStudio();
  const { t, pick } = useLanguage();
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="selected-projects" className="bg-[#0A0A0A] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              01 · {t.sections.selectedWorks}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4] text-balance">
              {t.sections.selectedWorks}
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.sections.selectedWorksSubtitle}
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#EDEAE4] transition-colors hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
          >
            <span>{t.sections.viewAllProjects}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
          </Link>
        </Reveal>

        {/* Asymmetric Editorial Pair 1 */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {featured[0] && (
            <article className="lg:col-span-5">
              <Link href={`/projects/${featured[0].slug}`} className="group block">
                <ImageMaskReveal>
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#141414]">
                    <ArchitecturalImage
                      src={featured[0].heroImage}
                      alt={pick(featured[0].title)}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      cursorLabel={t.hero.viewProject}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </ImageMaskReveal>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums text-[#777570]">
                      {featured[0].number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
                      {pick(featured[0].title)}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#777570] transition-colors group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-2 ps-8 flex flex-wrap items-center gap-2 text-xs text-[#777570]">
                  <span className="text-[#B3AA9A]">
                    {pick(STATUS_LABELS[featured[0].status])}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pick(CATEGORY_LABELS[featured[0].primaryCategory])}</span>
                </div>
              </Link>
            </article>
          )}

          {featured[1] && (
            <article className="lg:col-span-7 lg:mt-24">
              <Link href={`/projects/${featured[1].slug}`} className="group block">
                <ImageMaskReveal delay={0.1}>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                    <ArchitecturalImage
                      src={featured[1].heroImage}
                      alt={pick(featured[1].title)}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      cursorLabel={t.hero.viewProject}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </ImageMaskReveal>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums text-[#777570]">
                      {featured[1].number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
                      {pick(featured[1].title)}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#777570] transition-colors group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-2 ps-8 flex flex-wrap items-center gap-2 text-xs text-[#777570]">
                  <span className="text-[#B3AA9A]">
                    {pick(STATUS_LABELS[featured[1].status])}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pick(CATEGORY_LABELS[featured[1].primaryCategory])}</span>
                </div>
              </Link>
            </article>
          )}
        </div>

        {/* Asymmetric Editorial Pair 2 (Reversed Rhythm) */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {featured[2] && (
            <article className="lg:col-span-7">
              <Link href={`/projects/${featured[2].slug}`} className="group block">
                <ImageMaskReveal>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                    <ArchitecturalImage
                      src={featured[2].heroImage}
                      alt={pick(featured[2].title)}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      cursorLabel={t.hero.viewProject}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </ImageMaskReveal>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums text-[#777570]">
                      {featured[2].number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
                      {pick(featured[2].title)}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#777570] transition-colors group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-2 ps-8 flex flex-wrap items-center gap-2 text-xs text-[#777570]">
                  <span className="text-[#B3AA9A]">
                    {pick(STATUS_LABELS[featured[2].status])}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pick(CATEGORY_LABELS[featured[2].primaryCategory])}</span>
                </div>
              </Link>
            </article>
          )}

          {featured[3] && (
            <article className="lg:col-span-5 lg:mt-20">
              <Link href={`/projects/${featured[3].slug}`} className="group block">
                <ImageMaskReveal delay={0.1}>
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#141414]">
                    <ArchitecturalImage
                      src={featured[3].heroImage}
                      alt={pick(featured[3].title)}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      cursorLabel={t.hero.viewProject}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </ImageMaskReveal>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums text-[#777570]">
                      {featured[3].number}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
                      {pick(featured[3].title)}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#777570] transition-colors group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-2 ps-8 flex flex-wrap items-center gap-2 text-xs text-[#777570]">
                  <span className="text-[#B3AA9A]">
                    {pick(STATUS_LABELS[featured[3].status])}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{pick(CATEGORY_LABELS[featured[3].primaryCategory])}</span>
                </div>
              </Link>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
