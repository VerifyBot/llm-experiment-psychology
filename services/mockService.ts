import { UserState, ConditionGroup, AIFamiliarity } from '../types';

const STORAGE_KEY = 'ai_experiment_uid';
const STATE_KEY = 'ai_experiment_state_v3'; // Bumped version to clear old state

// Helper to generate a random ID
const generateUID = () => 'user_' + Math.random().toString(36).substr(2, 9);

export const initializeUser = (
  manualCondition?: ConditionGroup, 
  manualFamiliarity?: AIFamiliarity
): UserState => {
  // Check if we already have a session
  const storedState = localStorage.getItem(STATE_KEY);
  if (storedState) {
    return JSON.parse(storedState);
  }

  // Use manual config if provided, otherwise random (though for this iteration we rely on manual)
  const conditions: ConditionGroup[] = ['no_ai', 'automated_ai', 'tradeoff_ai'];
  const familiarities: AIFamiliarity[] = ['familiar', 'unfamiliar'];

  const selectedCondition = manualCondition || conditions[Math.floor(Math.random() * conditions.length)];
  const selectedFamiliarity = manualFamiliarity || familiarities[Math.floor(Math.random() * familiarities.length)];

  const newUser: UserState = {
    uid: generateUID(),
    conditionGroup: selectedCondition,
    aiFamiliarity: selectedFamiliarity,
    phase: 'WELCOME',
    startTime: Date.now(),
  };

  saveUserState(newUser);
  return newUser;
};

export const saveUserState = (state: UserState) => {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
  console.log('[Mock Firestore] Document Updated:', state);
};

export const logEvent = (eventName: string, props: Record<string, any>) => {
  console.log(`[Mixpanel Event] ${eventName}`, props);
};

export const clearSession = () => {
  localStorage.removeItem(STATE_KEY);
};
