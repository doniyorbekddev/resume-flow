'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HoverSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Aceternity-style hover card with a subtle cursor-tracking radial spotlight
 * and snappy 0.2s Framer Motion elevation.
 */
export function HoverSpotlightCard({ children, className }: HoverSpotlightCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className={cn(
        'relative overflow-hidden rounded-lg border bg-card shadow-sm transition-colors duration-150 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-primary/40',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-lg transition-opacity duration-150 print:hidden"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, hsl(var(--primary) / 0.14), transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}
