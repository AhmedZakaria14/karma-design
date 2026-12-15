'use client';
import { useStudio } from '@/components/Studio';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  FILM_CATEGORY_LABELS,
  films,
  type FilmCategory,
  type FilmItem,
} from '@/data/films';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { FilmPlayerModal } from '@/components/ui/FilmPlayerModal';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';

export function FilmsArchiveClient() {
  const { projects, films, FILM_CATEGORY_LABELS } = useStudio();
  const { t, pick } = useLanguage();
  const [filter, setFilter] = useState<FilmCategory | 'all'>('all');
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  const categories = Array.from(new Set(films.map((film) => film.category)));

  const visibleFilms = useMemo(() => {
    if (filter === 'all') return films;
    return films.filter((f) => f.category === filter);
  }, [filter]);

  return (
    <div className="bg-[#0A0A0A] pt-32 pb-28 lg:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="pb-12 hairline-b">
          <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
            {t.brand.full}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#EDEAE4] text-balance">
              {t.films.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.films.lead}
            </p>
          </div>
        </Reveal>

        {/* Filter Bar */}
        <div className="py-8 hairline-b flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'border-[#EDEAE4] bg-[#EDEAE4] text-[#0A0A0A]'
                  : 'border-[#EDEAE4]/15 text-[#B3AA9A] hover:border-[#B3AA9A] hover:text-[#EDEAE4]'
              }`}
            >
              {t.films.allFilms}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.16em] uppercase transition-colors border whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'border-[#EDEAE4] bg-[#EDEAE4] text-[#0A0A0A]'
                    : 'border-[#EDEAE4]/15 text-[#B3AA9A] hover:border-[#B3AA9A] hover:text-[#EDEAE4]'
                }`}
              >
                {pick(FILM_CATEGORY_LABELS[cat])}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#777570] max-w-md">{t.films.videoReadyNote}</p>
        </div>

        {/* Landscape & Portrait Native-Aspect Cinema Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-20 items-start">
          {visibleFilms.map((film, idx) => {
            const isLandscape = film.aspect === 'landscape';
            return (
              <article
                key={film.id}
                className="lg:col-span-6"
              >
                <ImageMaskReveal delay={(idx % 2) * 0.08}>
                  <button
                    type="button"
                    onClick={() => setActiveFilm(film)}
                    data-cursor="Play"
                    className={`group relative block w-full overflow-hidden bg-[#141414] text-start ${
                      isLandscape ? 'aspect-[16/9]' : 'aspect-[3/4]'
                    }`}
                  >
                    <ArchitecturalImage
                      src={film.poster}
                      alt={pick(film.title)}
                      sizes={
                        isLandscape
                          ? '(max-width: 1024px) 100vw, 66vw'
                          : '(max-width: 1024px) 100vw, 33vw'
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/20 to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#EDEAE4]/65 bg-[#0A0A0A]/55 text-[#EDEAE4] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:border-[#EDEAE4]">
                        <Play className="h-5 w-5 ms-0.5" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div className="absolute bottom-5 inset-x-6 flex items-end justify-between gap-4">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-[#B3AA9A]">
                        {film.number} · {pick(FILM_CATEGORY_LABELS[film.category])}
                      </span>
                      <span className="text-xs tabular-nums text-[#EDEAE4]/90">
                        {film.duration}
                      </span>
                    </div>
                  </button>
                </ImageMaskReveal>

                <div className="mt-5 flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4]">
                      {pick(film.title)}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-[#B3AA9A]">
                    {pick(film.description)}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-6 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      className="inline-flex min-h-[36px] items-center gap-2 tracking-[0.18em] uppercase text-[#EDEAE4] transition-colors hover:text-[#B3AA9A]"
                    >
                      <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{t.films.playReel}</span>
                    </button>
                    <Link
                      href={`/projects/${film.projectSlug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 tracking-[0.18em] uppercase text-[#777570] transition-colors hover:text-[#B3AA9A]"
                    >
                      <span>{t.films.relatedProject}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <FilmPlayerModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </div>
  );
}
