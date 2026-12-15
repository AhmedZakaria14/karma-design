'use client';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CustomCursor() {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 32, stiffness: 360, mass: 0.45 });
  const smoothY = useSpring(mouseY, { damping: 32, stiffness: 360, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute('data-cursor') || '');
        setIsInteractive(true);
        return;
      }

      const clickable = target.closest('a, button, input, select, textarea');
      setLabel('');
      setIsInteractive(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (prefersReduced || !visible) return null;

  const size = label ? 68 : isInteractive ? 36 : 14;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border transition-colors ${
        label
          ? 'border-ink/80 bg-paper/80 backdrop-blur-sm'
          : isInteractive
            ? 'border-umber/70 bg-transparent'
            : 'border-ink/50 bg-transparent'
      }`}
    >
      {label && (
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-ink">
          {label}
        </span>
      )}
    </motion.div>
  );
}
