'use client';
import { useStudio } from '@/components/Studio';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '@/data/site';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { ImageMaskReveal, Reveal } from '@/components/ui/Reveal';

export function DesignerProfileSection() {
  const { BRAND_ASSETS } = useStudio();
  const { t } = useLanguage();

  return (
    <section className="bg-paper py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Official Unaltered Portrait of Karma Ahmed */}
          <div className="lg:col-span-6">
            <ImageMaskReveal>
              <div className="portrait-arch relative aspect-[4/5] w-full overflow-hidden bg-linen">
                <Image
                  src={BRAND_ASSETS.founderPortrait}
                  alt="Karma Ahmed — Karma Ahmed Design Portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted">
                <span>{t.sections.designerName}</span>
                <span>{t.brand.full}</span>
              </div>
            </ImageMaskReveal>
          </div>

          {/* Magazine Monograph Feature Text */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs tracking-[0.26em] uppercase text-umber">
              03 · {t.sections.designerProfile}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-ink">
              {t.sections.designerName}
            </h2>

            {/* Editorial Pull Quote with Top/Bottom Hairlines (Zero Left Accent Bar) */}
            <blockquote className="studio-quote my-8 py-6 hairline-y font-serif text-xl sm:text-2xl italic font-light leading-relaxed text-ink">
              “{t.sections.designerQuote}”
            </blockquote>

            <div className="space-y-5 max-w-prose text-sm sm:text-[15px] leading-[1.85] text-umber">
              <p>{t.sections.designerBio1}</p>
              <p>{t.sections.designerBio2}</p>
            </div>

            <p className="signature" dir="ltr" aria-hidden="true">Karma Ahmed</p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-3 border-b border-ink/40 pb-1.5 text-xs tracking-[0.22em] uppercase text-ink transition-colors hover:border-umber hover:text-umber"
              >
                <span>{t.sections.readFullProfile}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
