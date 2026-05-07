import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, UserStats, Module, WeekStatus, Language, Theme, Mood, Mission, Flashcard } from './types';
import { INITIAL_ROADMAP, FLASHCARDS } from './data';

interface AppStore extends AppState {
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  setThemeColor: (color: string) => void;
  setMood: (mood: Mood) => void;
  setUserName: (name: string) => void;
  updateWeekStatus: (moduleId: string, weekId: string, status: WeekStatus) => void;
  toggleTask: (moduleId: string, weekId: string, taskId: string) => void;
  toggleTheory: (moduleId: string, weekId: string, theoryId: string) => void;
  toggleDailyTask: (moduleId: string, weekId: string, taskId: string) => void;
  submitProject: (moduleId: string, weekId: string, githubLink: string) => void;
  updateNotes: (moduleId: string, notes: string) => void;
  setCurrentWeek: (moduleId: string, weekId: string) => void;
  addXP: (amount: number) => void;
  updateStreak: () => void;
  logStudySession: (duration: number) => void;
  resetProgress: () => void;
  completeMission: (missionId: string) => void;
  saveDiaryEntry: (date: string, entry: string) => void;
  regenerateDailyMissions: () => void;
  checkLives: () => void;
}

const XP_MILESTONES = {
  INICIANTE: 0,
  APRENDIZ: 500,
  DESENVOLVEDOR: 1500,
  PROFISSIONAL: 3500,
  SENIOR: 7000,
};

const calculateLevel = (xp: number) => {
  if (xp >= XP_MILESTONES.SENIOR) return 'Sênior';
  if (xp >= XP_MILESTONES.PROFISSIONAL) return 'Profissional';
  if (xp >= XP_MILESTONES.DESENVOLVEDOR) return 'Desenvolvedor';
  if (xp >= XP_MILESTONES.APRENDIZ) return 'Aprendiz';
  return 'Iniciante';
};

const triggerSaveIndicator = (set: any) => {
  set({ isSaving: true });
  setTimeout(() => set({ isSaving: false }), 1500);
};

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      modules: INITIAL_ROADMAP,
      userStats: {
        xp: 0,
        streak: 0,
        level: 'Iniciante',
        badges: [],
        pomodorosToday: 0,
        lives: 3,
        name: '',
        theme: 'dark',
        themeColor: '#09090B',
      },
      studyHistory: {},
      xpHistory: [],
      currentModuleId: INITIAL_ROADMAP[0].id,
      currentWeekId: INITIAL_ROADMAP[0].weeks[0]?.id || '',
      language: 'pt',
      isSaving: false,
      missions: [],
      flashcards: FLASHCARDS,
      diary: {},

      setLanguage: (language) => {
        set({ language });
        triggerSaveIndicator(set);
      },

      setTheme: (theme) => {
        set((state) => ({ userStats: { ...state.userStats, theme } }));
        triggerSaveIndicator(set);
      },

      setThemeColor: (themeColor) => {
        set((state) => ({ userStats: { ...state.userStats, themeColor } }));
        triggerSaveIndicator(set);
      },

      setMood: (mood) => {
        set((state) => ({ userStats: { ...state.userStats, mood } }));
        triggerSaveIndicator(set);
      },

      setUserName: (name) => {
        set((state) => ({ userStats: { ...state.userStats, name } }));
        triggerSaveIndicator(set);
      },

      setCurrentWeek: (moduleId, weekId) => set({ currentModuleId: moduleId, currentWeekId: weekId }),

      updateWeekStatus: (moduleId, weekId, status) => {
        const oldStatus = get().modules.find(m => m.id === moduleId)?.weeks.find(w => w.id === weekId)?.status;
        
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  weeks: m.weeks.map((w) =>
                    w.id === weekId ? { ...w, status } : w
                  ),
                }
              : m
          ),
        }));

        if (status === 'completed' && oldStatus !== 'completed') {
          get().addXP(100);
        }
        triggerSaveIndicator(set);
      },

      toggleTask: (moduleId, weekId, taskId) => {
        const week = get().modules.find(m => m.id === moduleId)?.weeks.find(w => w.id === weekId);
        const exercise = week?.exercises.find(e => e.id === taskId);
        const isCompleting = !week?.completedTasks.includes(taskId);

        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  weeks: m.weeks.map((w) =>
                    w.id === weekId
                      ? {
                          ...w,
                          completedTasks: isCompleting
                            ? [...w.completedTasks, taskId]
                            : w.completedTasks.filter((id) => id !== taskId),
                        }
                      : w
                  ),
                }
              : m
          ),
        }));

        if (isCompleting && exercise) {
          get().addXP(exercise.xp);
        }
        triggerSaveIndicator(set);
      },

      toggleTheory: (moduleId, weekId, theoryId) => {
        const week = get().modules.find(m => m.id === moduleId)?.weeks.find(w => w.id === weekId);
        const isCompleting = !week?.completedTheory?.includes(theoryId);

        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  weeks: m.weeks.map((w) =>
                    w.id === weekId
                      ? {
                          ...w,
                          completedTheory: isCompleting
                            ? [...(w.completedTheory || []), theoryId]
                            : (w.completedTheory || []).filter((id) => id !== theoryId),
                        }
                      : w
                  ),
                }
              : m
          ),
        }));

        if (isCompleting) {
          get().addXP(10);
        }
        triggerSaveIndicator(set);
      },

      toggleDailyTask: (moduleId, weekId, taskId) => {
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  weeks: m.weeks.map((w) =>
                    w.id === weekId
                      ? {
                          ...w,
                          dailyTasks: w.dailyTasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
                        }
                      : w
                  ),
                }
              : m
          ),
        }));
        triggerSaveIndicator(set);
      },

      submitProject: (moduleId, weekId, githubLink) => {
        const week = get().modules.find(m => m.id === moduleId)?.weeks.find(w => w.id === weekId);
        const alreadySubmitted = !!week?.githubLink;

        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  weeks: m.weeks.map((w) =>
                    w.id === weekId ? { ...w, githubLink } : w
                  ),
                }
              : m
          ),
        }));

        if (!alreadySubmitted) {
          get().addXP(150);
        }
        triggerSaveIndicator(set);
      },

      updateNotes: (moduleId, notes) => {
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId ? { ...m, notes } : m
          ),
        }));
        triggerSaveIndicator(set);
      },

      addXP: (amount) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          const newXP = state.userStats.xp + amount;
          const newLevel = calculateLevel(newXP);
          const levelUp = newLevel !== state.userStats.level;
          
          if (levelUp) {
            window.dispatchEvent(new CustomEvent('level-up', { detail: { level: newLevel } }));
          }

          const lastHist = state.xpHistory[state.xpHistory.length - 1];
          let newHist = [...state.xpHistory];
          if (lastHist?.date === today) {
            newHist[newHist.length - 1] = { ...lastHist, xp: newXP };
          } else {
            newHist.push({ date: today, xp: newXP });
          }

          return {
            userStats: {
              ...state.userStats,
              xp: newXP,
              level: newLevel,
            },
            xpHistory: newHist
          };
        });
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const lastDate = get().userStats.lastStudyDate;
        
        if (lastDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        set((state) => ({
          userStats: {
            ...state.userStats,
            streak: lastDate === yesterdayStr ? state.userStats.streak + 1 : 1,
            lastStudyDate: today,
          },
        }));
      },

      logStudySession: (duration) => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => ({
          studyHistory: {
            ...state.studyHistory,
            [today]: (state.studyHistory[today] || 0) + duration,
          },
        }));
        get().updateStreak();
        triggerSaveIndicator(set);
      },

      completeMission: (missionId) => {
        const mission = get().missions.find(m => m.id === missionId);
        if (mission && !mission.completed) {
          set((state) => ({
            missions: state.missions.map(m => m.id === missionId ? { ...m, completed: true } : m)
          }));
          get().addXP(mission.xp);
        }
      },

      saveDiaryEntry: (date, entry) => {
        set((state) => ({ diary: { ...state.diary, [date]: entry } }));
        triggerSaveIndicator(set);
      },

      regenerateDailyMissions: () => {
        const missions: Mission[] = [
          { id: 'dm1', label: { pt: 'Concluir 1 Flashcard', en: 'Complete 1 Flashcard' }, xp: 20, completed: false, type: 'daily' },
          { id: 'dm2', label: { pt: 'Sessão de Foco 25m', en: '25m Focus Session' }, xp: 30, completed: false, type: 'daily' },
          { id: 'dm3', label: { pt: 'Marcar tarefa semanal', en: 'Tick weekly task' }, xp: 15, completed: false, type: 'daily' }
        ];
        set({ missions });
      },

      checkLives: () => {
        const last = get().userStats.lastStudyDate;
        if (!last) return;
        const diff = (new Date().getTime() - new Date(last).getTime()) / (1000 * 3600 * 24);
        if (diff >= 3 && get().userStats.lives > 0) {
          set((state) => ({ userStats: { ...state.userStats, lives: state.userStats.lives - 1, lastStudyDate: new Date().toISOString().split('T')[0] } }));
        }
      },

      resetProgress: () => {
        set({
          modules: INITIAL_ROADMAP,
          userStats: {
            xp: 0,
            streak: 0,
            level: 'Iniciante',
            badges: [],
            pomodorosToday: 0,
            lives: 3,
            name: '',
            theme: 'dark',
            themeColor: '#09090B'
          },
          studyHistory: {},
          xpHistory: [],
          currentModuleId: INITIAL_ROADMAP[0].id,
          currentWeekId: INITIAL_ROADMAP[0].weeks[0]?.id || '',
          missions: [],
          diary: {}
        });
        triggerSaveIndicator(set);
      }
    }),
    {
      name: 'devpath-storage-v3',
    }
  )
);
