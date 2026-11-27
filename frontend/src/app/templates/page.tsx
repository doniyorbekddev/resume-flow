'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TEMPLATES,
  SHOWCASE_SAMPLE_CONTENT,
  createDefaultThemeSettings,
  type TemplateMetadata,
} from '@resumeflow/shared';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScaledResumeThumbnail } from '@/components/templates/ScaledResumeThumbnail';
import { useAuth } from '@/hooks/useAuth';
import { ArrowRight } from 'lucide-react';

const CATEGORIES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All templates' },
  { id: 'traditional', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'executive', label: 'Executive' },
  { id: 'creative', label: 'Creative' },
  { id: 'ats', label: 'ATS Friendly' },
];

export default function TemplatesGalleryPage() {
  const { isAuthenticated } = useAuth();
  const [category, setCategory] = useState('all');

  const filtered: TemplateMetadata[] =
    category === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight">Resume Templates</h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Every template is rendered in real A4 proportions and shares the same CV data model — switch anytime without losing content.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              type="button"
              size="sm"
              variant={category === cat.id ? 'default' : 'outline'}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => (
            <div key={tpl.id} className="flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm">
              <div className="border-b bg-muted/40 p-4">
                <div className="overflow-hidden rounded border bg-white shadow-xs">
                  <ScaledResumeThumbnail
                    templateId={tpl.id}
                    language="en"
                    themeSettings={createDefaultThemeSettings(tpl.defaultAccent)}
                    content={SHOWCASE_SAMPLE_CONTENT}
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold">{tpl.name}</h2>
                    <Badge variant="secondary">ATS {tpl.atsScore}</Badge>
                  </div>
                  <p className="mt-1 text-xs font-medium text-primary">{tpl.tagline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{tpl.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tpl.recommendedFor.map((role) => (
                      <Badge key={role} variant="outline" className="text-[11px]">
                        {role}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href={isAuthenticated ? `/builder/new?template=${tpl.id}` : `/register?template=${tpl.id}`}
                  >
                    <Button className="w-full gap-1.5">
                      Use this template
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
