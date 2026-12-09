'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Save,
  Download,
  Printer,
  Sparkles,
  Loader2,
  Undo2,
  Redo2,
  LayoutTemplate,
  SlidersHorizontal,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  User,
  AlignLeft,
  Briefcase,
  GraduationCap,
  Wrench,
  Globe,
  FolderGit2,
  Award,
} from 'lucide-react';
import {
  TEMPLATES,
  ACCENT_COLORS,
  FONT_FAMILIES,
  RESUME_SECTION_LABELS,
  SHOWCASE_SAMPLE_CONTENT,
  type TemplateId,
  type FontFamily,
  type FontSize,
  type ResumeLanguage,
  type SectionKey,
} from '@resumeflow/shared';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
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
import { ResumePreview } from '@/components/templates/ResumePreview';
import { HoverSpotlightCard, HeaderAccent } from '@/components/ui/aceternity';
import { useEditorStore } from '@/store/editorStore';
import { api, ApiError } from '@/lib/api';
import { useI18n } from '@/lib/i18n';

type EditorTab =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'languages'
  | 'projects'
  | 'certifications';

const EDITOR_SECTIONS: Array<{ id: EditorTab; label: string; icon: React.ElementType }> = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'summary', label: 'Summary', icon: AlignLeft },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'languages', label: 'Languages', icon: Globe },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certifications', label: 'Certifications', icon: Award },
];

function EditorWorkspace() {
  const params = useParams<{ id: string }>();
  const resumeId = params.id;
  const queryClient = useQueryClient();
  const { t } = useI18n();

  const store = useEditorStore();
  const [activeTab, setActiveTab] = useState<EditorTab>('personal');
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [designDialogOpen, setDesignDialogOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: resume, isLoading, isError } = useQuery({
    queryKey: ['resume', resumeId],
    queryFn: async () => {
      const res = await api.resumes.get(resumeId);
      return res.resume;
    },
    enabled: Boolean(resumeId),
  });

  useEffect(() => {
    if (resume) {
      store.loadResume(resume);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resume?.id]);

  const performSave = useCallback(
    async (silent = false) => {
      const state = useEditorStore.getState();
      if (!state.resumeId) return;
      const savingRevision = state.revision;
      state.setSaveStatus('saving');
      try {
        await api.resumes.update(state.resumeId, {
          title: state.title.trim() || 'Untitled Resume',
          templateId: state.templateId,
          language: state.language,
          status: state.status,
          themeSettings: state.themeSettings,
          content: state.content,
        });
        useEditorStore.getState().markSaved(savingRevision);
        queryClient.invalidateQueries({ queryKey: ['resumes'] });
        if (!silent) toast.success('Resume saved');
      } catch (err) {
        useEditorStore.getState().setSaveStatus('error');
        if (!silent) {
          toast.error(err instanceof ApiError ? err.message : 'Failed to save resume');
        }
      }
    },
    [queryClient],
  );

  // Debounced autosave whenever state becomes unsaved
  useEffect(() => {
    if (store.saveStatus !== 'unsaved' || !store.resumeId) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      performSave(true);
    }, 1200);
    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
  }, [store.saveStatus, store.resumeId, store.revision, performSave]);

  // Backup unsaved changes in localStorage so template switches / refreshes never lose work
  useEffect(() => {
    if (!store.resumeId || typeof window === 'undefined') return;
    const key = `rf_draft_${store.resumeId}`;
    if (store.saveStatus === 'unsaved') {
      try {
        window.localStorage.setItem(
          key,
          JSON.stringify({
            title: store.title,
            templateId: store.templateId,
            language: store.language,
            themeSettings: store.themeSettings,
            content: store.content,
            updatedAt: Date.now(),
          }),
        );
      } catch {
        // Ignore storage quota errors
      }
    } else if (store.saveStatus === 'saved') {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore
      }
    }
  }, [store.resumeId, store.saveStatus, store.revision, store.title, store.templateId, store.language, store.themeSettings, store.content]);

  const handleLoadSampleData = () => {
    store.updateContent(() => structuredClone(SHOWCASE_SAMPLE_CONTENT));
    toast.success('Sample CV data loaded');
  };

  // Warn before closing or refreshing the browser tab with unsaved changes
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      const { saveStatus } = useEditorStore.getState();
      if (saveStatus === 'unsaved' || saveStatus === 'saving') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, []);

  const handleExportPdf = async () => {
    if (!store.resumeId) return;
    setIsExporting(true);
    try {
      // Ensure latest edits are saved before rendering PDF on backend
      if (store.saveStatus === 'unsaved') {
        await performSave(true);
      }
      const { blob, filename } = await api.resumes.exportPdf(store.resumeId);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast.success(`Downloaded ${filename}`);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'PDF export failed');
    } finally {
      setIsExporting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-12 w-full" />
        <div className="grid gap-6 lg:grid-cols-12">
          <Skeleton className="h-[600px] lg:col-span-5" />
          <Skeleton className="h-[600px] lg:col-span-7" />
        </div>
      </div>
    );
  }

  if (isError || !resume) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="h-8 w-8 text-destructive" />
        <h1 className="mt-3 text-lg font-semibold">Resume not found</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          This resume does not exist or you do not have permission to edit it.
        </p>
        <Link href="/dashboard" className="mt-4">
          <Button variant="outline">Back to dashboard</Button>
        </Link>
      </div>
    );
  }

  const sectionLabels = RESUME_SECTION_LABELS[store.language] ?? RESUME_SECTION_LABELS.en;

  return (
    <>
    <div className="flex h-screen flex-col overflow-hidden bg-muted/20 dark:bg-neutral-950 print:hidden">
      {/* Top Toolbar */}
      <header className="relative flex h-14 shrink-0 items-center justify-between gap-2 overflow-hidden border-b bg-background px-3 dark:border-zinc-800 dark:bg-neutral-950 sm:px-4">
        <HeaderAccent />
        <div className="relative z-10 flex min-w-0 items-center gap-2">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" title="Back to dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <Input
            value={store.title}
            onChange={(e) => store.setTitle(e.target.value)}
            className="h-8 w-40 border-transparent bg-transparent px-2 text-sm font-semibold shadow-none hover:border-input focus-visible:border-input sm:w-56"
            aria-label="Resume title"
          />
          <span className="hidden items-center gap-1.5 text-xs text-muted-foreground md:inline-flex">
            {store.saveStatus === 'saving' && (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {t.editor.saving}
              </>
            )}
            {store.saveStatus === 'saved' && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {t.editor.saved}
              </>
            )}
            {store.saveStatus === 'unsaved' && <span>{t.editor.unsaved}</span>}
            {store.saveStatus === 'error' && (
              <span className="text-destructive">{t.editor.error}</span>
            )}
          </span>
        </div>

        <div className="relative z-10 flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 sm:inline-flex"
            disabled={store.past.length === 0}
            onClick={store.undo}
            title="Undo"
          >
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 sm:inline-flex"
            disabled={store.future.length === 0}
            onClick={store.redo}
            title="Redo"
          >
            <Redo2 className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleLoadSampleData}
            title="Load sample resume data for quick preview"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden xl:inline">Sample</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setTemplateDialogOpen(true)}
          >
            <LayoutTemplate className="h-4 w-4" />
            <span className="hidden md:inline">{t.editor.templates}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setDesignDialogOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden md:inline">{t.editor.settings}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => performSave(false)}
            disabled={store.saveStatus === 'saving'}
          >
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="hidden h-8 w-8 sm:inline-flex"
            onClick={() => window.print()}
            title="Print / Save via browser"
          >
            <Printer className="h-4 w-4" />
          </Button>

          <Button type="button" size="sm" onClick={handleExportPdf} disabled={isExporting}>
            {isExporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            <span className="hidden sm:inline">{t.editor.downloadPdf}</span>
          </Button>
        </div>
      </header>

      {/* Mobile Edit / Preview Switcher */}
      <div className="flex border-b bg-background p-1.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileView('edit')}
          className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
            mobileView === 'edit' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
          }`}
        >
          {t.editor.editTab}
        </button>
        <button
          type="button"
          onClick={() => setMobileView('preview')}
          className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
            mobileView === 'preview' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
          }`}
        >
          {t.editor.previewTab}
        </button>
      </div>

      {/* Main Split Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Editor Panel */}
        <div
          className={`flex w-full flex-col border-r bg-background dark:border-zinc-800 dark:bg-neutral-950 lg:w-[48%] xl:w-[45%] ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Section tabs */}
          <div className="flex gap-1 overflow-x-auto border-b px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/50">
            {EDITOR_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const active = activeTab === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveTab(sec.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {sec.label}
                </button>
              );
            })}
          </div>

          {/* Active Section Form */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                {activeTab === 'personal' && (
                  <PersonalInfoEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'summary' && (
                  <SummaryEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'experience' && (
                  <ExperienceEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'education' && (
                  <EducationEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'skills' && (
                  <SkillsEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'languages' && (
                  <LanguagesEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'projects' && (
                  <ProjectsEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
                {activeTab === 'certifications' && (
                  <CertificationsEditor
                    content={store.content}
                    language={store.language}
                    onChange={store.updateContent}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Live Preview Pane */}
        <div
          className={`flex-1 overflow-y-auto bg-muted/40 p-4 dark:bg-zinc-900/70 sm:p-8 ${
            mobileView === 'edit' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="mx-auto max-w-[720px]">
            <div className="overflow-hidden rounded-lg border bg-white text-neutral-900 shadow-lg dark:border-zinc-800">
              <ScaledResumeThumbnail
                templateId={store.templateId}
                language={store.language}
                themeSettings={store.themeSettings}
                content={store.content}
                fullHeight
              />
            </div>
          </div>
        </div>
      </div>

      {/* Template Switcher Dialog */}
      <Dialog
        open={templateDialogOpen}
        onClose={() => setTemplateDialogOpen(false)}
        title="Choose a template"
        description="Switch layouts anytime without losing your CV data."
        className="max-w-3xl"
      >
        <div className="grid max-h-[65vh] gap-4 overflow-y-auto pr-1 sm:grid-cols-3">
          {TEMPLATES.map((tpl) => {
            const active = store.templateId === tpl.id;
            return (
              <HoverSpotlightCard
                key={tpl.id}
                className={active ? 'border-primary ring-2 ring-primary/30' : 'hover:border-primary/50'}
              >
                <button
                  type="button"
                  onClick={() => {
                    store.setTemplateId(tpl.id as TemplateId);
                    store.updateThemeSettings({ accentColor: tpl.defaultAccent });
                    setTemplateDialogOpen(false);
                  }}
                  className="flex h-full w-full flex-col text-left"
                >
                  <div className="border-b bg-muted/40 p-2">
                    <ScaledResumeThumbnail
                      templateId={tpl.id}
                      language={store.language}
                      themeSettings={{ ...store.themeSettings, accentColor: tpl.defaultAccent }}
                      content={store.content}
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="text-xs font-semibold">{tpl.name}</div>
                    <div className="text-[11px] text-muted-foreground">{tpl.tagline}</div>
                  </div>
                </button>
              </HoverSpotlightCard>
            );
          })}
        </div>
      </Dialog>

      {/* Design & Section Visibility Dialog */}
      <Dialog
        open={designDialogOpen}
        onClose={() => setDesignDialogOpen(false)}
        title="Design, Language & Sections"
        description="Customize typography, accent color, CV language, and section order."
        className="max-w-lg"
      >
        <div className="max-h-[70vh] space-y-5 overflow-y-auto pr-1">
          {/* Accent Color */}
          <div className="space-y-2">
            <Label>Accent color</Label>
            <div className="flex flex-wrap gap-2">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.name}
                  onClick={() => store.updateThemeSettings({ accentColor: c.value })}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${
                    store.themeSettings.accentColor === c.value
                      ? 'scale-110 border-foreground'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>

          {/* Font, Size, CV Language, Status */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label>Font family</Label>
              <select
                value={store.themeSettings.fontFamily}
                onChange={(e) => store.updateThemeSettings({ fontFamily: e.target.value as FontFamily })}
                className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm capitalize"
              >
                {FONT_FAMILIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <Label>Font size</Label>
              <select
                value={store.themeSettings.fontSize}
                onChange={(e) => store.updateThemeSettings({ fontSize: e.target.value as FontSize })}
                className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
              >
                <option value="sm">Compact</option>
                <option value="md">Standard</option>
                <option value="lg">Comfortable</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>CV Content Language</Label>
              <select
                value={store.language}
                onChange={(e) => store.setLanguage(e.target.value as ResumeLanguage)}
                className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
              >
                <option value="en">English</option>
                <option value="uz">O&apos;zbekcha</option>
              </select>
            </div>
            <div className="space-y-1">
              <Label>Resume Status</Label>
              <select
                value={store.status}
                onChange={(e) => store.setStatus(e.target.value as 'DRAFT' | 'PUBLISHED')}
                className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-sm"
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Ready / Published</option>
              </select>
            </div>
          </div>

          {/* Section Order & Visibility */}
          <div className="space-y-2">
            <Label>Section order &amp; visibility</Label>
            <div className="divide-y rounded-md border">
              {store.themeSettings.sectionOrder.map((sec, idx) => {
                const isHidden = store.themeSettings.hiddenSections.includes(sec);
                return (
                  <div key={sec} className="flex items-center justify-between px-3 py-2 text-xs">
                    <span className={isHidden ? 'text-muted-foreground line-through' : 'font-medium'}>
                      {sectionLabels[sec as SectionKey] ?? sec}
                    </span>
                    <div className="flex items-center gap-1">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        disabled={idx === 0}
                        onClick={() => store.moveSection(sec, 'up')}
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        disabled={idx === store.themeSettings.sectionOrder.length - 1}
                        onClick={() => store.moveSection(sec, 'down')}
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7"
                        onClick={() => store.toggleSectionVisibility(sec)}
                        title={isHidden ? 'Show section' : 'Hide section'}
                      >
                        {isHidden ? <EyeOff className="h-3.5 w-3.5 text-muted-foreground" /> : <Eye className="h-3.5 w-3.5" />}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Dialog>
    </div>

    {/* Clean print-only A4 output when using browser Print / Save as PDF */}
    <div className="hidden print:block">
      <ResumePreview
        templateId={store.templateId}
        language={store.language}
        themeSettings={store.themeSettings}
        content={store.content}
      />
    </div>
    </>
  );
}

export default function ResumeBuilderPage() {
  return (
    <ProtectedRoute>
      <EditorWorkspace />
    </ProtectedRoute>
  );
}
