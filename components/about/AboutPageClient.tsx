'use client';
import { useStudio } from '@/components/Studio';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS, PHILOSOPHY_PILLARS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ArchitecturalImage } from '@/components/ui/ArchitecturalImage';
import { Lightbox } from '@/components/ui/Lightbox';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';

export function AboutPageClient() {
  const { BRAND_ASSETS, PHILOSOPHY_PILLARS, additionalText } = useStudio();
  const { t, pick, locale } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const siteMoments = [
    {
      src: BRAND_ASSETS.sitePortraits.dressingRoom,
      alt:
        additionalText.AboutPageClient15[locale],
      caption:
        additionalText.AboutPageClient16[locale],
      aspect: 'aspect-[4/5]',
    },
    {
      src: BRAND_ASSETS.sitePortraits.suiteInspection,
      alt:
        additionalText.AboutPageClient17[locale],
      caption:
        additionalText.AboutPageClient18[locale],
      aspect: 'aspect-[16/10]',
    },
    {
      src: BRAND_ASSETS.sitePortraits.lounge,
      alt: additionalText.AboutPageClient19[locale],
      caption: additionalText.AboutPageClient20[locale],
      aspect: 'aspect-[16/10]',
    },
  ];

  return (
    <div className="bg-[#0A0A0A] pt-32 pb-28 lg:pt-40 lg:pb-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Magazine Header */}
        <Reveal className="pb-12 hairline-b">
          <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
            {t.aboutPage.monographTag} · {t.brand.full}
          </p>
          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#EDEAE4] text-balance">
              {t.aboutPage.title}
            </h1>
            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-[#B3AA9A]">
              {t.aboutPage.lead}
            </p>
          </div>
        </Reveal>

        {/* Principal Feature Spread with Unaltered Portrait */}
        <section className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center hairline-b">
          <div className="lg:col-span-6">
            <ImageMaskReveal>
              <div className="relative aspect-[3/2] sm:aspect-[16/11] w-full overflow-hidden bg-[#050505] hairline-border">
                <Image
                  src={BRAND_ASSETS.founderPortrait}
                  alt="Karma Ahmed — Karma Ahmed Design Official Portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-contain object-center"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#777570]">
                <span>{t.sections.designerName}</span>
                <span>{t.sections.designerProfile}</span>
              </div>
            </ImageMaskReveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
              {t.aboutPage.ethosTitle}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.sections.designerName}
            </h2>

            <blockquote className="my-8 py-6 hairline-y font-serif text-xl sm:text-2xl italic font-light leading-relaxed text-[#EDEAE4]">
              “{t.sections.designerQuote}”
            </blockquote>

            <div className="space-y-5 max-w-prose text-sm sm:text-[15px] leading-[1.85] text-[#B3AA9A]">
              {t.aboutPage.ethosParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Architectural Pillars */}
        <section className="py-16 lg:py-24 hairline-b">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4">
              <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                {t.sections.philosophy}
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#EDEAE4] text-balance">
                {t.sections.philosophyHeadline}
              </h2>
            </Reveal>

            <div className="lg:col-span-8 divide-y divide-[#EDEAE4]/12 border-t border-[#EDEAE4]/12">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.number} delay={idx * 0.06} className="py-7">
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs tabular-nums text-[#777570]">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-light text-[#EDEAE4]">
                        {pick(pillar.title)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.8] text-[#B3AA9A]">
                        {pick(pillar.description)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Official Architectural Identity Plate (Unaltered Original Logo) */}
        <section className="py-16 lg:py-24 hairline-b">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
                {t.aboutPage.identityTitle}
              </p>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-[1.8] text-[#B3AA9A]">
                {t.aboutPage.identityCaption}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060606] hairline-border flex items-center justify-center p-8 sm:p-14">
                <div className="relative h-full w-full">
                  <Image
                    src={BRAND_ASSETS.logo}
                    alt="KA — Karma Ahmed Official Architectural Monogram"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    referrerPolicy="no-referrer"
                    className="object-contain"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Presence on Site Documentary Gallery */}
        <section className="py-16 lg:py-24 hairline-b">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B3AA9A]">
              {t.aboutPage.onSiteTitle}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.aboutPage.onSiteTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B3AA9A]">
              {t.aboutPage.onSiteLead}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {siteMoments.map((item, idx) => (
              <figure
                key={item.src}
                className={
                  idx === 2 ? 'lg:col-span-8 lg:col-start-3' : idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7 lg:mt-16'
                }
              >
                <ImageMaskReveal delay={(idx % 2) * 0.08}>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    data-cursor="Inspect"
                    className={`group block w-full ${item.aspect} overflow-hidden bg-[#141414]`}
                  >
                    <ArchitecturalImage
                      src={item.src}
                      alt={item.alt}
                      sizes={
                        idx === 0 || idx === 2
                          ? '(max-width: 1024px) 100vw, 42vw'
                          : '(max-width: 1024px) 100vw, 58vw'
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                </ImageMaskReveal>
                <figcaption className="mt-3 text-xs italic font-serif text-[#777570]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Closing Invitation */}
        <Reveal className="pt-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
            {t.aboutPage.ctaTitle}
          </h2>
          <Link
            href="/contact"
            className="inline-flex min-h-[50px] w-fit items-center gap-3 bg-[#EDEAE4] px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#B3AA9A] whitespace-nowrap shrink-0"
          >
            <span>{t.aboutPage.ctaAction}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>

      <Lightbox
        images={siteMoments.map((m) => ({
          src: m.src,
          alt: m.alt,
          caption: m.caption,
        }))}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
