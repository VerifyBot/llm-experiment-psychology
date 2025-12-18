export type ConditionGroup = 'no_ai' | 'automated_ai' | 'tradeoff_ai';
export type AIFamiliarity = 'familiar' | 'unfamiliar';
export type ExperimentPhase = 'WELCOME' | 'PRE_SURVEY' | 'INSTRUCTIONS' | 'TASK' | 'POST_SURVEY' | 'COMPLETE';

export interface UserState {
  uid: string;
  conditionGroup: ConditionGroup;
  aiFamiliarity: AIFamiliarity;
  phase: ExperimentPhase;
  startTime: number;
  completedAt?: number;
  preSurveyData?: Record<string, any>;
  postSurveyData?: Record<string, any>;
  taskData?: {
    finalText: string;
    wordCount: number;
    interactionHistory: any[];
  };
}

export interface AIResponseConfig {
  headerText: string;
  logoColor: string; // Using color instead of image for mock
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: 'scale' | 'text' | 'choice';
  options?: string[]; // For choice
}
