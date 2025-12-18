import React, { useState, useEffect } from 'react';
import { UserState, ExperimentPhase, ConditionGroup, AIFamiliarity } from './types';
import { initializeParticipant, updateParticipantPhase, startSessionInDb } from './services/experimentService';
import { PRE_SURVEY_STRUCTURE, POST_SURVEY_QUESTIONS } from './constants';
import { MobileBlocker } from './components/MobileBlocker';
import { SurveyView } from './components/SurveyView';
import { ExperimentView } from './components/ExperimentView';
import { DevConfig } from './components/DevConfig';
import { AdminDashboard } from './components/AdminDashboard';
import { usePostHog } from './hooks/usePostHog';

const App: React.FC = () => {
  const [user, setUser] = useState<UserState | null>(null);
  const [isConfiguring, setIsConfiguring] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [testMode, setTestMode] = useState(false);

  const { startTracking, stopTracking } = usePostHog();

  useEffect(() => {
    // Stop tracking immediately on mount to ensure no residual tracking from previous sessions or auto-init
    stopTracking();

    // Simple admin route check
    if (window.location.pathname === '/admin') {
      setIsAdmin(true);
      return;
    }

    // DevConfig will handle initialization
    // No automatic initialization here - user must go through DevConfig
  }, []);

  const handleConfigStart = async (condition: ConditionGroup, familiarity: AIFamiliarity, testModeEnabled: boolean) => {
    // Re-initialize with forced choices if DevConfig is used
    const newUser = await initializeParticipant(condition, familiarity);
    setUser(newUser);
    setTestMode(testModeEnabled);
    setIsConfiguring(false);
  };

  const updatePhase = async (newPhase: ExperimentPhase, additionalData: Partial<UserState> = {}) => {
    if (!user) return;

    // Condition A: Start tracking when entering TASK
    if (newPhase === 'TASK') {
        startTracking();
    } 
    // Condition B: Stop tracking when leaving TASK
    else if (user.phase === 'TASK' && newPhase !== 'TASK') {
        stopTracking();
    }

    // Create actual DB entry only on first significant action
    if (user.phase === 'WELCOME' && newPhase !== 'WELCOME') {
      await startSessionInDb(user);
    }

    const updatedUser = { ...user, phase: newPhase, ...additionalData };
    setUser(updatedUser);

    // Sync to DB
    await updateParticipantPhase(user.uid, { phase: newPhase, ...additionalData });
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
    updatePhase('COMPLETE', {
      postSurveyData: data,
      completedAt: Date.now()
    });
  };

  if (isAdmin) return <AdminDashboard />;
  if (isConfiguring) return <DevConfig onStart={handleConfigStart} />;
  if (!user) return <div className="h-screen flex items-center justify-center text-slate-400">Loading Experiment...</div>;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <MobileBlocker />

      {user.phase !== 'WELCOME' && (
        <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="font-bold text-slate-700 tracking-tight">University Research Lab</div>
          <div className="text-xs text-slate-400 font-mono">ID: {user.uid}</div>
        </header>
      )}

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
            <p className="mt-8 text-sm text-slate-400">Institutional Review Board Approved • Study #8821</p>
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
                  Imagine you are applying for a job that involves preparing concise written summaries for a team or supervisor.
                  As part of the selection process, you are asked to produce a professional and accurate summary of a short article.
                </p>
                <p>
                  You may decide how much to rely on the AI assistant and how much personal effort to invest.
                  Your goal is to deliver a summary that reflects your best judgment.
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
          />
        )}

        {user.phase === 'POST_SURVEY' && (
          // Note: Reusing SurveyView for simple Post-Survey requires mapping simple questions to Section structure
          // For simplicity in this prompt, I'm wrapping the simple questions into one section.
          <SurveyView
            title="Post-Task Questionnaire"
            sections={[{
              section_id: 'post_survey',
              topic: 'Experience',
              response_scale: ['1', '2', '3', '4', '5', '6', '7'],
              items: POST_SURVEY_QUESTIONS.map(q => q.text)
            }]}
            onComplete={handlePostSurveyComplete}
            testMode={testMode}
          />
        )}

        {user.phase === 'COMPLETE' && (
          <div className="max-w-2xl mx-auto pt-24 px-6 text-center">
            <div className="bg-emerald-50 p-12 rounded-2xl border border-emerald-100">
              <div className="text-6xl mb-6">✅</div>
              <h2 className="text-3xl font-bold text-emerald-900 mb-4">Submission Complete</h2>
              <p className="text-emerald-700 mb-8 text-lg">
                Thank you for participating. Your data has been successfully recorded.
              </p>
              <div className="bg-white p-6 rounded-lg border border-emerald-200 inline-block">
                <p className="text-sm text-slate-500 uppercase font-bold mb-2">Completion Code</p>
                <code className="text-3xl font-mono text-slate-800">C{user.uid.slice(0, 6).toUpperCase()}</code>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;