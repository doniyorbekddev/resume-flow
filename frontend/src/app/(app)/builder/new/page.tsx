'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import {
  TEMPLATES,
  TEMPLATE_IDS,
  createEmptyResumeContent,
  createDefaultThemeSettings,
  type ResumeContent,
  type TemplateId,
  type ResumeLanguage,
} from '@resumeflow/shared';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  PersonalInfoEditor,
  SummaryEditor,
  ExperienceEditor,
  EducationEditor,
  SkillsEditor,
  LanguagesEditor,
  ProjectsEditor,
  CertificationsEditor,
} from '@/components/editor/SectionEditors';
import { ScaledResumeThumbnail } from '@/components/templates/ScaledResumeThumbnail';
import { api, ApiError } from '@/lib/api';

const STEPS = [
  { id: 'personal', label: '1. Personal Info' },
  { id: 'summary', label: '2. Summary' },
  { id: 'experience', label: '3. Experience' },
  { id: 'education', label: '4. Education' },
  { id: 'skills', label: '5. Skills' },
  { id: 'languages', label: '6. Languages' },
  { id: 'projects', label: '7. Projects' },
  { id: 'certifications', label: '8. Certifications' },
] as const;

function WizardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const initialTplParam = searchParams.get('template') as TemplateId | null;
  const initialTemplate: TemplateId =
    initialTplParam && TEMPLATE_IDS.includes(initialTplParam) ? initialTplParam : 'modern';

  const [stepIndex, setStepIndex] = useState(0);
  const [title, setTitle] = useState('My Professional CV');
  const [templateId, setTemplateId] = useState<TemplateId>(initialTemplate);
  const [language, setLanguage] = useState<ResumeLanguage>('en');
  const [content, setContent] = useState<ResumeContent>(createEmptyResumeContent);
  const [isSaving, setIsSaving] = useState(false);

  const selectedTpl = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[1];
  const themeSettings = createDefaultThemeSettings(selectedTpl.defaultAccent);

  const handleCreate = async () => {
    setIsSaving(true);
    try {
      const res = await api.resumes.create({
        title: title.trim() || 'Untitled Resume',
        templateId,
        language,
        status: 'DRAFT',
        themeSettings,
        content,
      });
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      toast.success('CV created! Opening full editor...');
      router.push(`/builder/${res.resume.id}`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Failed to create resume');
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Guided CV Wizard</h1>
              <p className="text-xs text-muted-foreground">
                Fill in what you have — all sections except your title are optional.
              </p>
            </div>
          </div>

          <Button onClick={handleCreate} disabled={isSaving}>
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
            Save &amp; Open Editor
          </Button>
        </div>

        {/* Stepper */}
        <div className="mb-6 flex gap-1.5 overflow-x-auto pb-2">
          {STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`shrink-0 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === stepIndex
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Setup bar on step 0 */}
            {stepIndex === 0 && (
              <div className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-3">
                <div className="space-y-1">
                  <Label>CV Title</Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Software Engineer CV"
                  />
                </div>
                <div className="space-y-1">
                  <Label>Template</Label>
                  <select
                    value={templateId}
                    onChange={(e) => setTemplateId(e.target.value as TemplateId)}
                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
                  >
                    {TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <Label>CV Language</Label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as ResumeLanguage)}
                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
                  >
                    <option value="en">English</option>
                    <option value="uz">O&apos;zbekcha</option>
                  </select>
                </div>
              </div>
            )}

            <div className="rounded-lg border bg-card p-5">
              <h2 className="mb-4 text-base font-semibold">{STEPS[stepIndex].label}</h2>

              {stepIndex === 0 && (
                <PersonalInfoEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 1 && (
                <SummaryEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 2 && (
                <ExperienceEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 3 && (
                <EducationEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 4 && (
                <SkillsEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 5 && (
                <LanguagesEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 6 && (
                <ProjectsEditor content={content} language={language} onChange={setContent} />
              )}
              {stepIndex === 7 && (
                <CertificationsEditor content={content} language={language} onChange={setContent} />
              )}
            </div>

            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              {stepIndex < STEPS.length - 1 ? (
                <Button type="button" onClick={() => setStepIndex((i) => i + 1)}>
                  Next step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="button" onClick={handleCreate} disabled={isSaving}>
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  Finish &amp; Open Editor
                </Button>
              )}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24 rounded-lg border bg-card p-4">
              <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Live Preview</span>
                <span>{selectedTpl.name}</span>
              </div>
              <div className="overflow-hidden rounded border">
                <ScaledResumeThumbnail
                  templateId={templateId}
                  language={language}
                  themeSettings={themeSettings}
                  content={content}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function NewResumeWizardPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading wizard...</div>}>
        <WizardInner />
      </Suspense>
    </ProtectedRoute>
  );
}
