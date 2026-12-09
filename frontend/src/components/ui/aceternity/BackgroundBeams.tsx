'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Subtle Aceternity-inspired background grid & animated SVG light beams.
 * Designed strictly for marketing/landing sections; hidden during print.
 */
export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden print:hidden',
        className,
      )}
    >
      {/* Subtle architectural dot/line grid with radial mask */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 55%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 55%, transparent 100%)',
        }}
      />

      {/* Restrained diagonal SVG beams */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="rf-beam-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M-100 80 C 260 180, 540 20, 1280 260"
          stroke="url(#rf-beam-1)"
          strokeWidth="1.5"
          initial={{ pathLength: 0.2, pathOffset: 0, opacity: 0.4 }}
          animate={{ pathOffset: [0, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M-80 340 C 320 220, 680 420, 1260 140"
          stroke="url(#rf-beam-1)"
          strokeWidth="1.2"
          initial={{ pathLength: 0.25, pathOffset: 0.4, opacity: 0.35 }}
          animate={{ pathOffset: [0.4, 1.4] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  );
}
