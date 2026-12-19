'use client';
import { useStudio } from '@/components/Studio';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Maximize2,
  Play,
  Share2,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  STATUS_LABELS,
  type ProjectItem,
} from '@/data/projects';
import { films, type FilmItem } from '@/data/films';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { Lightbox } from '@/components/ui/Lightbox';
import { FilmPlayerModal } from '@/components/ui/FilmPlayerModal';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';
import { ParallaxFrame } from '@/components/ui/ParallaxFrame';

interface ProjectDetailClientProps {
  project: ProjectItem;
  previous: ProjectItem;
  next: ProjectItem;
}

export function ProjectDetailClient({
  project,
  previous,
  next,
}: ProjectDetailClientProps) {
  const { projects, films, CATEGORY_LABELS, STATUS_LABELS, additionalText } = useStudio();
  const { t, pick, locale } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${pick(project.title)} — ${t.brand.full}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      // Ignore canceled share sheets
    }
  };

  const relatedFilm = useMemo(
    () => films.find((f) => f.projectSlug === project.slug) || null,
    [project.slug]
  );

  const lightboxImages = useMemo(
    () =>
      project.gallery.map((img) => ({
        src: img.src,
        alt: pick(img.alt),
        caption: img.caption ? pick(img.caption) : undefined,
      })),
    [project.gallery, pick]
  );

  return (
    <article className="bg-[#0A0A0A] text-[#EDEAE4]">
      {/* Full-Screen Hero Image with Subtle Scroll Parallax */}
      <section className="relative h-[86vh] min-h-[580px] max-h-[960px] w-full overflow-hidden bg-[#0A0A0A]">
        <ParallaxFrame className="absolute inset-0 h-full w-full" intensity={34}>
          <Image
            src={project.heroImage}
            alt={pick(project.title)}
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className={project.coverOrientation === 'portrait' ? 'object-cover md:object-contain md:object-right rtl:md:object-left' : 'object-cover'}
          />
        </ParallaxFrame>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-[#0A0A0A]/55" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 md:px-12 pt-28 pb-12">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex w-fit min-h-[40px] items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#EDEAE4]/85 transition-colors hover:text-[#B3AA9A]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
              <span>{t.projectDetail.backToProjects}</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#EDEAE4]/25 bg-[#0A0A0A]/55 px-4 py-2 text-xs tracking-[0.18em] uppercase text-[#EDEAE4] backdrop-blur-xs transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
            >
              {shared ? (
                <Check className="h-3.5 w-3.5 text-[#B3AA9A]" strokeWidth={1.6} />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-[#B3AA9A]" strokeWidth={1.5} />
              )}
              <span>
                {shared
                  ? additionalText.ProjectDetailClient21[locale]
                  : additionalText.ProjectDetailClient22[locale]}
              </span>
            </button>
          </div>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#B3AA9A]">
              <span className="tabular-nums">{project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{pick(STATUS_LABELS[project.status])}</span>
              <span aria-hidden="true">·</span>
              <span>{pick(CATEGORY_LABELS[project.primaryCategory])}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-light leading-[1.08] text-[#EDEAE4] text-balance">
              {pick(project.title)}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg font-light text-[#EDEAE4]/82">
              {pick(project.subtitle)}
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Specification Bar & Design Concept */}
      <section className="py-20 lg:py-28 hairline-b">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Specification Definition List */}
            <Reveal className="lg:col-span-4 divide-y divide-[#EDEAE4]/12 border-y border-[#EDEAE4]/12">
              <div className="py-4 flex justify-between gap-4 text-sm">
                <dt className="text-xs tracking-[0.18em] uppercase text-[#777570]">
                  {t.projectDetail.status}
                </dt>
                <dd className="text-end text-[#EDEAE4]">
                  {pick(STATUS_LABELS[project.status])}
                </dd>
              </div>
              <div className="py-4 flex justify-between gap-4 text-sm">
                <dt className="text-xs tracking-[0.18em] uppercase text-[#777570]">
                  {t.projectDetail.category}
                </dt>
                <dd className="text-end text-[#EDEAE4]">
                  {project.categories.map((c) => pick(CATEGORY_LABELS[c])).join(' / ')}
                </dd>
              </div>
              <div className="py-4 flex flex-col gap-2 text-sm">
                <dt className="text-xs tracking-[0.18em] uppercase text-[#777570]">
                  {t.projectDetail.scope}
                </dt>
                <dd className="leading-relaxed text-[#B3AA9A]">{pick(project.scope)}</dd>
              </div>
            </Reveal>

            {/* Design Concept Narrative */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                {t.projectDetail.concept}
              </p>
              <div className="mt-6 space-y-6 max-w-prose text-base sm:text-lg font-light leading-[1.85] text-[#EDEAE4]/90">
                {project.concept.map((para, idx) => (
                  <p key={idx}>{pick(para)}</p>
                ))}
              </div>

              {/* Architectural Notes */}
              <div className="mt-12 pt-10 hairline-t">
                <p className="text-xs tracking-[0.24em] uppercase text-[#777570]">
                  {t.projectDetail.architecturalDetails}
                </p>
                <ul className="mt-6 space-y-4">
                  {project.architecturalNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-4 text-sm sm:text-[15px] leading-relaxed text-[#B3AA9A]"
                    >
                      <span className="text-xs tabular-nums text-[#777570]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{pick(note)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Material & Finish Palette */}
      <section className="bg-[#181818] py-16 lg:py-24 hairline-b">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal>
            <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
              {t.projectDetail.materiality}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {project.materials.map((mat, idx) => (
              <Reveal
                key={idx}
                delay={idx * 0.05}
                className="pt-5 hairline-t flex items-start gap-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 h-7 w-7 shrink-0 border border-[#EDEAE4]/20"
                  style={{ backgroundColor: mat.swatchHex }}
                />
                <div>
                  <h3 className="font-serif text-xl font-light text-[#EDEAE4]">
                    {pick(mat.name)}
                  </h3>
                  <p className="mt-1 text-xs text-[#777570]">{pick(mat.application)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* High-Resolution Asymmetric Photography Gallery with Full-Screen Lightbox */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 hairline-b">
            <div>
              <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                {t.projectDetail.photography}
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#EDEAE4]">
                {pick(project.title)}
              </h2>
            </div>
            <p className="text-xs text-[#777570]">{t.projectDetail.openLightbox}</p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {project.gallery.map((img, idx) => {
              const isFullWidth = project.gallery.length % 2 === 1 && idx === 0;
              const colClass = isFullWidth ? 'lg:col-span-12' : 'lg:col-span-6';
              const aspectClass = img.orientation === 'portrait'
                ? 'aspect-[4/5]'
                : img.orientation === 'square' ? 'aspect-square' : 'aspect-[3/2]';

              return (
                <figure key={img.src} className={colClass}>
                  <ImageMaskReveal delay={(idx % 3) * 0.06}>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      data-cursor="Inspect"
                      className={`group relative block w-full ${aspectClass} overflow-hidden bg-[#141414] text-start`}
                    >
                      <ArchitecturalImage
                        src={img.src}
                        alt={pick(img.alt)}
                        sizes={isFullWidth ? '100vw' : '(max-width: 1024px) 100vw, 50vw'}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-4 end-4 flex h-10 w-10 items-center justify-center bg-[#0A0A0A]/65 text-[#EDEAE4] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </button>
                  </ImageMaskReveal>
                  {(img.caption || img.alt) && (
                    <figcaption className="mt-3 text-xs italic font-serif text-[#777570]">
                      {pick(img.caption ?? img.alt)}
                    </figcaption>
                  )}
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Architectural Walkthrough Film (When Available) */}
      {relatedFilm && (
        <section className="bg-[#181818] py-20 lg:py-28 hairline-y">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <Reveal className="lg:col-span-5">
                <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                  {t.projectDetail.walkthrough}
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#EDEAE4]">
                  {pick(relatedFilm.title)}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#B3AA9A]">
                  {pick(relatedFilm.description)}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveFilm(relatedFilm)}
                  className="mt-8 inline-flex min-h-[46px] items-center gap-3 border border-[#EDEAE4]/35 px-6 py-3 text-xs tracking-[0.2em] uppercase text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
                >
                  <Play className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.projectDetail.watchFilm}</span>
                </button>
              </Reveal>

              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setActiveFilm(relatedFilm)}
                  data-cursor="Play"
                  className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#0E0E0E]"
                >
                  <ArchitecturalImage
                    src={relatedFilm.poster}
                    alt={pick(relatedFilm.title)}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#0A0A0A]/35 transition-colors group-hover:bg-[#0A0A0A]/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#EDEAE4]/70 bg-[#0A0A0A]/55 text-[#EDEAE4] backdrop-blur-xs transition-transform group-hover:scale-110">
                      <Play className="h-5 w-5 ms-0.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Before & After Comparison (When Available) */}
      {project.beforeAfter && (
        <section className="py-20 lg:py-28 hairline-b">
          <div className="mx-auto max-w-[1440px] px-6 md:px-12">
            <Reveal className="max-w-2xl pb-10">
              <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                {t.projectDetail.beforeAfter}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#B3AA9A]">
                {pick(project.beforeAfter.caption)}
              </p>
            </Reveal>

            <BeforeAfterSlider
              afterImage={project.beforeAfter.afterImage}
              beforeImage={project.beforeAfter.beforeImage}
              beforeLabel={pick(project.beforeAfter.beforeLabel)}
              afterLabel={pick(project.beforeAfter.afterLabel)}
              alt={pick(project.title)}
              aspectClassName="aspect-[16/9]"
            />
          </div>
        </section>
      )}

      {/* Project Enquiry CTA */}
      <section className="bg-[#181818] py-20 lg:py-28 hairline-b">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.projectDetail.inquireHeading}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.projectDetail.inquireText}
            </p>
          </div>
          <Link
            href={`/contact?project=${encodeURIComponent(project.slug)}`}
            className="inline-flex min-h-[50px] w-fit items-center gap-3 bg-[#EDEAE4] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#B3AA9A] whitespace-nowrap shrink-0"
          >
            <span>{t.projectDetail.inquireCta}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Previous / Next Project Editorial Navigation */}
      <nav
        aria-label="Adjacent Projects"
        className="mx-auto max-w-[1440px] px-6 md:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 gap-8"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="group flex flex-col gap-2 py-4 transition-colors"
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#777570] group-hover:text-[#B3AA9A]">
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.5} />
            <span>{t.projectDetail.previousProject}</span>
          </span>
          <span className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] group-hover:text-[#B3AA9A]">
            {previous.number} · {pick(previous.title)}
          </span>
        </Link>

        <Link
          href={`/projects/${next.slug}`}
          className="group flex flex-col sm:items-end gap-2 py-4 transition-colors sm:text-end"
        >
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#777570] group-hover:text-[#B3AA9A]">
            <span>{t.projectDetail.nextProject}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" strokeWidth={1.5} />
          </span>
          <span className="font-serif text-2xl sm:text-3xl font-light text-[#EDEAE4] group-hover:text-[#B3AA9A]">
            {next.number} · {pick(next.title)}
          </span>
        </Link>
      </nav>

      {/* Full-Screen Lightbox & Cinema Modals */}
      <Lightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <FilmPlayerModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </article>
  );
}
