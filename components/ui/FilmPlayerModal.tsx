'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { FilmItem } from '@/data/films';
import { FILM_CATEGORY_LABELS } from '@/data/films';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface FilmPlayerModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

export function FilmPlayerModal({ film, onClose }: FilmPlayerModalProps) {
  const { projects, films, FILM_CATEGORY_LABELS } = useStudio();
  const { t, pick } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();
  const [playback, setPlayback] = useState<{
    filmId: string | null;
    index: number;
    playing: boolean;
  }>({ filmId: null, index: 0, playing: true });

  const activeFilmId = film?.id ?? null;
  const frameIndex = playback.filmId === activeFilmId ? playback.index : 0;
  const playing = playback.filmId === activeFilmId ? playback.playing : true;

  const setFrameIndex = (updater: number | ((prev: number) => number)) => {
    setPlayback((prev) => {
      const currentIdx = prev.filmId === activeFilmId ? prev.index : 0;
      const currentPlaying = prev.filmId === activeFilmId ? prev.playing : true;
      const nextIdx = typeof updater === 'function' ? updater(currentIdx) : updater;
      return { filmId: activeFilmId, index: nextIdx, playing: currentPlaying };
    });
  };

  const togglePlaying = () => {
    setPlayback((prev) => {
      const currentIdx = prev.filmId === activeFilmId ? prev.index : 0;
      const currentPlaying = prev.filmId === activeFilmId ? prev.playing : true;
      return { filmId: activeFilmId, index: currentIdx, playing: !currentPlaying };
    });
  };

  useEffect(() => {
    if (!film) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (film.videoUrl) return;
      if (e.key === ' ') {
        e.preventDefault();
        setPlayback((prev) => {
          const currentIdx = prev.filmId === film.id ? prev.index : 0;
          const currentPlaying = prev.filmId === film.id ? prev.playing : true;
          return { filmId: film.id, index: currentIdx, playing: !currentPlaying };
        });
      }
      if (e.key === 'ArrowRight') {
        setPlayback((prev) => {
          const currentIdx = prev.filmId === film.id ? prev.index : 0;
          const currentPlaying = prev.filmId === film.id ? prev.playing : true;
          return {
            filmId: film.id,
            index: (currentIdx + 1) % film.frames.length,
            playing: currentPlaying,
          };
        });
      }
      if (e.key === 'ArrowLeft') {
        setPlayback((prev) => {
          const currentIdx = prev.filmId === film.id ? prev.index : 0;
          const currentPlaying = prev.filmId === film.id ? prev.playing : true;
          return {
            filmId: film.id,
            index: (currentIdx - 1 + film.frames.length) % film.frames.length,
            playing: currentPlaying,
          };
        });
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [film, onClose]);

  useEffect(() => {
    if (!film || film.videoUrl || !playing || film.frames.length <= 1) return;
    const interval = window.setInterval(() => {
      setPlayback((prev) => {
        const currentIdx = prev.filmId === film.id ? prev.index : 0;
        return {
          filmId: film.id,
          index: (currentIdx + 1) % film.frames.length,
          playing: true,
        };
      });
    }, 4400);
    return () => window.clearInterval(interval);
  }, [film, playing]);

  return (
    <AnimatePresence>
      {film && (
        <motion.div
          key="kad-film-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95] flex flex-col bg-[#372722]/97 backdrop-blur-md text-[#fff9f2]"
          role="dialog"
          aria-modal="true"
          aria-label={pick(film.title)}
        >
          {/* Cinema Header */}
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 px-4 sm:px-6 md:px-10 hairline-b">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="text-xs tabular-nums text-[#e8dbcc] shrink-0">{film.number}</span>
              <span className="text-xs text-[#e8dbcc] shrink-0" aria-hidden="true">·</span>
              <span className="truncate text-xs sm:text-sm text-[#fff9f2]">
                {pick(film.title)}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              <Link
                href={`/projects/${film.projectSlug}`}
                onClick={onClose}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs tracking-[0.16em] uppercase text-[#f5dfc9] transition-colors hover:text-[#fff9f2]"
              >
                <span>{t.films.relatedProject}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 border border-[#fff9f2]/30 bg-[#493832] px-3 text-xs tracking-[0.16em] uppercase text-[#fff9f2] transition-colors hover:border-[#f5dfc9] hover:text-[#f5dfc9]"
                aria-label={t.films.closePlayer}
              >
                <span className="hidden sm:inline">{t.films.closePlayer}</span>
                <X className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Cinema Stage — Respects Portrait (9:16) & Landscape (16:9) without cropping */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-10 py-6">
            {film.videoUrl ? (
              <div
                className={`relative w-full overflow-hidden bg-black ${
                  film.aspect === 'portrait'
                    ? 'max-w-[420px] aspect-[9/16] max-h-[75vh]'
                    : 'max-w-[1180px] aspect-video max-h-[75vh]'
                }`}
              >
                <video
                  src={film.videoUrl}
                  poster={film.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div
                className={`relative overflow-hidden bg-[#574641] hairline-border ${
                  film.aspect === 'portrait'
                    ? 'w-full max-w-[430px] aspect-[4/5] sm:aspect-[3/4] max-h-[72vh]'
                    : 'w-full max-w-[1160px] aspect-[16/9] max-h-[72vh]'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={film.frames[frameIndex].src}
                    initial={{ opacity: 0, scale: prefersReduced ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={film.frames[frameIndex].src}
                      alt={pick(film.frames[frameIndex].caption)}
                      fill
                      sizes="(max-width: 768px) 100vw, 1160px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#372722]/80 via-transparent to-[#372722]/25" />
                  </motion.div>
                </AnimatePresence>

                {/* Minimal On-Frame Caption */}
                <div className="absolute bottom-5 inset-x-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#f5dfc9]">
                      {pick(FILM_CATEGORY_LABELS[film.category])} · {t.films.storyboardBadge}
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#fff9f2]">
                      {pick(film.frames[frameIndex].caption)}
                    </p>
                  </div>
                  <span className="text-xs tabular-nums text-[#fff9f2]/80">
                    {String(frameIndex + 1).padStart(2, '0')} /{' '}
                    {String(film.frames.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Minimal Playback Controls Bar */}
          {!film.videoUrl && (
            <div className="px-6 md:px-10 py-4 hairline-t">
              <div className="mx-auto flex max-w-[1160px] flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlaying}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#fff9f2]/20 text-[#fff9f2] transition-colors hover:border-[#f5dfc9] hover:text-[#f5dfc9]"
                    aria-label={playing ? t.films.pause : t.films.play}
                  >
                    {playing ? (
                      <Pause className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Play className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFrameIndex((i) => (i - 1 + film.frames.length) % film.frames.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#fff9f2]/20 text-[#fff9f2] transition-colors hover:border-[#f5dfc9] hover:text-[#f5dfc9]"
                    aria-label={t.films.prevFrame}
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrameIndex((i) => (i + 1) % film.frames.length)}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#fff9f2]/20 text-[#fff9f2] transition-colors hover:border-[#f5dfc9] hover:text-[#f5dfc9]"
                    aria-label={t.films.nextFrame}
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Frame Timeline Scrubber */}
                <div className="flex w-full sm:max-w-md items-center gap-2">
                  {film.frames.map((frame, idx) => (
                    <button
                      key={frame.src}
                      type="button"
                      onClick={() => setFrameIndex(idx)}
                      aria-label={pick(frame.caption)}
                      className="group py-2 flex-1"
                    >
                      <span
                        className={`block h-0.5 w-full transition-colors ${
                          idx === frameIndex
                            ? 'bg-[#fff9f2]'
                            : idx < frameIndex
                              ? 'bg-[#f5dfc9]/60'
                              : 'bg-[#fff9f2]/20 group-hover:bg-[#fff9f2]/45'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <span className="text-xs tabular-nums text-[#e8dbcc]">{film.duration}</span>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
