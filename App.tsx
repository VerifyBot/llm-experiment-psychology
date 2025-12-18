import React, { useState, useEffect } from 'react';
import { UserState, ExperimentPhase, ConditionGroup, AIFamiliarity } from './types';
import { initializeUser, saveUserState, logEvent } from './services/mockService';
import { PRE_SURVEY_QUESTIONS, POST_SURVEY_QUESTIONS } from './constants';
import { MobileBlocker } from './components/MobileBlocker';
import { SurveyView } from './components/SurveyView';
import { ExperimentView } from './components/ExperimentView';
import { DevConfig } from './components/DevConfig';

const App: React.FC = () => {
  const [user, setUser] = useState<UserState | null>(null);
  const [isConfiguring, setIsConfiguring] = useState(true);

  useEffect(() => {
    // Check if session exists in storage
    const stored = localStorage.getItem('ai_experiment_state_v3');
    if (stored) {
      setUser(JSON.parse(stored));
      setIsConfiguring(false);
    }
  }, []);

  const handleConfigStart = (condition: ConditionGroup, familiarity: AIFamiliarity) => {
    const currentUser = initializeUser(condition, familiarity);
    setUser(currentUser);
    setIsConfiguring(false);
    logEvent('Session_Start', { condition, familiarity });
  };

  const updatePhase = (newPhase: ExperimentPhase, additionalData: Partial<UserState> = {}) => {
    if (!user) return;
    const updatedUser = { ...user, phase: newPhase, ...additionalData };
    setUser(updatedUser);
    saveUserState(updatedUser);
  };

  const handlePreSurveyComplete = (data: Record<string, any>) => {
    updatePhase('INSTRUCTIONS', { preSurveyData: data });
  };

  const handleTaskComplete = (finalText: string) => {
    updatePhase('POST_SURVEY', {
      taskData: {
        finalText,
        wordCount: finalText.split(/\s+/).length,
        interactionHistory: [] // simplified for mock
      }
    });
    logEvent('Task_Submitted', { length: finalText.length });
  };

  const handlePostSurveyComplete = (data: Record<string, any>) => {
    updatePhase('COMPLETE', { 
      postSurveyData: data, 
      completedAt: Date.now() 
    });
  };

  if (isConfiguring) {
    return <DevConfig onStart={handleConfigStart} />;
  }

  if (!user) return <div className="h-screen flex items-center justify-center text-slate-400">Loading Experiment...</div>;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <MobileBlocker />
      
      {/* Universal Header (except Welcome) */}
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
            questions={PRE_SURVEY_QUESTIONS}
            onComplete={handlePreSurveyComplete}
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
          <SurveyView
            title="Post-Task Questionnaire"
            questions={POST_SURVEY_QUESTIONS}
            onComplete={handlePostSurveyComplete}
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
                 <code className="text-3xl font-mono text-slate-800">C123456</code>
               </div>
               <p className="mt-8 text-sm text-slate-500">
                 You will be redirected to Prolific shortly...
               </p>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
