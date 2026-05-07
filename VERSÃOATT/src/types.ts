export type WeekStatus = 'not-started' | 'in-progress' | 'completed';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Language = 'pt' | 'en';
export type Theme = 'dark' | 'neon' | 'ocean' | 'matrix' | 'light';
export type Mood = 'tired' | 'neutral' | 'good' | 'motivated' | 'frustrated';

export interface Exercise {
  id: string;
  title: { pt: string; en: string };
  difficulty: Difficulty;
  description: { pt: string; en: string };
  xp: number;
  initialCode?: string;
  solution?: string;
  language?: 'html' | 'javascript' | 'python';
  hint?: { pt: string; en: string };
}

export interface Resource {
  title: string;
  url: string;
  type: 'doc' | 'video' | 'article';
}

export interface Mission {
  id: string;
  label: { pt: string; en: string };
  xp: number;
  completed: boolean;
  type: 'daily' | 'weekly';
}

export interface Flashcard {
  id: string;
  front: { pt: string; en: string };
  back: { pt: string; en: string };
  tech: string;
}

export interface TheoryBlock {
  id: string;
  title: { pt: string; en: string };
  type: 'concept' | 'analogy' | 'senior-tip' | 'common-error' | 'market-case';
  content: { pt: string; en: string };
}

export interface QuizQuestion {
  id: string;
  question: { pt: string; en: string };
  options: { pt: string; en: string }[];
  correctIndex: number;
  explanation: { pt: string; en: string };
}

export interface Quiz {
  id: string;
  title: { pt: string; en: string };
  questions: QuizQuestion[];
  xp: number;
}

export interface Week {
  id: string;
  weekNumber: number;
  objective: { pt: string; en: string };
  theory: TheoryBlock[];
  exercises: Exercise[];
  quiz?: Quiz;
  project: { 
    title: { pt: string; en: string };
    description: { pt: string; en: string };
    requirements: { pt: string; en: string }[];
  };
  status: WeekStatus;
  completedTasks: string[]; 
  completedTheory: string[];
  dailyTasks: { id: string; label: { pt: string; en: string }; completed: boolean }[];
  githubLink?: string;
  resources: Resource[];
}

export interface Module {
  id: string;
  title: { pt: string; en: string };
  durationWeeks: number;
  weeks: Week[];
  notes: string;
}

export interface UserStats {
  xp: number;
  streak: number;
  lastStudyDate?: string;
  level: string;
  badges: string[];
  pomodorosToday: number;
  lives: number;
  name: string;
  theme: Theme;
  themeColor?: string;
  mood?: Mood;
  githubUser?: string;
}

export interface AppState {
  modules: Module[];
  userStats: UserStats;
  studyHistory: { [date: string]: number }; 
  xpHistory: { date: string; xp: number }[];
  currentModuleId: string;
  currentWeekId: string;
  language: Language;
  missions: Mission[];
  isSaving: boolean;
  flashcards: Flashcard[];
  diary: { [date: string]: string };
}
