'use client';
import { useStudio } from '@/components/Studio';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  getActiveCategories,
  projects,
  type ProjectCategoryId,
  type ProjectStatus,
} from '@/data/projects';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { Reveal } from '@/components/ui/Reveal';

export function ProjectsArchiveClient() {
  const { projects, CATEGORY_LABELS, STATUS_LABELS, getActiveCategories } = useStudio();
  const { t, pick } = useLanguage();
  const activeCategories = useMemo(() => getActiveCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryId | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'all'>('all');

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchCat =
        selectedCategory === 'all' || project.categories.includes(selectedCategory);
      const matchStatus = selectedStatus === 'all' || project.status === selectedStatus;
      return matchCat && matchStatus;
    });
  }, [selectedCategory, selectedStatus]);

  const statuses: ProjectStatus[] = ['completed', 'collection', 'visualization'];

  return (
    <div className="bg-[#0A0A0A] pt-32 pb-28 lg:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Editorial Header */}
        <Reveal className="pb-12 hairline-b">
          <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
            {t.brand.full}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#EDEAE4] text-balance">
              {t.portfolio.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.portfolio.lead}
            </p>
          </div>
        </Reveal>

        {/* Functional Filter Controls — Only Supported Categories */}
        <div className="py-8 hairline-b flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'border-[#EDEAE4] bg-[#EDEAE4] text-[#0A0A0A]'
                  : 'border-[#EDEAE4]/15 text-[#B3AA9A] hover:border-[#B3AA9A] hover:text-[#EDEAE4]'
              }`}
            >
              {t.portfolio.allCategories}
            </button>

            {activeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'border-[#EDEAE4] bg-[#EDEAE4] text-[#0A0A0A]'
                    : 'border-[#EDEAE4]/15 text-[#B3AA9A] hover:border-[#B3AA9A] hover:text-[#EDEAE4]'
                }`}
              >
                {pick(CATEGORY_LABELS[cat])}
              </button>
            ))}
          </div>

          {/* Transparent Stage / Provenance Filter */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedStatus('all')}
              className={`min-h-[36px] transition-colors whitespace-nowrap shrink-0 ${
                selectedStatus === 'all'
                  ? 'text-[#EDEAE4] underline underline-offset-8 decoration-[#B3AA9A]'
                  : 'text-[#777570] hover:text-[#EDEAE4]'
              }`}
            >
              {t.portfolio.allStatuses}
            </button>
            {statuses.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`min-h-[36px] transition-colors whitespace-nowrap shrink-0 ${
                  selectedStatus === st
                    ? 'text-[#EDEAE4] underline underline-offset-8 decoration-[#B3AA9A]'
                    : 'text-[#777570] hover:text-[#EDEAE4]'
                }`}
              >
                {pick(STATUS_LABELS[st])}
              </button>
            ))}
          </div>
        </div>

        {/* Quiet Provenance Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#777570]">
          <span>{t.portfolio.provenanceNote}</span>
          <span className="tabular-nums text-[#B3AA9A]">
            {String(filtered.length).padStart(2, '0')} {t.portfolio.projectsCount}
          </span>
        </div>

        {/* Asymmetric Editorial Gallery */}
        {filtered.length === 0 ? (
          <div className="my-20 py-16 text-center hairline-y">
            <p className="font-serif text-2xl font-light text-[#EDEAE4]">
              {t.portfolio.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStatus('all');
              }}
              className="mt-6 inline-flex min-h-[44px] items-center border border-[#EDEAE4]/30 px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
            >
              {t.portfolio.resetFilters}
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-20">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => {
                // Give landscape covers more room when paired with a portrait.
                const portrait = project.coverOrientation === 'portrait';
                const partner = filtered[idx % 2 ? idx - 1 : idx + 1];
                const mixed = partner && partner.coverOrientation !== project.coverOrientation;
                const colSpan = mixed
                  ? portrait ? 'lg:col-span-5' : 'lg:col-span-7 lg:mt-16'
                  : partner ? 'lg:col-span-6' : 'lg:col-span-6 lg:col-start-4';
                const aspect = portrait ? 'aspect-[4/5]' : 'aspect-[16/10]';

                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={colSpan}
                  >
                    <Link href={`/projects/${project.slug}`} className="group block">
                      <div className={`${aspect} w-full overflow-hidden bg-[#141414]`}>
                        <ArchitecturalImage
                          src={project.heroImage}
                          alt={pick(project.title)}
                          sizes={
                            !portrait
                              ? '(max-width: 1024px) 100vw, 58vw'
                              : '(max-width: 1024px) 100vw, 42vw'
                          }
                          cursorLabel={t.hero.viewProject}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="mt-5 flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs tabular-nums text-[#777570]">
                            {project.number}
                          </span>
                          <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] transition-colors group-hover:text-[#B3AA9A]">
                            {pick(project.title)}
                          </h2>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#777570] transition-colors group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                          strokeWidth={1.5}
                        />
                      </div>

                      <div className="mt-2 ps-8 flex flex-wrap items-center gap-2 text-xs text-[#777570]">
                        <span className="text-[#B3AA9A]">
                          {pick(STATUS_LABELS[project.status])}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{pick(CATEGORY_LABELS[project.primaryCategory])}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pick(project.subtitle)}</span>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
