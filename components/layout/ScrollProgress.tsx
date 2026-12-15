'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[1.5px] origin-left rtl:origin-right bg-umber/85"
    />
  );
}
