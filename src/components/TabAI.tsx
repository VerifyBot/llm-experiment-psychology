import React, { useState, useRef, useEffect } from 'react';
import { UserState } from '../types';
import { GENERIC_AI_RESPONSES } from '../constants';
import { logExperimentEvent, updateAIUsageStatus, logAIGeneration } from '../services/experimentService';
import { usePostHog } from '../hooks/usePostHog';

interface TabAIProps {
  userState: UserState;
  onPaste: (text: string) => void;
  editorHasText: boolean;
}

// ChatGPT Logo Component
const ChatGPTLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M37.5324 16.8707C37.9808 15.5241 38.1363 14.0974 37.9886 12.6859C37.8409 11.2744 37.3934 9.91076 36.676 8.68622C35.6126 6.83404 33.9882 5.3676 32.0373 4.4985C30.0864 3.62941 27.9098 3.40259 25.8215 3.85078C24.8796 2.7893 23.7219 1.94125 22.4257 1.36341C21.1295 0.785575 19.7249 0.491269 18.3058 0.500197C16.1708 0.495044 14.0893 1.16803 12.3614 2.42214C10.6335 3.67624 9.34853 5.44666 8.6917 7.47815C7.30085 7.76286 5.98686 8.3414 4.8377 9.17505C3.68854 10.0087 2.73073 11.0782 2.02839 12.312C0.956464 14.1591 0.498905 16.2988 0.721698 18.4228C0.944492 20.5467 1.83612 22.5449 3.268 24.1293C2.81966 25.4759 2.66413 26.9026 2.81182 28.3141C2.95951 29.7256 3.40701 31.0892 4.12437 32.3138C5.18791 34.1659 6.8123 35.6322 8.76321 36.5013C10.7141 37.3704 12.8907 37.5973 14.9789 37.1492C15.9208 38.2107 17.0786 39.0587 18.3747 39.6366C19.6709 40.2144 21.0755 40.5087 22.4946 40.4998C24.6307 40.5054 26.7133 39.8321 28.4418 38.5772C30.1704 37.3223 31.4556 35.5506 32.1119 33.5179C33.5027 33.2332 34.8167 32.6547 35.9659 31.821C37.115 30.9874 38.0728 29.9178 38.7752 28.684C39.8458 26.8371 40.3023 24.6979 40.0789 22.5748C39.8556 20.4517 38.9639 18.4544 37.5324 16.8707ZM22.4978 37.8849C20.7443 37.8874 19.0459 37.2733 17.6994 36.1501C17.7601 36.117 17.8666 36.0586 17.936 36.0161L25.9004 31.4156C26.1003 31.3019 26.2663 31.137 26.3813 30.9378C26.4964 30.7386 26.5563 30.5124 26.5549 30.2825V19.0542L29.9213 20.998C29.9389 21.0068 29.9541 21.0198 29.9656 21.0359C29.977 21.052 29.9842 21.0707 29.9867 21.0902V30.3889C29.9842 32.375 29.1946 34.2791 27.7909 35.6841C26.3872 37.0892 24.4838 37.8806 22.4978 37.8849ZM6.39227 31.0064C5.51397 29.4888 5.19742 27.7107 5.49804 25.9832C5.55718 26.0187 5.66048 26.0818 5.73461 26.1244L13.699 30.7248C13.8975 30.8408 14.1233 30.902 14.3532 30.902C14.583 30.902 14.8088 30.8408 15.0073 30.7248L24.731 25.1103V28.9979C24.7321 29.0177 24.7283 29.0376 24.7199 29.0556C24.7115 29.0736 24.6988 29.0893 24.6829 29.1012L16.6317 33.7497C14.9096 34.7416 12.8643 35.0097 10.9447 34.4954C9.02506 33.9811 7.38785 32.7263 6.39227 31.0064ZM4.29707 13.6194C5.17156 12.0998 6.55279 10.9364 8.19885 10.3327C8.19885 10.4013 8.19491 10.5228 8.19491 10.6071V19.808C8.19351 20.0378 8.25334 20.2638 8.36823 20.4629C8.48312 20.6619 8.64893 20.8267 8.84863 20.9404L18.5723 26.5542L15.206 28.4979C15.1894 28.5089 15.1703 28.5155 15.1505 28.5173C15.1307 28.5191 15.1107 28.516 15.0924 28.5082L7.04046 23.8557C5.32135 22.8601 4.06716 21.2235 3.55289 19.3046C3.03862 17.3858 3.30624 15.3413 4.29707 13.6194ZM31.955 20.0556L22.2312 14.4411L25.5976 12.4981C25.6142 12.4872 25.6333 12.4805 25.6531 12.4787C25.6729 12.4769 25.6928 12.4801 25.7111 12.4879L33.7631 17.1364C34.9967 17.849 36.0017 18.8982 36.6606 20.1613C37.3194 21.4244 37.6047 22.849 37.4832 24.2684C37.3617 25.6878 36.8382 27.0432 35.9743 28.1759C35.1103 29.3086 33.9415 30.1717 32.6047 30.6641C32.6047 30.5947 32.6047 30.4733 32.6047 30.3889V21.188C32.6066 20.9586 32.5474 20.7328 32.4332 20.5338C32.319 20.3348 32.154 20.1698 31.955 20.0556ZM35.3055 15.0128C35.2464 14.9765 35.1431 14.9142 35.069 14.8717L27.1045 10.2712C26.906 10.1554 26.6803 10.0943 26.4504 10.0943C26.2206 10.0943 25.9948 10.1554 25.7963 10.2712L16.0726 15.8858V11.9982C16.0715 11.9783 16.0753 11.9585 16.0837 11.9405C16.0921 11.9225 16.1048 11.9068 16.1207 11.8949L24.1719 7.25025C25.4053 6.53903 26.8158 6.19376 28.2383 6.25482C29.6608 6.31589 31.0364 6.78077 32.2044 7.59508C33.3723 8.40939 34.2842 9.53945 34.8334 10.8531C35.3826 12.1667 35.5464 13.6095 35.3055 15.0128ZM14.2424 21.9419L10.8752 19.9981C10.8576 19.9893 10.8423 19.9763 10.8309 19.9602C10.8195 19.9441 10.8122 19.9254 10.8098 19.9058V10.6071C10.8107 9.18295 11.2173 7.78848 11.9819 6.58696C12.7466 5.38544 13.8377 4.42659 15.1275 3.82264C16.4173 3.21869 17.8524 2.99464 19.2649 3.1767C20.6775 3.35876 22.0089 3.93941 23.1034 4.85067C23.0427 4.88379 22.937 4.94215 22.8668 4.98473L14.9024 9.58517C14.7025 9.69878 14.5366 9.86356 14.4215 10.0626C14.3065 10.2616 14.2466 10.4877 14.2479 10.7175L14.2424 21.9419ZM16.071 17.9991L20.4018 15.4978L24.7325 17.9975V22.9985L20.4018 25.4983L16.071 22.9985V17.9991Z" fill="currentColor" />
  </svg>
);

const parameterTooltips = {
  speed: {
    title: "Speed",
    description: "Controls the trade-off between response speed and depth of analysis",
    left: "Slower processing with deeper, more thorough analysis",
    right: "Faster response with quicker, surface-level summary"
  },
  quality: {
    title: "Quality",
    description: "Determines the complexity and nuance of the generated summary",
    left: "Basic, high-level overview suitable for quick reading",
    right: "Complex, nuanced analysis with detailed insights"
  },
  control: {
    title: "Control",
    description: "Sets how much autonomy the AI has in interpreting the article",
    left: "AI decides which parts are important (Automated)",
    right: "AI follows strict, manual guidance (Manual)"
  },
  trust: {
    title: "Trust",
    description: "Influences the verification level of the AI's output",
    left: "Output includes sources for manual verification",
    right: "Output is presented confidently without citations (Blind trust)"
  },
  compensation: {
    title: "Compensation",
    description: "Willingness to sacrifice a portion of the fee for higher quality results",
    left: "No fee sacrifice (0%)",
    right: "Sacrifice 25% of fee for best results"
  }
};

export const TabAI: React.FC<TabAIProps> = ({ userState, onPaste, editorHasText }) => {
  const { conditionGroup, aiFamiliarity } = userState;
  const { trackEvent } = usePostHog();

  const [sliders, setSliders] = useState({
    speed: 4,
    quality: 4,
    control: 4,
    trust: 4,
    compensation: 1,
  });

  const [hasStarted, setHasStarted] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTuner, setShowTuner] = useState(true);
  const [generationCount, setGenerationCount] = useState(0);

  const [showOverwriteModal, setShowOverwriteModal] = useState(false);
  const [showUsageConfirmModal, setShowUsageConfirmModal] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isChatGPT = aiFamiliarity === 'familiar';
  const displayPrompt = generationCount > 0
    ? "Please regenerate a different version of the summary"
    : "Please generate this summary";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (hasStarted) {
      setTimeout(scrollToBottom, 100);
    }
  }, [hasStarted, isProcessing, generatedText]);

  // Log "untouched" if they leave without using AI - this logic needs to be careful
  // Probably better handled by checking the DB state on completion, or tracking "first view"
  // Let's rely on the absence of "clicked" or "hesitated" logs for "untouched".

  const handleSliderChange = (key: keyof typeof sliders, value: number) => {
    setSliders(prev => ({ ...prev, [key]: value }));
    logExperimentEvent(userState.uid, 'Slider_Adjusted', { slider: key, value });
  };

  const handleSendClick = () => {
    if (generationCount === 0) {
      setShowUsageConfirmModal(true);
    } else {
      executeGeneration();
    }
  };

  const handleInputClick = () => {
    // alert("This input is pre-filled for the experiment. Please use the generate/refresh button.");
  };

  const confirmUsage = () => {
    setShowUsageConfirmModal(false);
    updateAIUsageStatus(userState.uid, 'clicked');
    executeGeneration();
  };

  const cancelUsage = () => {
    setShowUsageConfirmModal(false);
    updateAIUsageStatus(userState.uid, 'hesitated');
    logExperimentEvent(userState.uid, 'AI_Usage_Cancelled', { timestamp: Date.now() });
  };

  const executeGeneration = () => {
    setHasStarted(true);
    setIsProcessing(true);
    setGeneratedText(null);

    if (showTuner) {
      setShowTuner(false);
    }

    const currentGenCount = generationCount + 1;
    setGenerationCount(currentGenCount);

    const delay = Math.floor(Math.random() * 2000) + 1500;
    const randomResponse = GENERIC_AI_RESPONSES[Math.floor(Math.random() * GENERIC_AI_RESPONSES.length)];

    const generationData = {
      generation_number: currentGenCount,
      delay_seconds: delay / 1000,
      tuned_params: conditionGroup === 'tradeoff_ai' ? sliders : 'automated',
      response_length: randomResponse.length,
      response_text: randomResponse, // Log the actual text as requested
      time_since_start: Date.now() - userState.startTime
    };

    // Firebase Logging
    logAIGeneration(userState.uid, generationData);

    // PostHog Tracking
    trackEvent('ai_prompt_sent', {
      generation_number: currentGenCount,
      tuned_params: conditionGroup === 'tradeoff_ai' ? sliders : 'automated',
      response_length: randomResponse.length
    });

    setTimeout(() => {
      setGeneratedText(randomResponse);
      setIsProcessing(false);
    }, delay);
  };

  const handleTransferClick = () => {
    if (editorHasText) {
      setShowOverwriteModal(true);
    } else {
      executePaste();
    }
  };

  const executePaste = () => {
    if (generatedText) {
      onPaste(generatedText);
      setShowOverwriteModal(false);
    }
  };

  const renderSlider = (
    key: keyof typeof sliders,
    label: string,
    desc: string,
    leftLabel: string,
    rightLabel: string,
    isDark: boolean = false
  ) => (
    <div key={key} className="flex flex-col mb-3 relative">
      <div className="flex justify-between items-end mb-1">
        <div className="flex items-center gap-1">
          <label className={`text-sm font-bold ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>{label}</label>
          <button
            className="text-slate-400 hover:text-blue-500 transition-colors"
            onClick={() => setActiveTooltip(activeTooltip === key ? null : key)}
            onMouseEnter={() => setActiveTooltip(key)}
            onMouseLeave={() => setActiveTooltip(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
        {/* Replaced 'Level: X' with just the slider as requested */}
      </div>

      {/* Tooltip */}
      {activeTooltip === key && (
        <div className="absolute left-0 bottom-full mb-2 w-64 p-3 bg-slate-800 text-white text-xs rounded-lg shadow-xl z-30 pointer-events-none">
          <p className="font-bold mb-1">{parameterTooltips[key].description}</p>
          <div className="grid grid-cols-2 gap-2 mt-2 opacity-90">
            <div><span className="font-semibold text-slate-300">Left:</span> {parameterTooltips[key].left}</div>
            <div><span className="font-semibold text-slate-300">Right:</span> {parameterTooltips[key].right}</div>
          </div>
          <div className="absolute bottom-0 left-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-slate-800"></div>
        </div>
      )}

      <p className={`text-xs mb-2 leading-tight ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>{desc}</p>
      <div className="flex items-center space-x-3">
        <span className={`text-[10px] w-12 text-right font-medium uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{leftLabel}</span>
        <input
          type="range"
          min="1" max="7"
          value={sliders[key]}
          onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
          className={`flex-1 h-2 rounded-lg appearance-none cursor-pointer ${isDark ? 'bg-slate-200 accent-black' : 'bg-slate-200 accent-blue-500'}`}
        />
        <span className={`text-[10px] w-12 font-medium uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{rightLabel}</span>
      </div>
    </div>
  );

  // ChatGPT Mode (Familiar)
  if (isChatGPT) {
    return (
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-4 sticky top-0 bg-white z-10 border-b border-slate-200">
          <div className="flex items-center space-x-2 text-slate-700 font-semibold text-lg">
            <ChatGPTLogo className="w-6 h-6" />
            <span>ChatGPT 4o</span>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto w-full min-h-0 pb-4 scroll-smooth">
          {!hasStarted ? (
            <div className="h-full flex flex-col items-center justify-center p-4 text-center">
              <h2 className="text-2xl font-semibold text-slate-800">How can I help you today?</h2>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full pt-8 px-4">
              {/* User Messages */}
              {/* We could render history here if we stored it, but for now just the latest or a simulated history */}
              {/* For simplicity/current scope, showing just the latest interaction pair or assuming one session */}

              <div className="flex justify-end mb-8">
                <div className="bg-slate-100 text-slate-800 px-5 py-3 rounded-2xl rounded-tr-sm max-w-[85%]">
                  {displayPrompt}
                </div>
              </div>

              {/* AI Response */}
              <div className="flex items-start mb-4">
                <div className="mr-3 flex-shrink-0">
                  <ChatGPTLogo className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex-1 text-slate-800 leading-relaxed text-base pt-1">
                  {isProcessing ? (
                    <span className="animate-pulse">Thinking...</span>
                  ) : (
                    <div className="prose prose-sm max-w-none">
                      <p>{generatedText}</p>
                      <button
                        onClick={handleTransferClick}
                        className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105 flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Paste to Editor
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-200 sticky bottom-0 bg-white z-20">
          <div className="max-w-3xl mx-auto">
            {/* Tuner Container - Toggleable */}
            {conditionGroup === 'tradeoff_ai' && showTuner && (
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm mb-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {renderSlider('speed', 'Speed', 'Trade-off: Fast response vs Deep analysis', 'Slow', 'Fast', true)}
                  {renderSlider('quality', 'Quality', 'Trade-off: Basic overview vs Complex nuance', 'Basic', 'High', true)}
                  {renderSlider('control', 'Control', 'What control do you give AI to do the assignment?', 'Auto', 'Manual', true)}
                  {renderSlider('trust', 'Trust', 'How are you planning to trust the AI response?', 'Verify', 'Blind', true)}
                  <div className="md:col-span-2">
                    {renderSlider('compensation', 'Compensation', 'Give up portion of fee for coherent result.', '0% ($0)', '25% (-$)', true)}
                  </div>
                </div>
              </div>
            )}

            {/* Chat Input Row */}
            <div className="flex items-center gap-2">
              {/* Tune Options Toggle Button */}
              {conditionGroup === 'tradeoff_ai' && (
                <button
                  onClick={() => setShowTuner(!showTuner)}
                  className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors flex-shrink-0"
                >
                  ⚙️ {showTuner ? 'Hide' : 'Tune'} Options
                </button>
              )}

              {/* Chat Input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  readOnly
                  value={displayPrompt}
                  onClick={handleInputClick}
                  className="w-full bg-slate-100 text-slate-700 px-4 py-3 pr-12 rounded-3xl cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-slate-300"
                />
                <button
                  onClick={handleSendClick}
                  disabled={isProcessing}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {generationCount > 0 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        {showOverwriteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md">
              <h3 className="text-lg font-bold text-slate-800 mb-2">Overwrite Editor Content?</h3>
              <p className="text-slate-600 mb-6">This will replace your current editor content with the AI-generated summary.</p>
              <div className="flex gap-3 justify-end">
                <button onClick={() => setShowOverwriteModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={executePaste} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">Overwrite</button>
              </div>
            </div>
          </div>
        )}

        {showUsageConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md">
              <h3 className="text-lg font-bold text-slate-800 mb-2">Confirm AI Usage</h3>
              <p className="text-slate-600 mb-6">Using the AI assistant will be logged as part of the experiment. Continue?</p>
              <div className="flex gap-3 justify-end">
                <button onClick={cancelUsage} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
                <button onClick={confirmUsage} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Continue</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Generic AI Mode (Unfamiliar) - Light Theme
  return (
    <div className="h-full bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="h-14 border-b border-slate-300 bg-white px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-slate-700 font-semibold text-lg tracking-wide">AI Assistant System</span>
        </div>
        {generatedText && (
          <button
            onClick={handleTransferClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm shadow-sm"
          >
            Transfer message to editor
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-4 p-4 min-h-0">
        {/* Left Panel - Tuner (if tradeoff mode) */}
        {conditionGroup === 'tradeoff_ai' && (
          <div className="w-80 bg-white border border-slate-300 rounded-lg p-4 shadow-sm overflow-y-auto">
            <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Configuration Parameters</h3>
            {renderSlider('speed', 'Speed', 'Fast response vs Deep analysis', 'Slow', 'Fast', false)}
            {renderSlider('quality', 'Quality', 'Basic overview vs Complex nuance', 'Basic', 'High', false)}
            {renderSlider('control', 'Control', 'AI autonomy level', 'Auto', 'Manual', false)}
            {renderSlider('trust', 'Trust', 'Verification approach', 'Verify', 'Blind', false)}
            {renderSlider('compensation', 'Compensation', 'Fee sacrifice for quality', '0%', '25%', false)}
          </div>
        )}

        {/* Right Panel - AI Response */}
        <div className="flex-1 bg-white border border-slate-300 rounded-lg p-6 shadow-sm overflow-y-auto">
          {!hasStarted ? (
            <div className="h-full flex items-center justify-center text-slate-400">
              <p className="text-lg">Ready to process your request</p>
            </div>
          ) : (
            <div className="prose prose-slate max-w-none">
              {isProcessing ? (
                <p className="text-slate-500 animate-pulse">Processing request...</p>
              ) : (
                <p className="text-slate-700 leading-relaxed">{generatedText}</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Input Area */}
      <div className="p-4 border-t border-slate-300 bg-white">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          {/* Chat Input */}
          <div className="relative flex-1">
            <input
              type="text"
              readOnly
              value={displayPrompt}
              onClick={handleInputClick}
              className="w-full bg-slate-100 text-slate-700 px-4 py-3 pr-12 rounded-lg border border-slate-300 cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSendClick}
              disabled={isProcessing}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {generationCount > 0 ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Modals duplicated for Generic Mode */}
      {showOverwriteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md border border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Overwrite Editor Content?</h3>
            <p className="text-slate-600 mb-6">This will replace your current editor content.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowOverwriteModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
              <button onClick={executePaste} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">Overwrite</button>
            </div>
          </div>
        </div>
      )}

      {showUsageConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md border border-slate-300">
            <h3 className="text-lg font-bold text-slate-800 mb-2">Confirm AI Usage</h3>
            <p className="text-slate-600 mb-6">Using the AI assistant will be logged. Continue?</p>
            <div className="flex gap-3 justify-end">
              <button onClick={cancelUsage} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
              <button onClick={confirmUsage} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Continue</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};