'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Aceternity-inspired soft radial spotlight for hero depth.
 * Subtle enough to keep typography crisp and high-contrast.
 */
export function Spotlight({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn(
        'pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full print:hidden',
        className,
      )}
      style={{
        background:
          'radial-gradient(closest-side, hsl(var(--primary) / 0.12), hsl(var(--primary) / 0.03) 55%, transparent 100%)',
      }}
    />
  );
}
