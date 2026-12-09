'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Loader2,
  Languages as LanguagesIcon,
  Upload,
  X,
} from 'lucide-react';
import type {
  ResumeContent,
  ResumeLanguage,
  ExperienceItem,
  EducationItem,
  SkillItem,
  LanguageItem,
  ProjectItem,
  CertificationItem,
} from '@resumeflow/shared';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { api, ApiError } from '@/lib/api';
import { createId } from '@/lib/utils';

interface SectionEditorProps {
  content: ResumeContent;
  language: ResumeLanguage;
  onChange: (updater: (prev: ResumeContent) => ResumeContent) => void;
}

function handleAiError(err: unknown) {
  if (err instanceof ApiError && err.code === 'AI_NOT_CONFIGURED') {
    toast.error(err.message, { duration: 6000 });
    return;
  }
  toast.error(err instanceof ApiError ? err.message : 'AI request failed. Please try again.');
}

function swapItems<T>(list: T[], idx: number, direction: 'up' | 'down'): T[] {
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[idx], copy[target]] = [copy[target], copy[idx]];
  return copy;
}

/* 1. PERSONAL INFO */
export function PersonalInfoEditor({ content, onChange }: SectionEditorProps) {
  const p = content.personalInfo;

  const updateField = (field: keyof ResumeContent['personalInfo'], value: string) => {
    onChange((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      toast.error('Please upload a PNG, JPG, or WebP image.');
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      toast.error('Image must be smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        {p.photoUrl ? (
          <div className="relative">
            <img src={p.photoUrl} alt="Profile" className="h-14 w-14 rounded-full border object-cover" />
            <button
              type="button"
              onClick={() => updateField('photoUrl', '')}
              className="absolute -right-1 -top-1 rounded-full bg-destructive p-0.5 text-destructive-foreground shadow"
              aria-label="Remove photo"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed bg-muted text-muted-foreground">
            <Upload className="h-4 w-4" />
          </div>
        )}
        <div>
          <Label htmlFor="photo-upload" className="cursor-pointer">
            <span className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-accent">
              <Upload className="h-3.5 w-3.5" />
              {p.photoUrl ? 'Change photo' : 'Upload photo (optional)'}
            </span>
          </Label>
          <input
            id="photo-upload"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handlePhotoUpload}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">PNG, JPG, or WebP up to 1.5 MB</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>Full name</Label>
          <Input
            placeholder="Doniyorbek Tursunov"
            value={p.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>Professional title</Label>
          <Input
            placeholder="Full-Stack Software Engineer"
            value={p.title}
            onChange={(e) => updateField('title', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>Email</Label>
          <Input
            type="email"
            placeholder="name@example.com"
            value={p.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>Phone</Label>
          <Input
            placeholder="+998 90 123 45 67"
            value={p.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>Location</Label>
          <Input
            placeholder="Tashkent, Uzbekistan"
            value={p.location}
            onChange={(e) => updateField('location', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>Website</Label>
          <Input
            placeholder="yourportfolio.dev"
            value={p.website}
            onChange={(e) => updateField('website', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>LinkedIn</Label>
          <Input
            placeholder="linkedin.com/in/username"
            value={p.linkedin}
            onChange={(e) => updateField('linkedin', e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>GitHub</Label>
          <Input
            placeholder="github.com/username"
            value={p.github}
            onChange={(e) => updateField('github', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

/* 2. PROFESSIONAL SUMMARY */
export function SummaryEditor({ content, language, onChange }: SectionEditorProps) {
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [tone, setTone] = useState<'professional' | 'confident' | 'concise' | 'executive'>('professional');

  const runAiSummary = async (mode: 'generate' | 'improve' | 'tone') => {
    if ((mode === 'improve' || mode === 'tone') && !content.summary.trim()) {
      toast.error('Write a brief summary first before improving it.');
      return;
    }
    setAiLoading(mode);
    try {
      const res = await api.ai.summary({
        mode,
        tone,
        language,
        currentSummary: content.summary,
        context: {
          fullName: content.personalInfo.fullName,
          title: content.personalInfo.title,
          skills: content.skills.map((s) => s.name).filter(Boolean),
          experience: content.experience.map((e) => ({
            position: e.position,
            company: e.company,
            description: e.description,
          })),
        },
      });
      onChange((prev) => ({ ...prev, summary: res.summary }));
      toast.success('Summary updated with AI');
    } catch (err) {
      handleAiError(err);
    } finally {
      setAiLoading(null);
    }
  };

  const runTranslate = async () => {
    if (!content.summary.trim()) {
      toast.error('Enter summary text to translate.');
      return;
    }
    const targetLanguage: ResumeLanguage = language === 'en' ? 'uz' : 'en';
    setAiLoading('translate');
    try {
      const res = await api.ai.translate({
        sourceLanguage: language,
        targetLanguage,
        text: content.summary,
      });
      onChange((prev) => ({ ...prev, summary: res.translatedText }));
      toast.success(`Translated to ${targetLanguage === 'uz' ? 'Uzbek' : 'English'}`);
    } catch (err) {
      handleAiError(err);
    } finally {
      setAiLoading(null);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label>Professional summary</Label>
        <div className="flex flex-wrap items-center gap-1.5">
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as typeof tone)}
            className="h-8 rounded-md border border-input bg-background px-2 text-xs"
            aria-label="Summary tone"
          >
            <option value="professional">Professional</option>
            <option value="confident">Confident</option>
            <option value="concise">Concise</option>
            <option value="executive">Executive</option>
          </select>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => runAiSummary('generate')}
            disabled={Boolean(aiLoading)}
          >
            {aiLoading === 'generate' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            Generate
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => runAiSummary('improve')}
            disabled={Boolean(aiLoading)}
          >
            {aiLoading === 'improve' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            Improve
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={runTranslate}
            disabled={Boolean(aiLoading)}
            title="Translate between EN and UZ"
          >
            {aiLoading === 'translate' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <LanguagesIcon className="h-3.5 w-3.5" />
            )}
            {language === 'en' ? 'EN → UZ' : 'UZ → EN'}
          </Button>
        </div>
      </div>

      <Textarea
        rows={5}
        placeholder="Summarize your years of experience, core strengths, and the impact you deliver..."
        value={content.summary}
        onChange={(e) => onChange((prev) => ({ ...prev, summary: e.target.value }))}
      />
    </div>
  );
}

/* 3. WORK EXPERIENCE */
export function ExperienceEditor({ content, language, onChange }: SectionEditorProps) {
  const [aiBusyId, setAiBusyId] = useState<string | null>(null);

  const addItem = () => {
    const next: ExperienceItem = {
      id: createId('exp'),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      bullets: [],
    };
    onChange((prev) => ({ ...prev, experience: [...prev.experience, next] }));
  };

  const updateItem = (id: string, patch: Partial<ExperienceItem>) => {
    onChange((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const removeItem = (id: string) => {
    onChange((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  const runImprove = async (item: ExperienceItem, mode: 'rewrite' | 'concise' | 'action_verbs') => {
    if (!item.description.trim()) {
      toast.error('Add a short description first so AI can improve it.');
      return;
    }
    setAiBusyId(`${item.id}:${mode}`);
    try {
      const res = await api.ai.improveExperience({
        mode,
        language,
        position: item.position,
        company: item.company,
        description: item.description,
      });
      updateItem(item.id, { description: res.description });
      toast.success('Experience description improved');
    } catch (err) {
      handleAiError(err);
    } finally {
      setAiBusyId(null);
    }
  };

  const runGenerateBullets = async (item: ExperienceItem) => {
    if (!item.position.trim() || !item.description.trim()) {
      toast.error('Enter both position and a brief description to generate bullets.');
      return;
    }
    setAiBusyId(`${item.id}:bullets`);
    try {
      const res = await api.ai.generateBullets({
        language,
        position: item.position,
        company: item.company,
        description: item.description,
        count: 4,
      });
      updateItem(item.id, { bullets: [...item.bullets, ...res.bullets] });
      toast.success(`Added ${res.bullets.length} achievement bullets`);
    } catch (err) {
      handleAiError(err);
    } finally {
      setAiBusyId(null);
    }
  };

  return (
    <div className="space-y-4">
      {content.experience.map((item, idx) => (
        <div key={item.id} className="rounded-lg border bg-card p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              Experience #{idx + 1}
            </span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={idx === 0}
                onClick={() =>
                  onChange((prev) => ({ ...prev, experience: swapItems(prev.experience, idx, 'up') }))
                }
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={idx === content.experience.length - 1}
                onClick={() =>
                  onChange((prev) => ({ ...prev, experience: swapItems(prev.experience, idx, 'down') }))
                }
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-destructive hover:text-destructive"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Position</Label>
              <Input
                placeholder="Senior Software Engineer"
                value={item.position}
                onChange={(e) => updateItem(item.id, { position: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Company</Label>
              <Input
                placeholder="Acme Corp"
                value={item.company}
                onChange={(e) => updateItem(item.id, { company: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Location</Label>
              <Input
                placeholder="Tashkent / Remote"
                value={item.location}
                onChange={(e) => updateItem(item.id, { location: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label>Start date</Label>
                <Input
                  placeholder="Jan 2022"
                  value={item.startDate}
                  onChange={(e) => updateItem(item.id, { startDate: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>End date</Label>
                <Input
                  placeholder="Dec 2024"
                  disabled={item.current}
                  value={item.current ? 'Present' : item.endDate}
                  onChange={(e) => updateItem(item.id, { endDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={item.current}
              onChange={(e) => updateItem(item.id, { current: e.target.checked })}
              className="h-4 w-4 rounded accent-primary"
            />
            I currently work here
          </label>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label>Role description</Label>
              <div className="flex flex-wrap gap-1">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-[11px]"
                  disabled={Boolean(aiBusyId)}
                  onClick={() => runImprove(item, 'rewrite')}
                >
                  {aiBusyId === `${item.id}:rewrite` ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                  Rewrite
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-[11px]"
                  disabled={Boolean(aiBusyId)}
                  onClick={() => runImprove(item, 'concise')}
                >
                  Concise
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-[11px]"
                  disabled={Boolean(aiBusyId)}
                  onClick={() => runImprove(item, 'action_verbs')}
                >
                  Action verbs
                </Button>
              </div>
            </div>
            <Textarea
              rows={3}
              placeholder="Briefly describe your responsibilities and scope..."
              value={item.description}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Achievement bullet points</Label>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-[11px]"
                  disabled={Boolean(aiBusyId)}
                  onClick={() => runGenerateBullets(item)}
                >
                  {aiBusyId === `${item.id}:bullets` ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                  AI Bullets
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-[11px]"
                  onClick={() => updateItem(item.id, { bullets: [...item.bullets, ''] })}
                >
                  <Plus className="h-3 w-3" />
                  Add bullet
                </Button>
              </div>
            </div>
            {item.bullets.map((bullet, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2">
                <Input
                  value={bullet}
                  placeholder="Reduced API response latency by 40%..."
                  onChange={(e) => {
                    const nextBullets = [...item.bullets];
                    nextBullets[bIdx] = e.target.value;
                    updateItem(item.id, { bullets: nextBullets });
                  }}
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                  onClick={() => {
                    updateItem(item.id, {
                      bullets: item.bullets.filter((_, i) => i !== bIdx),
                    });
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button type="button" variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" />
        Add work experience
      </Button>
    </div>
  );
}

/* 4. EDUCATION */
export function EducationEditor({ content, onChange }: SectionEditorProps) {
  const addItem = () => {
    const next: EducationItem = {
      id: createId('edu'),
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    onChange((prev) => ({ ...prev, education: [...prev.education, next] }));
  };

  const updateItem = (id: string, patch: Partial<EducationItem>) => {
    onChange((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  return (
    <div className="space-y-4">
      {content.education.map((item, idx) => (
        <div key={item.id} className="rounded-lg border bg-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Education #{idx + 1}</span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={idx === 0}
                onClick={() =>
                  onChange((prev) => ({ ...prev, education: swapItems(prev.education, idx, 'up') }))
                }
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={idx === content.education.length - 1}
                onClick={() =>
                  onChange((prev) => ({ ...prev, education: swapItems(prev.education, idx, 'down') }))
                }
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-destructive"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    education: prev.education.filter((e) => e.id !== item.id),
                  }))
                }
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <Label>Institution</Label>
              <Input
                placeholder="Tashkent University of Information Technologies"
                value={item.institution}
                onChange={(e) => updateItem(item.id, { institution: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Degree</Label>
              <Input
                placeholder="Bachelor of Science"
                value={item.degree}
                onChange={(e) => updateItem(item.id, { degree: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Field of study</Label>
              <Input
                placeholder="Computer Science"
                value={item.fieldOfStudy}
                onChange={(e) => updateItem(item.id, { fieldOfStudy: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Start date</Label>
              <Input
                placeholder="2018"
                value={item.startDate}
                onChange={(e) => updateItem(item.id, { startDate: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>End date</Label>
              <Input
                placeholder="2022"
                value={item.endDate}
                onChange={(e) => updateItem(item.id, { endDate: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Description (optional)</Label>
            <Textarea
              rows={2}
              placeholder="Honors, GPA, coursework, or thesis..."
              value={item.description}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
            />
          </div>
        </div>
      ))}

      <Button type="button" variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" />
        Add education
      </Button>
    </div>
  );
}

/* 5. SKILLS */
export function SkillsEditor({ content, language, onChange }: SectionEditorProps) {
  const [newSkill, setNewSkill] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const addSkill = (name = newSkill) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const item: SkillItem = { id: createId('sk'), name: trimmed };
    onChange((prev) => ({ ...prev, skills: [...prev.skills, item] }));
    if (name === newSkill) setNewSkill('');
  };

  const suggestWithAi = async () => {
    const title = content.personalInfo.title.trim() || content.experience[0]?.position?.trim();
    if (!title) {
      toast.error('Add a professional title first so AI can suggest relevant skills.');
      return;
    }
    setAiLoading(true);
    try {
      const res = await api.ai.suggestSkills({
        language,
        title,
        existingSkills: content.skills.map((s) => s.name),
        experienceSummary: content.summary,
      });
      if (res.skills.length === 0) {
        toast.info('No new skill suggestions found.');
      } else {
        onChange((prev) => ({
          ...prev,
          skills: [
            ...prev.skills,
            ...res.skills.map((name) => ({ id: createId('sk'), name })),
          ],
        }));
        toast.success(`Added ${res.skills.length} suggested skills`);
      }
    } catch (err) {
      handleAiError(err);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Add a skill (e.g. TypeScript, Figma, SQL)"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addSkill();
            }
          }}
        />
        <Button type="button" onClick={() => addSkill()}>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full"
        onClick={suggestWithAi}
        disabled={aiLoading}
      >
        {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
        Suggest skills with AI
      </Button>

      <div className="space-y-2">
        {content.skills.map((skill, idx) => (
          <div key={skill.id} className="flex items-center gap-2 rounded-md border bg-card px-3 py-2">
            <Input
              value={skill.name}
              className="h-8 flex-1 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0"
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  skills: prev.skills.map((s) => (s.id === skill.id ? { ...s, name: e.target.value } : s)),
                }))
              }
            />
            <select
              value={skill.level || ''}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  skills: prev.skills.map((s) =>
                    s.id === skill.id
                      ? { ...s, level: (e.target.value || undefined) as SkillItem['level'] }
                      : s,
                  ),
                }))
              }
              className="h-8 rounded border border-input bg-background px-2 text-xs"
            >
              <option value="">No level</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7"
              disabled={idx === 0}
              onClick={() =>
                onChange((prev) => ({ ...prev, skills: swapItems(prev.skills, idx, 'up') }))
              }
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7"
              disabled={idx === content.skills.length - 1}
              onClick={() =>
                onChange((prev) => ({ ...prev, skills: swapItems(prev.skills, idx, 'down') }))
              }
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-destructive"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  skills: prev.skills.filter((s) => s.id !== skill.id),
                }))
              }
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 6. LANGUAGES */
export function LanguagesEditor({ content, onChange }: SectionEditorProps) {
  const addLang = () => {
    const item: LanguageItem = { id: createId('lang'), name: '', proficiency: 'fluent' };
    onChange((prev) => ({ ...prev, languages: [...prev.languages, item] }));
  };

  return (
    <div className="space-y-3">
      {content.languages.map((lang) => (
        <div key={lang.id} className="flex items-center gap-2 rounded-md border bg-card p-2.5">
          <Input
            placeholder="English"
            value={lang.name}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                languages: prev.languages.map((l) =>
                  l.id === lang.id ? { ...l, name: e.target.value } : l,
                ),
              }))
            }
          />
          <select
            value={lang.proficiency}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                languages: prev.languages.map((l) =>
                  l.id === lang.id
                    ? { ...l, proficiency: e.target.value as LanguageItem['proficiency'] }
                    : l,
                ),
              }))
            }
            className="h-9 rounded-md border border-input bg-background px-2 text-xs"
          >
            <option value="basic">Basic</option>
            <option value="conversational">Conversational</option>
            <option value="fluent">Fluent</option>
            <option value="native">Native</option>
          </select>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="h-8 w-8 shrink-0 text-destructive"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                languages: prev.languages.filter((l) => l.id !== lang.id),
              }))
            }
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" className="w-full" onClick={addLang}>
        <Plus className="h-4 w-4" />
        Add language
      </Button>
    </div>
  );
}

/* 7. PROJECTS */
export function ProjectsEditor({ content, onChange }: SectionEditorProps) {
  const addProject = () => {
    const item: ProjectItem = {
      id: createId('proj'),
      name: '',
      description: '',
      technologies: [],
      url: '',
    };
    onChange((prev) => ({ ...prev, projects: [...prev.projects, item] }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  return (
    <div className="space-y-4">
      {content.projects.map((proj, idx) => (
        <div key={proj.id} className="rounded-lg border bg-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Project #{idx + 1}</span>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-destructive"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  projects: prev.projects.filter((p) => p.id !== proj.id),
                }))
              }
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Project name</Label>
              <Input
                placeholder="OpenMetrics Dashboard"
                value={proj.name}
                onChange={(e) => updateProject(proj.id, { name: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>URL (optional)</Label>
              <Input
                placeholder="github.com/username/project"
                value={proj.url}
                onChange={(e) => updateProject(proj.id, { url: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Description</Label>
            <Textarea
              rows={2}
              placeholder="What did you build and what impact did it have?"
              value={proj.description}
              onChange={(e) => updateProject(proj.id, { description: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <Label>Technologies (comma-separated)</Label>
            <Input
              placeholder="Next.js, TypeScript, PostgreSQL"
              value={proj.technologies.join(', ')}
              onChange={(e) =>
                updateProject(proj.id, {
                  technologies: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" className="w-full" onClick={addProject}>
        <Plus className="h-4 w-4" />
        Add project
      </Button>
    </div>
  );
}

/* 8. CERTIFICATIONS */
export function CertificationsEditor({ content, onChange }: SectionEditorProps) {
  const addCert = () => {
    const item: CertificationItem = {
      id: createId('cert'),
      name: '',
      organization: '',
      date: '',
      url: '',
    };
    onChange((prev) => ({ ...prev, certifications: [...prev.certifications, item] }));
  };

  const updateCert = (id: string, patch: Partial<CertificationItem>) => {
    onChange((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  return (
    <div className="space-y-4">
      {content.certifications.map((cert, idx) => (
        <div key={cert.id} className="rounded-lg border bg-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Certification #{idx + 1}</span>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-destructive"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  certifications: prev.certifications.filter((c) => c.id !== cert.id),
                }))
              }
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Certificate name</Label>
              <Input
                placeholder="AWS Certified Developer"
                value={cert.name}
                onChange={(e) => updateCert(cert.id, { name: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Organization</Label>
              <Input
                placeholder="Amazon Web Services"
                value={cert.organization}
                onChange={(e) => updateCert(cert.id, { organization: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Date</Label>
              <Input
                placeholder="2024"
                value={cert.date}
                onChange={(e) => updateCert(cert.id, { date: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Credential URL (optional)</Label>
              <Input
                placeholder="credly.com/badges/..."
                value={cert.url}
                onChange={(e) => updateCert(cert.id, { url: e.target.value })}
              />
            </div>
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" className="w-full" onClick={addCert}>
        <Plus className="h-4 w-4" />
        Add certification
      </Button>
    </div>
  );
}
