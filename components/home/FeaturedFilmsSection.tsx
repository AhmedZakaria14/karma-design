'use client';
import { useStudio } from '@/components/Studio';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import { FILM_CATEGORY_LABELS, films, type FilmItem } from '@/data/films';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';
import { FilmPlayerModal } from '@/components/ui/FilmPlayerModal';

export function FeaturedFilmsSection() {
  const { films, FILM_CATEGORY_LABELS } = useStudio();
  const { t, pick } = useLanguage();
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  if (!films.length) return null;
  const firstFilm = films[0];
  const secondFilm = films[1];

  return (
    <section className="bg-[#0A0A0A] py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              05 · {t.sections.featuredFilms}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.sections.featuredFilms}
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.sections.featuredFilmsSubtitle}
            </p>
          </div>

          <Link
            href="/films"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#EDEAE4] transition-colors hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
          >
            <span>{t.sections.viewAllFilms}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
          </Link>
        </Reveal>

        {/* Project walkthroughs */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {firstFilm && (
            <div className="lg:col-span-6">
              <ImageMaskReveal>
                <button
                  type="button"
                  onClick={() => setActiveFilm(firstFilm)}
                  data-cursor="Play"
                  className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#141414] text-start"
                >
                  <ArchitecturalImage
                    src={firstFilm.poster}
                    alt={pick(firstFilm.title)}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/20 to-transparent" />

                  {/* Minimal Play Control */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#EDEAE4]/60 bg-[#0A0A0A]/55 text-[#EDEAE4] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:border-[#EDEAE4]">
                      <Play className="h-5 w-5 ms-0.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="absolute bottom-5 inset-x-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#B3AA9A]">
                        {pick(FILM_CATEGORY_LABELS[firstFilm.category])} · {firstFilm.duration}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl sm:text-3xl font-light text-[#EDEAE4]">
                        {pick(firstFilm.title)}
                      </h3>
                    </div>
                  </div>
                </button>
              </ImageMaskReveal>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#777570]">
                {pick(firstFilm.description)}
              </p>
            </div>
          )}

          {secondFilm && (
            <div className="lg:col-span-6">
              <ImageMaskReveal delay={0.1}>
                <button
                  type="button"
                  onClick={() => setActiveFilm(secondFilm)}
                  data-cursor="Play"
                  className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#141414] text-start"
                >
                  <ArchitecturalImage
                    src={secondFilm.poster}
                    alt={pick(secondFilm.title)}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EDEAE4]/60 bg-[#0A0A0A]/55 text-[#EDEAE4] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:border-[#EDEAE4]">
                      <Play className="h-4 w-4 ms-0.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="absolute bottom-5 inset-x-5">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#B3AA9A]">
                      {pick(FILM_CATEGORY_LABELS[secondFilm.category])} · {secondFilm.duration}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-light text-[#EDEAE4]">
                      {pick(secondFilm.title)}
                    </h3>
                  </div>
                </button>
              </ImageMaskReveal>
              <p className="mt-4 text-sm leading-relaxed text-[#777570]">
                {pick(secondFilm.subtitle)}
              </p>
            </div>
          )}
        </div>
      </div>

      <FilmPlayerModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </section>
  );
}
