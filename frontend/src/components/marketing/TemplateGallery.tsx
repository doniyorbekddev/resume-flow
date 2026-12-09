'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';

/**
 * Client-side style filter over server-rendered template cards.
 * All cards are present in the initial HTML; filtering only hides them visually.
 */
export function TemplateGallery({
  filters,
  allLabel,
  filterLabel,
  items,
}: {
  filters: Array<{ id: string; label: string }>;
  allLabel: string;
  filterLabel: string;
  items: Array<{ id: string; category: string; card: React.ReactNode }>;
}) {
  const [category, setCategory] = useState('all');

  return (
    <>
      <div role="group" aria-label={filterLabel} className="mt-6 flex flex-wrap gap-2">
        {[{ id: 'all', label: allLabel }, ...filters].map((f) => (
          <Button
            key={f.id}
            type="button"
            size="sm"
            variant={category === f.id ? 'default' : 'outline'}
            aria-pressed={category === f.id}
            onClick={() => setCategory(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} hidden={category !== 'all' && item.category !== category}>
            {item.card}
          </div>
        ))}
      </div>
    </>
  );
}
