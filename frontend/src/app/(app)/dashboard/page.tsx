'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  Plus,
  FileText,
  Copy,
  Trash2,
  Pencil,
  Sparkles,
  Clock,
  Loader2,
  FolderOpen,
} from 'lucide-react';
import { TEMPLATES, type ResumeDTO } from '@resumeflow/shared';
import { ProtectedRoute } from '@/features/auth/ProtectedRoute';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { ScaledResumeThumbnail } from '@/components/templates/ScaledResumeThumbnail';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/lib/i18n';
import { formatRelativeDate } from '@/lib/utils';

function DashboardContent() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { t } = useI18n();

  const [renameTarget, setRenameTarget] = useState<ResumeDTO | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ResumeDTO | null>(null);

  const { data: resumes = [], isLoading, isError } = useQuery({
    queryKey: ['resumes'],
    queryFn: async () => {
      const res = await api.resumes.list();
      return res.resumes;
    },
  });

  const createBlankMutation = useMutation({
    mutationFn: () =>
      api.resumes.create({
        title: 'Untitled Resume',
        templateId: 'modern',
        language: 'en',
      }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      router.push(`/builder/${res.resume.id}`);
    },
    onError: (err) => {
      toast.error(err instanceof ApiError ? err.message : 'Failed to create resume');
    },
  });

  const duplicateMutation = useMutation({
    mutationFn: (id: string) => api.resumes.duplicate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      toast.success('Resume duplicated');
    },
    onError: (err) => {
      toast.error(err instanceof ApiError ? err.message : 'Failed to duplicate resume');
    },
  });

  const renameMutation = useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) => api.resumes.update(id, { title }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      setRenameTarget(null);
      toast.success('Resume renamed');
    },
    onError: (err) => {
      toast.error(err instanceof ApiError ? err.message : 'Failed to rename resume');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.resumes.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      setDeleteTarget(null);
      toast.success('Resume deleted');
    },
    onError: (err) => {
      toast.error(err instanceof ApiError ? err.message : 'Failed to delete resume');
    },
  });

  const publishedCount = resumes.filter((r) => r.status === 'PUBLISHED').length;
  const draftCount = resumes.length - publishedCount;

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t.dashboard.welcome}, {user?.fullName.split(' ')[0]}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{t.dashboard.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="outline"
              onClick={() => createBlankMutation.mutate()}
              disabled={createBlankMutation.isPending}
            >
              {createBlankMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {t.dashboard.quickBlank}
            </Button>
            <Link href="/builder/new">
              <Button>
                <Sparkles className="h-4 w-4" />
                {t.dashboard.wizardCta}
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border bg-card p-5">
            <p className="text-xs font-medium text-muted-foreground">{t.dashboard.totalResumes}</p>
            <p className="mt-2 text-2xl font-bold">{isLoading ? '—' : resumes.length}</p>
          </div>
          <div className="rounded-lg border bg-card p-5">
            <p className="text-xs font-medium text-muted-foreground">{t.dashboard.published}</p>
            <p className="mt-2 text-2xl font-bold">{isLoading ? '—' : publishedCount}</p>
          </div>
          <div className="rounded-lg border bg-card p-5">
            <p className="text-xs font-medium text-muted-foreground">{t.dashboard.drafts}</p>
            <p className="mt-2 text-2xl font-bold">{isLoading ? '—' : draftCount}</p>
          </div>
        </div>

        {/* Content */}
        <div className="mt-8">
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg border bg-card p-4 space-y-3">
                  <Skeleton className="aspect-[794/1123] w-full" />
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center">
              <p className="text-sm font-medium text-destructive">Failed to load your resumes.</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => queryClient.invalidateQueries({ queryKey: ['resumes'] })}
              >
                Retry
              </Button>
            </div>
          ) : resumes.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FolderOpen className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">{t.dashboard.emptyTitle}</h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {t.dashboard.emptySubtitle}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/builder/new">
                  <Button>
                    <Sparkles className="h-4 w-4" />
                    Start guided wizard
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => createBlankMutation.mutate()}
                  disabled={createBlankMutation.isPending}
                >
                  <FileText className="h-4 w-4" />
                  Create blank CV
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {resumes.map((resume) => {
                const tplName =
                  TEMPLATES.find((tpl) => tpl.id === resume.templateId)?.name ?? resume.templateId;
                return (
                  <div
                    key={resume.id}
                    className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-md"
                  >
                    <Link
                      href={`/builder/${resume.id}`}
                      className="block border-b bg-muted/40 p-4 transition-colors hover:bg-muted/60"
                    >
                      <div className="overflow-hidden rounded border bg-white shadow-xs">
                        <ScaledResumeThumbnail
                          templateId={resume.templateId}
                          language={resume.language}
                          themeSettings={resume.themeSettings}
                          content={resume.content}
                        />
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/builder/${resume.id}`}
                            className="line-clamp-1 font-semibold hover:text-primary"
                          >
                            {resume.title}
                          </Link>
                          <Badge variant={resume.status === 'PUBLISHED' ? 'success' : 'secondary'}>
                            {resume.status === 'PUBLISHED' ? 'Ready' : 'Draft'}
                          </Badge>
                        </div>

                        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{tplName}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatRelativeDate(resume.updatedAt)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-1.5 border-t pt-3">
                        <Link href={`/builder/${resume.id}`} className="flex-1">
                          <Button size="sm" className="w-full">
                            {t.dashboard.edit}
                          </Button>
                        </Link>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          title={t.dashboard.rename}
                          onClick={() => {
                            setRenameTarget(resume);
                            setRenameValue(resume.title);
                          }}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          title={t.dashboard.duplicate}
                          onClick={() => duplicateMutation.mutate(resume.id)}
                          disabled={duplicateMutation.isPending}
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                          title={t.dashboard.delete}
                          onClick={() => setDeleteTarget(resume)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Rename Dialog */}
      <Dialog
        open={Boolean(renameTarget)}
        onClose={() => setRenameTarget(null)}
        title="Rename resume"
        description="Choose a clear name to identify this CV version."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (renameTarget && renameValue.trim()) {
              renameMutation.mutate({ id: renameTarget.id, title: renameValue.trim() });
            }
          }}
          className="space-y-4"
        >
          <Input
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            maxLength={150}
            autoFocus
            required
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setRenameTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" disabled={renameMutation.isPending}>
              {renameMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Save name
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete resume?"
        description={`This will permanently delete "${deleteTarget?.title}". This action cannot be undone.`}
      >
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => setDeleteTarget(null)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={deleteMutation.isPending}
            onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
          >
            {deleteMutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Delete permanently
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
