'use client';
import { useStudio } from '@/components/Studio';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_MATERIAL_LIBRARY } from '@/data/contact';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { Reveal } from '@/components/ui/Reveal';

export function MaterialitySection() {
  const { projects, STUDIO_MATERIAL_LIBRARY, additionalText } = useStudio();
  const { locale, pick } = useLanguage();
  const [selectedId, setSelectedId] = useState(STUDIO_MATERIAL_LIBRARY[0].id);

  const active =
    STUDIO_MATERIAL_LIBRARY.find((m) => m.id === selectedId) ||
    STUDIO_MATERIAL_LIBRARY[0];

  return (
    <section className="bg-[#0A0A0A] py-24 lg:py-36 hairline-b">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              {additionalText.MaterialitySection11[locale]}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4] text-balance">
              {additionalText.MaterialitySection12[locale]}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777570]">
            {additionalText.MaterialitySection13[locale]}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Interactive Specimen List */}
          <div className="lg:col-span-6 divide-y divide-[#EDEAE4]/12 border-b border-[#EDEAE4]/12">
            {STUDIO_MATERIAL_LIBRARY.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  className={`group w-full py-6 text-start transition-colors flex items-start gap-5 ${
                    isSelected ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {/* Real Material Swatch */}
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-10 w-10 shrink-0 border transition-transform duration-300 ${
                      isSelected
                        ? 'border-[#EDEAE4] scale-105'
                        : 'border-[#EDEAE4]/20 group-hover:border-[#B3AA9A]'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${item.swatchHex} 0%, ${item.swatchHex} 68%, ${item.accentHex} 100%)`,
                    }}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] tabular-nums tracking-[0.2em] uppercase text-[#B3AA9A]">
                        {item.code} · {pick(item.finishType)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-light text-[#EDEAE4]">
                      {pick(item.name)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#777570]">
                      {pick(item.originNote)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Crossfading Real Project Plate */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#141414] hairline-border">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={pick(active.name)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-6 inset-x-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#B3AA9A]">
                    {active.code} · {pick(active.projectTitle)}
                  </p>
                  <p className="mt-1 font-serif text-xl sm:text-2xl font-light text-[#EDEAE4]">
                    {pick(active.name)}
                  </p>
                </div>

                <Link
                  href={`/projects/${active.projectSlug}`}
                  className="inline-flex min-h-[40px] w-fit items-center gap-2 border border-[#EDEAE4]/35 bg-[#0A0A0A]/60 px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-[#EDEAE4] backdrop-blur-xs transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
                >
                  <span>{additionalText.MaterialitySection14[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
