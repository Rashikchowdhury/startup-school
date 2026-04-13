'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Mode, ProgressState } from '@/types/content';

type Actions = {
  setMode: (mode: Mode) => void;
  toggleTheme: () => void;
  completeModule: (id: number) => void;
  setChecklist: (key: string, done: boolean) => void;
  recordQuiz: (correct: boolean) => void;
  recordScenarioChoice: (scenarioId: number, choiceIndex: number) => void;
  setNotes: (notes: string) => void;
  markGlossaryOpened: () => void;
  earnAchievement: (id: string) => void;
  setCurrentModule: (id: number) => void;
  resetAll: () => void;
};

const initial: ProgressState = {
  completedModules: [],
  quizCorrect: 0,
  checklistDone: {},
  scenarioChoices: {},
  notes: '',
  openedGlossary: false,
  earnedAchievements: [],
  mode: 'beginner',
  currentModule: 1,
  theme: 'dark',
};

export const useProgress = create<ProgressState & Actions>()(
  persist(
    (set) => ({
      ...initial,

      setMode: (mode) => set({ mode }),

      toggleTheme: () =>
        set((s) => {
          const next = s.theme === 'dark' ? 'light' : 'dark';
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('light', next === 'light');
          }
          return { theme: next };
        }),

      completeModule: (id) =>
        set((s) =>
          s.completedModules.includes(id)
            ? s
            : { completedModules: [...s.completedModules, id] }
        ),

      setChecklist: (key, done) =>
        set((s) => ({ checklistDone: { ...s.checklistDone, [key]: done } })),

      recordQuiz: (correct) =>
        set((s) => (correct ? { quizCorrect: s.quizCorrect + 1 } : s)),

      recordScenarioChoice: (scenarioId, choiceIndex) =>
        set((s) => ({
          scenarioChoices: { ...s.scenarioChoices, [scenarioId]: choiceIndex },
        })),

      setNotes: (notes) => set({ notes }),

      markGlossaryOpened: () => set({ openedGlossary: true }),

      earnAchievement: (id) =>
        set((s) =>
          s.earnedAchievements.includes(id)
            ? s
            : { earnedAchievements: [...s.earnedAchievements, id] }
        ),

      setCurrentModule: (id) => set({ currentModule: id }),

      resetAll: () => set({ ...initial }),
    }),
    {
      name: 'startupschool_v1',
      storage: createJSONStorage(() => localStorage),
      version: 2,
    }
  )
);
