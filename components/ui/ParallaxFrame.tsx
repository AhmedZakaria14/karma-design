'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  intensity = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);

  if (prefersReduced) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="relative h-[112%] w-full -top-[6%] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
