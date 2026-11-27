import { create } from 'zustand';
import {
  createEmptyResumeContent,
  createDefaultThemeSettings,
  type ResumeDTO,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
  type ResumeStatus,
  type SectionKey,
} from '@resumeflow/shared';

export type SaveStatus = 'idle' | 'unsaved' | 'saving' | 'saved' | 'error';

interface Snapshot {
  title: string;
  templateId: TemplateId;
  language: ResumeLanguage;
  status: ResumeStatus;
  themeSettings: ThemeSettings;
  content: ResumeContent;
}

interface EditorState {
  resumeId: string | null;
  title: string;
  templateId: TemplateId;
  language: ResumeLanguage;
  status: ResumeStatus;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  saveStatus: SaveStatus;
  lastSavedAt: string | null;
  past: Snapshot[];
  future: Snapshot[];

  loadResume: (resume: ResumeDTO) => void;
  setTitle: (title: string) => void;
  setTemplateId: (templateId: TemplateId) => void;
  setLanguage: (language: ResumeLanguage) => void;
  setStatus: (status: ResumeStatus) => void;
  updateThemeSettings: (patch: Partial<ThemeSettings>) => void;
  updateContent: (updater: (prev: ResumeContent) => ResumeContent) => void;
  toggleSectionVisibility: (section: SectionKey) => void;
  moveSection: (section: SectionKey, direction: 'up' | 'down') => void;
  setSaveStatus: (status: SaveStatus) => void;
  markSaved: () => void;
  undo: () => void;
  redo: () => void;
}

const MAX_HISTORY = 30;

function takeSnapshot(state: EditorState): Snapshot {
  return {
    title: state.title,
    templateId: state.templateId,
    language: state.language,
    status: state.status,
    themeSettings: state.themeSettings,
    content: state.content,
  };
}

export const useEditorStore = create<EditorState>((set) => ({
  resumeId: null,
  title: 'Untitled Resume',
  templateId: 'modern',
  language: 'en',
  status: 'DRAFT',
  themeSettings: createDefaultThemeSettings(),
  content: createEmptyResumeContent(),
  saveStatus: 'idle',
  lastSavedAt: null,
  past: [],
  future: [],

  loadResume: (resume) =>
    set({
      resumeId: resume.id,
      title: resume.title,
      templateId: resume.templateId,
      language: resume.language,
      status: resume.status,
      themeSettings: {
        ...createDefaultThemeSettings(),
        ...(resume.themeSettings || {}),
      },
      content: {
        ...createEmptyResumeContent(),
        ...(resume.content || {}),
      },
      saveStatus: 'saved',
      lastSavedAt: resume.updatedAt,
      past: [],
      future: [],
    }),

  setTitle: (title) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      title,
      saveStatus: 'unsaved',
    })),

  setTemplateId: (templateId) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      templateId,
      saveStatus: 'unsaved',
    })),

  setLanguage: (language) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      language,
      saveStatus: 'unsaved',
    })),

  setStatus: (status) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      status,
      saveStatus: 'unsaved',
    })),

  updateThemeSettings: (patch) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      themeSettings: { ...state.themeSettings, ...patch },
      saveStatus: 'unsaved',
    })),

  updateContent: (updater) =>
    set((state) => ({
      past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
      future: [],
      content: updater(state.content),
      saveStatus: 'unsaved',
    })),

  toggleSectionVisibility: (section) =>
    set((state) => {
      const hidden = new Set(state.themeSettings.hiddenSections);
      if (hidden.has(section)) {
        hidden.delete(section);
      } else {
        hidden.add(section);
      }
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
        future: [],
        themeSettings: {
          ...state.themeSettings,
          hiddenSections: Array.from(hidden),
        },
        saveStatus: 'unsaved',
      };
    }),

  moveSection: (section, direction) =>
    set((state) => {
      const order = [...state.themeSettings.sectionOrder];
      const idx = order.indexOf(section);
      if (idx === -1) return state;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= order.length) return state;
      [order[idx], order[targetIdx]] = [order[targetIdx], order[idx]];
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
        future: [],
        themeSettings: {
          ...state.themeSettings,
          sectionOrder: order,
        },
        saveStatus: 'unsaved',
      };
    }),

  setSaveStatus: (saveStatus) => set({ saveStatus }),

  markSaved: () =>
    set({
      saveStatus: 'saved',
      lastSavedAt: new Date().toISOString(),
    }),

  undo: () =>
    set((state) => {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...previous,
        past: state.past.slice(0, -1),
        future: [takeSnapshot(state), ...state.future.slice(0, MAX_HISTORY - 1)],
        saveStatus: 'unsaved',
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        ...next,
        past: [...state.past.slice(-MAX_HISTORY + 1), takeSnapshot(state)],
        future: state.future.slice(1),
        saveStatus: 'unsaved',
      };
    }),
}));
