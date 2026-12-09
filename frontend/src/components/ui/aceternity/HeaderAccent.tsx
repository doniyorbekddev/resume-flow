'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Ultra-lightweight Aceternity-style header accent: faint dot grid and
 * low-opacity radial spotlight. Strictly decorative and hidden when printing.
 */
export function HeaderAccent({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden select-none print:hidden',
        className,
      )}
    >
      {/* Faint dot grid */}
      <div
        className="absolute inset-0 opacity-40 dark:opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(hsl(var(--foreground) / 0.14) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          maskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)',
        }}
      />
      {/* Low-opacity radial spotlight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="absolute -top-12 left-1/3 h-32 w-96 -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, hsl(var(--primary) / 0.16), transparent 75%)',
        }}
      />
    </div>
  );
}
