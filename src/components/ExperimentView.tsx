import React, { useState, useEffect, useRef } from 'react';
import { UserState } from '../types';
import { logExperimentEvent } from '../services/experimentService';
import { TabArticle } from './TabArticle';
import { TabAI } from './TabAI';
import { TabEditor } from './TabEditor';
import { ARTICLES } from '../constants';
import { usePostHog } from '../hooks/usePostHog';

interface ExperimentViewProps {
  userState: UserState;
  onComplete: (finalText: string, stats: any) => void;
  onAIConfigComplete?: (sliders: Record<string, number>) => void;
}

type TabName = 'article' | 'ai' | 'editor';

const ChatGPTIcon = () => (
  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.0462 6.0462 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1195 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7865a4.4944 4.4944 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.09-1.1088l2.4837-1.4308 2.4622 1.4403v2.8858l-2.4813 1.4308-2.4622-1.4403z" />
  </svg>
);

const BotIcon = () => (
  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
  </svg>
);

export const ExperimentView: React.FC<ExperimentViewProps> = ({ userState, onComplete, onAIConfigComplete }) => {
  const [activeTab, setActiveTab] = useState<TabName>('article');
  const [editorContent, setEditorContent] = useState('');
  const [aiTabRevealed, setAiTabRevealed] = useState(false); // Track if AI tab has been revealed
  const { identifyUser, trackEvent } = usePostHog();

  // Stats tracking
  const [tabStats, setTabStats] = useState({
    article: { count: 1, totalTime: 0 },
    ai: { count: 0, totalTime: 0 },
    editor: { count: 0, totalTime: 0 }
  });

  const [loggedScrollDepths, setLoggedScrollDepths] = useState<number[]>([]);

  const lastSwitchTime = useRef(Date.now());
  const articleData = ARTICLES.find(a => a.id === userState.articleId) || ARTICLES[0];
  const startTimeRef = useRef(userState.startTime || Date.now());

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Initialize PostHog & Track Start
  useEffect(() => {
    identifyUser(userState);
    trackEvent('experiment_started', {
      // userState props already set via identify
      time_since_start: 0
    });

    // Visibility Change Tracking
    const handleVisibilityChange = () => {
      const isVisible = document.visibilityState === 'visible';
      trackEvent(isVisible ? 'page_focus' : 'page_blur', {
        time_since_start: Date.now() - startTimeRef.current
      });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Update time for the current tab before switching or unmounting
  const updateCurrentTabStats = (currentTab: TabName) => {
    const now = Date.now();
    const timeSpent = (now - lastSwitchTime.current);

    setTabStats(prev => ({
      ...prev,
      [currentTab]: {
        ...prev[currentTab],
        totalTime: prev[currentTab].totalTime + timeSpent
      }
    }));

    return timeSpent;
  };

  const switchTab = (newTab: TabName) => {
    if (newTab === activeTab) return;

    const timeSpent = updateCurrentTabStats(activeTab);
    lastSwitchTime.current = Date.now();

    // Increment count for new tab
    setTabStats(prev => ({
      ...prev,
      [newTab]: {
        ...prev[newTab],
        count: prev[newTab].count + 1,
        totalTime: prev[newTab].totalTime // time added on next switch
      }
    }));

    const eventData = {
      from: activeTab,
      to: newTab,
      time_on_previous_ms: timeSpent,
      time_since_start: Date.now() - startTimeRef.current
    };

    // Firebase
    logExperimentEvent(userState.uid, 'Tab_Switch', eventData);

    // PostHog
    trackEvent('tab_viewed', {
      tab: newTab,
      from_tab: activeTab,
      time_since_start: eventData.time_since_start
    });

    setActiveTab(newTab);
  };

  const handleScrollProgress = (percentage: number) => {
    if (!loggedScrollDepths.includes(percentage)) {
      setLoggedScrollDepths(prev => [...prev, percentage]);
      trackEvent('scroll_progress', {
        percentage,
        tab: 'article',
        time_since_start: Date.now() - startTimeRef.current
      });
      logExperimentEvent(userState.uid, 'Article_Scroll', { percentage });
    }
  };

  const handlePaste = (text: string) => {
    logExperimentEvent(userState.uid, 'Content_Pasted', { length: text.length });
    setEditorContent(text); // This will trigger onChange in EditorTab if we were mounting/remounting, but we keep state lifted
    switchTab('editor');
  };

  const handleRevealAI = () => {
    // Reveal the AI tab and switch to it
    if (!aiTabRevealed) {
      setAiTabRevealed(true);
      logExperimentEvent(userState.uid, 'AI_Tab_Revealed', { timestamp: Date.now() });
      trackEvent('ai_tab_revealed', {
        time_since_start: Date.now() - startTimeRef.current
      });
    }
    switchTab('ai');
  };

  const handleFinalSubmit = () => {
    // Capture final seconds on current tab
    updateCurrentTabStats(activeTab);

    trackEvent('experiment_finished', {
      time_since_start: Date.now() - startTimeRef.current,
      final_word_count: editorContent.split(/\s+/).length
    });

    onComplete(editorContent, tabStats);
  };

  // Debounced Summary Tracking
  useEffect(() => {
    const handler = setTimeout(() => {
      // Only track if content is significant and we are in the editor or just switched
      if (editorContent.length > 0) {
        trackEvent('summary_changed', {
          word_count: editorContent.split(/\s+/).filter(w => w.length > 0).length,
          character_count: editorContent.length,
          time_since_start: Date.now() - startTimeRef.current
        });
      }
    }, 2000); // 2 second debounce

    return () => clearTimeout(handler);
  }, [editorContent]);

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-80px)] flex flex-col py-6 px-4">
      {/* Tab Navigation - Progressive Reveal: Article, Editor, then AI (on right) */}
      <div className="flex space-x-2">
        <button
          onClick={() => switchTab('article')}
          className={`flex-1 py-3 px-4 rounded-t-lg font-semibold text-sm transition-colors border-t border-l border-r flex items-center justify-center
            ${activeTab === 'article'
              ? 'bg-white border-slate-200 border-b-white text-blue-600 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]'
              : 'bg-slate-100 border-transparent text-slate-500 hover:bg-slate-200 hover:text-slate-700'
            }`}
        >
          <span className="mr-2">📄</span> Source Article
        </button>

        <button
          onClick={() => switchTab('editor')}
          className={`flex-1 py-3 px-4 rounded-t-lg font-semibold text-sm transition-colors border-t border-l border-r flex items-center justify-center
            ${activeTab === 'editor'
              ? 'bg-white border-slate-200 border-b-white text-blue-600 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]'
              : 'bg-slate-100 border-transparent text-slate-500 hover:bg-slate-200 hover:text-slate-700'
            }`}
        >
          <span className="mr-2">📝</span> My Editor
        </button>

        {/* AI tab only shown after being revealed */}
        {userState.conditionGroup !== 'no_ai' && aiTabRevealed && (
          <button
            onClick={() => switchTab('ai')}
            className={`flex-1 py-3 px-4 rounded-t-lg font-semibold text-sm transition-colors border-t border-l border-r flex items-center justify-center
              ${activeTab === 'ai'
                ? 'bg-white border-slate-200 border-b-white text-blue-600 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]'
                : 'bg-slate-100 border-transparent text-slate-500 hover:bg-slate-200 hover:text-slate-700'
              }`}
          >
            {userState.aiFamiliarity === 'familiar' ? <ChatGPTIcon /> : <BotIcon />}
            AI Assistant
          </button>
        )}
      </div>

      {/* Tab Content Area */}
      <div className="flex-1 relative">
        <div className={`absolute inset-0 ${activeTab === 'article' ? 'block' : 'hidden'}`}>
          <TabArticle article={articleData} onScrollProgress={handleScrollProgress} />
        </div>

        {userState.conditionGroup !== 'no_ai' && (
          <div className={`absolute inset-0 ${activeTab === 'ai' ? 'block' : 'hidden'}`}>
            <TabAI
              userState={userState}
              onPaste={handlePaste}
              editorHasText={editorContent.length > 0}
              onConfigComplete={onAIConfigComplete}
            />
          </div>
        )}

        <div className={`absolute inset-0 ${activeTab === 'editor' ? 'block' : 'hidden'}`}>
          <TabEditor
            content={editorContent}
            onChange={(val) => {
              setEditorContent(val);
            }}
            onSubmit={handleFinalSubmit}
            onRevealAI={userState.conditionGroup !== 'no_ai' && !aiTabRevealed ? handleRevealAI : undefined}
            userState={userState}
          />
        </div>
      </div>
    </div>
  );
};