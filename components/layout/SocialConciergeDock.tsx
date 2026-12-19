'use client';
import { useStudio } from '@/components/Studio';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { STUDIO_CONTACT, buildWhatsAppHref } from '@/data/contact';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getChannelIcon } from '@/components/ui/SocialLinksRow';

export function SocialConciergeDock() {
  const { STUDIO_CONTACT, additionalText, buildWhatsAppHref } = useStudio();
  const { locale, pick } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const quickWaMessage =
    additionalText.SocialConciergeDock1[locale];

  const waHref = buildWhatsAppHref(quickWaMessage);

  return (
    <div className="fixed bottom-5 end-5 sm:bottom-7 sm:end-7 z-[65] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            key="concierge-sheet"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[290px] sm:w-[320px] bg-[#121212]/96 backdrop-blur-md border border-[#EDEAE4]/18 text-[#EDEAE4] shadow-2xl"
            role="dialog"
            aria-label={additionalText.SocialConciergeDock2[locale]}
          >
            <div className="flex items-center justify-between px-5 py-4 hairline-b">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#B3AA9A]">
                  {additionalText.SocialConciergeDock3[locale]}
                </p>
                <p className="mt-0.5 font-serif text-lg font-light text-[#EDEAE4]">
                  {pick(STUDIO_CONTACT.studioName)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={additionalText.SocialConciergeDock4[locale]}
                className="flex h-9 w-9 items-center justify-center border border-[#EDEAE4]/20 text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="divide-y divide-[#EDEAE4]/10 px-5">
              {STUDIO_CONTACT.channels.map((channel) => {
                const Icon = getChannelIcon(channel.id);
                const resolvedHref =
                  channel.id === 'whatsapp' && waHref ? waHref : channel.href;
                const isExternal = Boolean(resolvedHref);

                if (isExternal) {
                  return (
                    <a
                      key={channel.id}
                      href={resolvedHref}
                      target={
                        channel.id === 'phone' || channel.id === 'email'
                          ? undefined
                          : '_blank'
                      }
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-3.5 text-sm text-[#EDEAE4]/90 transition-colors hover:text-[#B3AA9A]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[#B3AA9A]" strokeWidth={1.5} />
                        <span>{pick(channel.shortAction)}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#777570] group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                        strokeWidth={1.5}
                      />
                    </a>
                  );
                }

                return (
                  <Link
                    key={channel.id}
                    href={`/contact?channel=${channel.id}#direct-channels`}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between py-3.5 text-sm text-[#EDEAE4]/90 transition-colors hover:text-[#B3AA9A]"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#B3AA9A]" strokeWidth={1.5} />
                      <span>{pick(channel.shortAction)}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#777570] group-hover:text-[#B3AA9A] rtl:-scale-x-100"
                      strokeWidth={1.5}
                    />
                  </Link>
                );
              })}
            </div>

            <div className="p-4 hairline-t bg-[#0A0A0A]/60">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#EDEAE4] px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#B3AA9A]"
              >
                <span>
                  {additionalText.SocialConciergeDock5[locale]}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={1.5} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet Architectural Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={additionalText.SocialConciergeDock6[locale]}
        className="group inline-flex h-12 items-center gap-2.5 border border-[#EDEAE4]/25 bg-[#0A0A0A]/92 px-4 text-xs tracking-[0.18em] uppercase text-[#EDEAE4] backdrop-blur-md transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A] shadow-xl"
      >
        {open ? (
          <X className="h-4 w-4" strokeWidth={1.6} />
        ) : (
          <MessageCircle className="h-4 w-4 text-[#B3AA9A]" strokeWidth={1.6} />
        )}
        <span className="hidden sm:inline">
          {open
            ? additionalText.SocialConciergeDock7[locale]
            : additionalText.SocialConciergeDock8[locale]}
        </span>
      </button>
    </div>
  );
}
