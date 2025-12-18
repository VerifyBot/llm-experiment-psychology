export type ConditionGroup = 'no_ai' | 'automated_ai' | 'tradeoff_ai';
export type AIFamiliarity = 'familiar' | 'unfamiliar';
export type ExperimentPhase = 'WELCOME' | 'PRE_SURVEY' | 'INSTRUCTIONS' | 'TASK' | 'POST_SURVEY' | 'SLIDER_ADJUSTMENT' | 'COMPLETE';

export interface SurveyOption {
  value: number | string;
  label: string;
}

export interface SurveyItem {
  id: string; // generated from index if not provided
  text: string;
}

export interface SurveySubSection {
  subtitle: string;
  items: string[];
}

export interface SurveySection {
  section_id: string;
  topic: string;
  instructions?: string;
  response_scale: string[] | SurveyOption[];
  items?: string[];
  sub_sections?: SurveySubSection[];
}

export interface TabStats {
  article: { count: number; totalTime: number };
  ai: { count: number; totalTime: number };
  editor: { count: number; totalTime: number };
}

// User state in the experiment
export interface UserState {
  uid: string;
  conditionGroup: ConditionGroup; // 'no_ai', 'automated_ai', 'tradeoff_ai'
  aiFamiliarity: AIFamiliarity;   // 'familiar', 'unfamiliar'

  // Experiment State
  articleId: string;
  articleContent: string;
  phase: ExperimentPhase;
  startTime: number;
  completedAt?: number;

  // Tracking Data
  tabStats: {
    article: { count: number, totalTime: number };
    ai: { count: number, totalTime: number };
    editor: { count: number, totalTime: number };
  };

  // Phase Durations
  phaseDurations: Record<string, number>;

  // Survey Results
  preSurveyData?: Record<string, any>;
  postSurveyData?: Record<string, any>;

  // AI Configuration (Tradeoff Group)
  aiConfig?: Record<string, number>;

  // Slider Adjustment Data
  sliderAdjustmentData?: {
    changed: boolean;
    original_sliders?: Record<string, number>;
    final_sliders?: Record<string, number>;
  };

  // Task Results
  taskData?: {
    finalText: string;
    wordCount: number;
  };

  // Prolific Params
  prolificPID?: string;
  studyID?: string;
  sessionID?: string;
  experimentMode?: string;
  personaType?: string;
}

export interface ArticleData {
  id: string;
  title: string;
  content: string;
}