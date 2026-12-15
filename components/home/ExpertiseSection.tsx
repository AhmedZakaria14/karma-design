'use client';
import { useStudio } from '@/components/Studio';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { Reveal } from '@/components/ui/Reveal';

export function ExpertiseSection() {
  const { services } = useStudio();
  const { t, pick } = useLanguage();
  const [activeId, setActiveId] = useState(services[0].id);

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section className="bg-[#181818] py-24 lg:py-36 hairline-y">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 hairline-b">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#B3AA9A]">
              04 · {t.sections.expertise}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#EDEAE4]">
              {t.sections.expertise}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#B3AA9A]">
              {t.sections.expertiseSubtitle}
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#EDEAE4] transition-colors hover:text-[#B3AA9A] whitespace-nowrap shrink-0"
          >
            <span>{t.sections.exploreServices}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Interactive Editorial Discipline Index */}
          <div className="lg:col-span-7 divide-y divide-[#EDEAE4]/12 border-b border-[#EDEAE4]/12">
            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <Link
                  key={service.id}
                  href={`/services#${service.id}`}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 py-6 transition-colors"
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className={`text-xs tabular-nums transition-colors ${
                        isActive ? 'text-[#B3AA9A]' : 'text-[#777570]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3
                      className={`font-serif text-2xl sm:text-3xl font-light transition-colors ${
                        isActive
                          ? 'text-[#EDEAE4]'
                          : 'text-[#EDEAE4]/75 group-hover:text-[#EDEAE4]'
                      }`}
                    >
                      {pick(service.title)}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 ps-10 sm:ps-0">
                    <span className="max-w-xs text-xs sm:text-sm text-[#777570] transition-colors group-hover:text-[#B3AA9A]">
                      {pick(service.shortLine)}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-all rtl:-scale-x-100 ${
                        isActive
                          ? 'text-[#B3AA9A] opacity-100'
                          : 'text-[#777570] opacity-40 group-hover:opacity-100'
                      }`}
                      strokeWidth={1.5}
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Sticky Architectural Preview Plate on Desktop */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0E0E0E]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeService.previewImage}
                    alt={pick(activeService.title)}
                    fill
                    sizes="42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-6 inset-x-6">
                <p className="text-xs tabular-nums tracking-[0.2em] uppercase text-[#B3AA9A]">
                  {activeService.number} · {pick(activeService.title)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EDEAE4]/90">
                  {pick(activeService.shortLine)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
