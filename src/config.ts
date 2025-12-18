/**
 * Application Configuration
 * 
 * Central configuration for experiment settings, particularly Prolific integration.
 * Update these values as needed without changing code logic.
 */

export const PROLIFIC_CONFIG = {
  /**
   * Prolific completion URL - where participants are redirected upon experiment completion
   * Format: https://app.prolific.com/submissions/complete?cc=COMPLETION_CODE
   * 
   * ⚠️ UPDATE THIS VALUE when setting up a new study in Prolific
   */
  COMPLETION_URL: 'https://app.prolific.com/submissions/complete?cc=C1S70B85',
  
  /**
   * URL parameter names that Prolific sends to the experiment
   * These are standardized by Prolific and should not be changed
   */
  URL_PARAMS: {
    PARTICIPANT_ID: 'PROLIFIC_PID',
    STUDY_ID: 'STUDY_ID',
    SESSION_ID: 'SESSION_ID',
  },
};

/**
 * Experiment configuration parameters
 */
export const EXPERIMENT_CONFIG = {
  /**
   * URL parameter names for experiment mode configuration
   */
  MODE_PARAMS: {
    MODE: 'mode',           // Values: 'no_ai', 'automated', 'tradeoff'
    PERSONA: 'persona',     // Values: 'gpt', 'generic'
  },
  
  /**
   * Testing parameters (should be removed before production)
   * TODO: Remove before production deployment
   */
  TESTING_PARAMS: {
    SKIP_QUESTIONS: 'skip_questions',  // Set to '1' to auto-fill/skip questionnaires
  },
};
