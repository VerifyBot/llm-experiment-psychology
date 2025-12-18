import React, { useState, useEffect } from 'react';
import { UserState, ExperimentPhase, ConditionGroup, AIFamiliarity } from './types';
import { SliderAdjustmentView } from './components/SliderAdjustmentView';
import { initializeParticipant, updateParticipantPhase, startSessionInDb } from './services/experimentService';
import { PRE_SURVEY_STRUCTURE, POST_SURVEY_STRUCTURE, NO_AI_FAMILIAR_SECTION, NO_AI_UNFAMILIAR_SECTION } from './constants';
import { PROLIFIC_CONFIG, EXPERIMENT_CONFIG } from './config';
import { MobileBlocker } from './components/MobileBlocker';
import { SurveyView } from './components/SurveyView';
import { ExperimentView } from './components/ExperimentView';
import { usePostHog } from './hooks/usePostHog';

const App: React.FC = () => {
  const [user, setUser] = useState<UserState | null>(null);
  const [testMode, setTestMode] = useState(false);
  const [initError, setInitError] = useState(false);

  const { startTracking, stopTracking } = usePostHog();

  // Track phase start time for duration calculations
  const phaseStartTime = React.useRef<number>(Date.now());

  useEffect(() => {
    // Stop tracking immediately on mount to ensure no residual tracking from previous sessions or auto-init
    stopTracking();

    // Parse URL parameters for Prolific integration and experiment mode
    const urlParams = new URLSearchParams(window.location.search);

    // Extract Prolific parameters
    const prolificPID = urlParams.get(PROLIFIC_CONFIG.URL_PARAMS.PARTICIPANT_ID);
    const studyID = urlParams.get(PROLIFIC_CONFIG.URL_PARAMS.STUDY_ID);
    const sessionID = urlParams.get(PROLIFIC_CONFIG.URL_PARAMS.SESSION_ID);

    // Extract experiment mode parameters
    const mode = urlParams.get(EXPERIMENT_CONFIG.MODE_PARAMS.MODE); // 'no_ai', 'automated', 'tradeoff'
    const persona = urlParams.get(EXPERIMENT_CONFIG.MODE_PARAMS.PERSONA); // 'gpt', 'generic'

    // Extract testing parameters
    const skipQuestions = urlParams.get(EXPERIMENT_CONFIG.TESTING_PARAMS.SKIP_QUESTIONS) === '1';

    // Map mode to ConditionGroup
    let conditionFromURL: ConditionGroup | undefined;
    if (mode === 'no_ai') conditionFromURL = 'no_ai';
    else if (mode === 'automated') conditionFromURL = 'automated_ai';
    else if (mode === 'tradeoff') conditionFromURL = 'tradeoff_ai';

    // Map persona to AIFamiliarity
    let familiarityFromURL: AIFamiliarity | undefined;
    if (persona === 'gpt') familiarityFromURL = 'familiar';
    else if (persona === 'generic') familiarityFromURL = 'unfamiliar';

    // If all required params are present, auto-initialize
    if (prolificPID && studyID && sessionID && mode && conditionFromURL) {
      // For AI modes, persona is also required
      if (conditionFromURL !== 'no_ai' && (!persona || !familiarityFromURL)) {
        setInitError(true);
        return;
      }

      // For No AI mode, we still need persona to determine the post-survey questions version (familiar vs unfamiliar)
      // The prompt says: "no ai familiar" and "no ai unfamiliar" are split.
      // So persona is required for ALL modes now.
      if (conditionFromURL === 'no_ai' && (!persona || !familiarityFromURL)) {
        // If purely testing, maybe it's fine, but let's enforce it strictly as per requirements
        setInitError(true);
        return;
      }

      const initFromURL = async () => {
        const newUser = await initializeParticipant(
          conditionFromURL,
          familiarityFromURL,
          {
            prolificPID,
            studyID,
            sessionID,
            experimentMode: mode,
            personaType: persona || undefined,
          }
        );
        setUser(newUser);
        setTestMode(skipQuestions);
        // Reset timing on init
        phaseStartTime.current = Date.now();
      };
      initFromURL();
    } else {
      // No valid parameters provided - show error
      setInitError(true);
    }
  }, []);

  // DevConfig removed - only URL parameters accepted

  const updatePhase = async (newPhase: ExperimentPhase, additionalData: Partial<UserState> = {}) => {
    if (!user) return;

    // Calculate duration of the previous phase
    const now = Date.now();
    const duration = now - phaseStartTime.current;
    phaseStartTime.current = now; // Reset for next phase

    const previousPhase = user.phase;
    const updatedPhaseDurations = {
      ...user.phaseDurations,
      [previousPhase]: duration
    };

    // Condition A: Start tracking when entering TASK
    if (newPhase === 'TASK') {
      startTracking();
    }
    // Condition B: Stop tracking when leaving TASK
    else if (user.phase === 'TASK') {
      stopTracking();
    }

    // Create actual DB entry only on first significant action
    if (user.phase === 'WELCOME' && newPhase !== 'WELCOME') {
      await startSessionInDb(user);
    }

    const updatedUser = {
      ...user,
      phase: newPhase,
      phaseDurations: updatedPhaseDurations,
      ...additionalData
    };
    setUser(updatedUser);

    // Sync to DB
    await updateParticipantPhase(user.uid, {
      phase: newPhase,
      phaseDurations: updatedPhaseDurations,
      ...additionalData
    });

    // Redirect to Prolific completion URL on experiment completion
    if (newPhase === 'COMPLETE' && user.prolificPID) {
      // Give user a moment to see completion message, then redirect
      setTimeout(() => {
        window.location.href = PROLIFIC_CONFIG.COMPLETION_URL;
      }, 2000);
    }
  };

  const handlePreSurveyComplete = (data: Record<string, any>) => {
    updatePhase('INSTRUCTIONS', { preSurveyData: data });
  };

  const handleTaskComplete = (finalText: string, stats: any) => {
    updatePhase('POST_SURVEY', {
      tabStats: stats,
      taskData: {
        finalText,
        wordCount: finalText.split(/\s+/).filter((w: string) => w.length > 0).length,
      }
    });
  };

  const handlePostSurveyComplete = (data: Record<string, any>) => {
    // If Tradeoff group, go to Slider Adjustment specific phase
    if (user?.conditionGroup === 'tradeoff_ai') {
      updatePhase('SLIDER_ADJUSTMENT', {
        postSurveyData: data
      });
    } else {
      updatePhase('COMPLETE', {
        postSurveyData: data,
        completedAt: Date.now()
      });
    }
  };

  const handleSliderAdjustmentComplete = (data: { changed: boolean; final_sliders?: Record<string, number> }) => {
    updatePhase('COMPLETE', {
      sliderAdjustmentData: data,
      completedAt: Date.now()
    });
  };

  // Construct Post-Survey Sections based on group
  const getPostSurveySections = () => {
    if (!user) return [];

    const sections = [...POST_SURVEY_STRUCTURE];

    if (user.conditionGroup === 'no_ai') {
      if (user.aiFamiliarity === 'familiar') {
        sections.push(NO_AI_FAMILIAR_SECTION);
      } else {
        sections.push(NO_AI_UNFAMILIAR_SECTION);
      }
    }

    // Note: Sliders specific "adjustment" question is handled inside the UI for Sliders, or is it a survey section?
    // Requirement: "for sliders groups: they have additional step after the questions (New,described below) : they will be asked if they would change their sliders if they could"
    // Ideally this is part of the survey, but it requires logic. 
    // Since SurveyView is generic, we might need a custom step OR add it as a section.
    // Given the complexity of "interactive slider adjustment", I should probably leave it for that visual step or a specialized section.
    // The prompt says "step after the questions". 
    // I entered "Post-Questionnaire Structure" into `POST_SURVEY_STRUCTURE`.
    // I will tackle the sliders adjustment step in a minute.

    return sections;
  };

  // Show generic error for invalid/missing parameters
  if (initError) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Access Error</h1>
          <p className="text-slate-600">Invalid session parameters.</p>
        </div>
      </div>
    );
  }

  if (!user) return <div className="h-screen flex items-center justify-center text-slate-400">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <MobileBlocker />



      <main className="flex-1">
        {user.phase === 'WELCOME' && (
          <div className="max-w-3xl mx-auto pt-24 px-6 text-center">
            <div className="bg-white p-12 rounded-2xl shadow-xl border border-slate-100">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-6">University Research Study</h1>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed text-left">
                <p>
                  Welcome. You are invited to participate in a research study regarding human-AI interaction.
                </p>
                <p>
                  The session will take approximately 10-15 minutes. You will first answer a brief demographic questionnaire, followed by a simulated work task.
                </p>
              </div>
              <div className="mt-12">
                <button
                  onClick={() => updatePhase('PRE_SURVEY')}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  Begin Study
                </button>
              </div>
            </div>

          </div>
        )}

        {user.phase === 'PRE_SURVEY' && (
          <SurveyView
            title="Pre-Task Questionnaire"
            sections={PRE_SURVEY_STRUCTURE}
            onComplete={handlePreSurveyComplete}
            testMode={testMode}
          />
        )}

        {user.phase === 'INSTRUCTIONS' && (
          <div className="max-w-3xl mx-auto pt-24 px-6 text-center">
            <div className="bg-white p-12 rounded-2xl shadow-xl border border-slate-100">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Job Application Simulation</h1>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed text-left">
                <p>
                  As part of your role, you are sometimes required to prepare concise written summaries for a manager, team, or client. In this exercise, you are asked to produce a professional and accurate summary of a short article. You may decide how much to rely on the AI assistant and how much personal effort to invest. Your goal is to deliver a summary that reflects your best judgment and would be acceptable in your day-to-day work.
                </p>
                <p>
                  As part of your participation, you will be eligible for a performance-based bonus. A lottery of $20 bonuses will be awarded to participants whose summaries meet predefined quality criteria, as evaluated by independent reviewers.
                  Eligibility for the bonus does not affect your base compensation for participating.
                </p>
              </div>
              <div className="mt-12">
                <button
                  onClick={() => updatePhase('TASK')}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  Start Task
                </button>
              </div>
            </div>
          </div>
        )}

        {user.phase === 'TASK' && (
          <ExperimentView
            userState={user}
            onComplete={handleTaskComplete}
            onAIConfigComplete={(sliders) => {
              if (user) {
                // Update local state
                const updatedUser = { ...user, aiConfig: sliders };
                setUser(updatedUser);
                // Sync to DB immediately
                updateParticipantPhase(user.uid, {
                  aiConfig: sliders
                });
              }
            }}
          />
        )}

        {user.phase === 'POST_SURVEY' && (
          <SurveyView
            title="Post-Task Questionnaire"
            sections={getPostSurveySections()}
            onComplete={handlePostSurveyComplete}
            testMode={testMode}
          />
        )}

        {user.phase === 'SLIDER_ADJUSTMENT' && (
          <SliderAdjustmentView
            onComplete={handleSliderAdjustmentComplete}
            initialSliders={user.aiConfig}
          />
        )}

        {user.phase === 'COMPLETE' && (
          <div className="max-w-2xl mx-auto pt-24 px-6 text-center">
            <div className="bg-emerald-50 p-12 rounded-2xl border border-emerald-100">
              <div className="text-6xl mb-6">✅</div>
              <h2 className="text-3xl font-bold text-emerald-900 mb-4">Submission Complete</h2>
              <p className="text-emerald-700 mb-8 text-lg">
                Thank you for participating. Your data has been successfully recorded.
                <br />
                <span className="text-sm">Redirecting to Prolific...</span>
              </p>
              <div className="bg-white p-6 rounded-lg border border-emerald-200 inline-block mb-6">
                <p className="text-sm text-slate-500 uppercase font-bold mb-2">Completion Code</p>
                <code className="text-3xl font-mono text-slate-800">
                  {new URL(PROLIFIC_CONFIG.COMPLETION_URL).searchParams.get('cc') || 'ERROR'}
                </code>
              </div>
              <p className="text-sm text-slate-500">
                If the redirect does not happen automatically, please <a href={PROLIFIC_CONFIG.COMPLETION_URL} className="text-blue-600 underline font-bold hover:text-blue-800">click here to complete your submission</a>.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;