export type ConditionGroup = 'no_ai' | 'automated_ai' | 'tradeoff_ai';
export type AIFamiliarity = 'familiar' | 'unfamiliar';
export type ExperimentPhase = 'WELCOME' | 'PRE_SURVEY' | 'INSTRUCTIONS' | 'TASK' | 'POST_SURVEY' | 'COMPLETE';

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

export interface UserState {
  uid: string; // The specific document ID in Firestore
  conditionGroup: ConditionGroup;
  aiFamiliarity: AIFamiliarity;
  articleId: string;
  articleContent?: string; // Store full article content for analysis
  phase: ExperimentPhase;
  startTime: number;
  completedAt?: number;
  preSurveyData?: Record<string, any>;
  postSurveyData?: Record<string, any>;
  tabStats?: TabStats;
  taskData?: {
    finalText: string;
    wordCount: number;
  };
}

export interface ArticleData {
  id: string;
  title: string;
  content: string;
}