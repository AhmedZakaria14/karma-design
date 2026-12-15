'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  afterImage: string;
  beforeImage?: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  aspectClassName?: string;
}

export function BeforeAfterSlider({
  afterImage,
  beforeImage,
  beforeLabel,
  afterLabel,
  alt,
  aspectClassName = 'aspect-[16/10]',
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const onPointerMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onPointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [isDragging, updateFromClientX]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      onPointerDown={(e) => {
        setIsDragging(true);
        updateFromClientX(e.clientX);
      }}
      data-cursor="Drag"
      className={`relative w-full overflow-hidden bg-[#141414] select-none touch-none cursor-ew-resize ${aspectClassName}`}
    >
      {/* Realized / After Layer (Full Base) */}
      <Image
        src={afterImage}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 1200px"
        referrerPolicy="no-referrer"
        className="object-cover pointer-events-none"
      />

      {/* Before / Architectural Draft Study Layer */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeImage || afterImage}
          alt={`${alt} — ${beforeLabel}`}
          fill
          sizes="(max-width: 1024px) 100vw, 1200px"
          referrerPolicy="no-referrer"
          className={
            beforeImage
              ? 'object-cover'
              : 'object-cover grayscale contrast-[1.18] brightness-[0.82]'
          }
        />
        {!beforeImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0A0A0A]/25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(237,234,228,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,234,228,0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        )}
      </div>

      {/* Subtle Bottom Scrim for Legible Labels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
      />

      {/* Clean Unboxed Architectural Labels */}
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#EDEAE4]">
        <span>{beforeLabel}</span>
        <span>{afterLabel}</span>
      </div>

      {/* Divider Line & Accessible Handle */}
      <div
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 w-px bg-[#EDEAE4]/80 -translate-x-1/2 pointer-events-none"
      >
        <button
          type="button"
          role="slider"
          aria-label="Compare architectural before and after"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#EDEAE4]/80 bg-[#0A0A0A]/85 text-[#EDEAE4] backdrop-blur-sm transition-transform hover:scale-105"
        >
          <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
