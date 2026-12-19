'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  cursorLabel?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px',
  priority = false,
  className = 'object-cover',
  containerClassName = '',
  objectPosition,
  cursorLabel,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center bg-[#181818] text-[#777570] ${
          fill ? 'h-full w-full' : ''
        } ${containerClassName}`}
      >
        <div className="px-6 text-center">
          <p className="font-serif text-sm tracking-widest uppercase text-[#B3AA9A]">
            Karma Ahmed Design
          </p>
          <p className="mt-2 text-xs text-[#777570]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#141414] ${fill ? 'h-full w-full' : ''} ${containerClassName}`}
      data-cursor={cursorLabel}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={className}
      />
    </div>
  );
}
