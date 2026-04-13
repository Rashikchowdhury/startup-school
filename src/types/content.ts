export type Mode = 'beginner' | 'advanced';

export type Quiz = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type ChecklistItem = {
  key: string;
  label: string;
};

export type ReadTime = { beginner: string; advanced: string };
export type LessonContent = { beginner: string; advanced?: string };

export type Module = {
  id: number;
  icon: string;
  title: string;
  tag: string;
  readTime: ReadTime;
  summary: string;
  content: LessonContent;
  quizzes: Quiz[];
  checklist: ChecklistItem[];
  scenarioId: number | null;
  tags: string[];
  xp: number;
};

export type GlossaryTerm = {
  term: string;
  def: string;
  module: number;
};

export type ScenarioQuality = 'good' | 'ok' | 'bad';

export type ScenarioChoice = {
  text: string;
  quality: ScenarioQuality;
  outcome: string;
};

export type Scenario = {
  id: number;
  moduleId: number;
  title: string;
  prompt: string;
  choices: ScenarioChoice[];
};

export type Tool = {
  slug: string;
  icon: string;
  name: string;
  cat: string;
  stage: string;
  desc: string;
  how: string;
};

export type ProgressState = {
  completedModules: number[];
  quizCorrect: number;
  checklistDone: Record<string, boolean>;
  scenarioChoices: Record<number, number>;
  notes: string;
  openedGlossary: boolean;
  earnedAchievements: string[];
  mode: Mode;
  currentModule: number;
  theme: 'light' | 'dark';
};

export type Achievement = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  condition: (s: ProgressState) => boolean;
};
