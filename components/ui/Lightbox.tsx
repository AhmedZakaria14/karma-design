'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const { t } = useLanguage();
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);
  const zoomed = activeIndex !== null && zoomedIndex === activeIndex;

  const toggleZoom = () => {
    if (activeIndex === null) return;
    setZoomedIndex((prev) => (prev === activeIndex ? null : activeIndex));
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  const current = activeIndex !== null ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          key="kad-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex flex-col bg-[#0A0A0A]/96 backdrop-blur-md text-[#EDEAE4]"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
        >
          {/* Top Bar */}
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 px-4 sm:px-6 md:px-10 hairline-b">
            <span className="text-xs tabular-nums tracking-[0.2em] text-[#B3AA9A] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>

            <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={toggleZoom}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 border border-[#EDEAE4]/20 px-3 text-xs tracking-[0.16em] uppercase text-[#EDEAE4]/85 transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
                aria-label={zoomed ? t.lightbox.zoomOut : t.lightbox.zoomIn}
              >
                {zoomed ? (
                  <ZoomOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                ) : (
                  <ZoomIn className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                )}
                <span className="hidden sm:inline">
                  {zoomed ? t.lightbox.zoomOut : t.lightbox.zoomIn}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 border border-[#EDEAE4]/30 bg-[#181818] px-3 text-xs tracking-[0.16em] uppercase text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
                aria-label={t.lightbox.close}
              >
                <span className="hidden sm:inline">{t.lightbox.close}</span>
                <X className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-16 py-6">
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                className="absolute left-3 sm:left-6 z-10 flex h-12 w-12 items-center justify-center border border-[#EDEAE4]/15 bg-[#0A0A0A]/75 text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
                aria-label={t.lightbox.previous}
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
            )}

            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: zoomed ? 1.45 : 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={toggleZoom}
              className="relative h-full w-full max-w-[1280px] cursor-zoom-in"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % images.length)}
                className="absolute right-3 sm:right-6 z-10 flex h-12 w-12 items-center justify-center border border-[#EDEAE4]/15 bg-[#0A0A0A]/75 text-[#EDEAE4] transition-colors hover:border-[#B3AA9A] hover:text-[#B3AA9A]"
                aria-label={t.lightbox.next}
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Caption Bar */}
          <div className="px-6 md:px-10 py-4 hairline-t text-center">
            <p className="text-xs sm:text-sm text-[#B3AA9A]">
              {current.caption || current.alt}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
