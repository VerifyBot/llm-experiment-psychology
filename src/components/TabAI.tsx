import React, { useState, useRef, useEffect } from 'react';
import { UserState } from '../types';
import { GENERIC_AI_RESPONSES } from '../constants';
import { logExperimentEvent } from '../services/experimentService';

interface TabAIProps {
  userState: UserState;
  onPaste: (text: string) => void;
  editorHasText: boolean;
}

export const TabAI: React.FC<TabAIProps> = ({ userState, onPaste, editorHasText }) => {
  const { conditionGroup, aiFamiliarity } = userState;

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

  const [showOverwriteModal, setShowOverwriteModal] = useState(false);
  const [showUsageConfirmModal, setShowUsageConfirmModal] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isChatGPT = aiFamiliarity === 'familiar';
  const PREFILLED_PROMPT = "Please summarize the article.";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (hasStarted) {
      setTimeout(scrollToBottom, 100);
    }
  }, [hasStarted, isProcessing, generatedText]);

  const handleSliderChange = (key: keyof typeof sliders, value: number) => {
    setSliders(prev => ({ ...prev, [key]: value }));
    logExperimentEvent(userState.uid, 'Slider_Adjusted', { slider: key, value });
  };

  const handleGenerateClick = () => {
    setShowUsageConfirmModal(true);
  };

  const confirmUsage = () => {
    setShowUsageConfirmModal(false);
    executeGeneration();
  };

  const executeGeneration = () => {
    setHasStarted(true);
    setIsProcessing(true);
    setGeneratedText(null);

    // Randomize delay slightly (1.5s - 3.5s)
    const delay = Math.floor(Math.random() * 2000) + 1500;

    // Completely random selection from generic responses, ignoring sliders
    const randomResponse = GENERIC_AI_RESPONSES[Math.floor(Math.random() * GENERIC_AI_RESPONSES.length)];

    logExperimentEvent(userState.uid, 'AI_Generated', {
      delay_seconds: delay / 1000,
      sliders_at_generation: conditionGroup === 'tradeoff_ai' ? sliders : 'automated',
      selected_response_length: randomResponse.length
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
    <div key={key} className="flex flex-col mb-1">
      <div className="flex justify-between items-end mb-1">
         <label className={`text-sm font-bold ${isDark ? 'text-slate-700' : 'text-slate-200'}`}>{label}</label>
         <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Level: {sliders[key]}</span>
      </div>
      <p className={`text-xs mb-2 leading-tight ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{desc}</p>
      <div className="flex items-center space-x-3">
        <span className={`text-[10px] w-12 text-right font-medium uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{leftLabel}</span>
        <input
          type="range"
          min="1" max="7"
          value={sliders[key]}
          onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
          className={`flex-1 h-2 rounded-lg appearance-none cursor-pointer ${isDark ? 'bg-slate-200 accent-black' : 'bg-slate-700 accent-indigo-400'}`}
        />
        <span className={`text-[10px] w-12 font-medium uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{rightLabel}</span>
      </div>
    </div>
  );

  // ... (Keeping the rest of the render logic similar but stripped of complex conditionals where needed)

  if (isChatGPT) {
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="h-14 flex items-center justify-between px-4 sticky top-0 bg-white z-10 border-b border-transparent">
           <div className="flex items-center space-x-2 text-slate-700 font-semibold text-lg">
              <span>ChatGPT 4o</span>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto w-full min-h-0 pb-32 scroll-smooth">
          {!hasStarted ? (
            <div className="h-full flex flex-col items-center justify-center p-4 text-center">
               <h2 className="text-2xl font-semibold text-slate-800">How can I help you today?</h2>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full pt-8 px-4">
               <div className="flex justify-end mb-8">
                  <div className="bg-slate-100 text-slate-800 px-5 py-3 rounded-2xl rounded-tr-sm max-w-[85%]">
                    {PREFILLED_PROMPT}
                  </div>
               </div>

               <div className="flex items-start mb-4">
                  <div className="w-8 h-8 rounded-full bg-green-500 mr-3 flex items-center justify-center text-white font-bold">AI</div>
                  <div className="flex-1 text-slate-800 leading-relaxed text-base pt-1">
                    {isProcessing ? (
                       <span className="animate-pulse">Thinking...</span>
                    ) : (
                       <div className="prose prose-sm max-w-none">
                          <p>{generatedText}</p>
                          <button onClick={handleTransferClick} className="mt-4 text-xs border border-slate-300 px-3 py-1 rounded">Paste to Editor</button>
                       </div>
                    )}
                  </div>
               </div>
               <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="p-4 border-t border-transparent sticky bottom-0 bg-white z-20">
           <div className="max-w-3xl mx-auto">
              {conditionGroup === 'tradeoff_ai' ? (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-4">
                     {renderSlider('speed', 'Speed', 'Trade-off: Fast response vs Deep analysis', 'Slow', 'Fast', true)}
                     {renderSlider('quality', 'Quality', 'Trade-off: Basic overview vs Complex nuance', 'Basic', 'High', true)}
                     {renderSlider('control', 'Control', 'What control do you give AI to do the assignment?', 'Auto', 'Manual', true)}
                     {renderSlider('trust', 'Trust', 'How are you planning to trust the AI response?', 'Verify', 'Blind', true)}
                     <div className="md:col-span-2">
                       {renderSlider('compensation', 'Compensation', 'Give up portion of fee for coherent result.', '0% ($0)', '25% (-$)', true)}
                     </div>
                   </div>
                   <button onClick={handleGenerateClick} disabled={isProcessing} className="w-full bg-black text-white font-medium py-3 rounded-xl">
                     {isProcessing ? 'Generating...' : 'Generate Summary'}
                   </button>
                </div>
              ) : (
                <div className="relative">
                   <input type="text" readOnly value={PREFILLED_PROMPT} className="w-full bg-slate-100 p-4 rounded-3xl" />
                   <button onClick={handleGenerateClick} className="absolute right-2 bottom-2 bg-black text-white p-2 rounded-full">↑</button>
                </div>
              )}
           </div>
        </div>

        {/* Modals reused from original */}
        {showOverwriteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-lg shadow-xl">
              <p className="mb-4">Overwrite existing editor content?</p>
              <button onClick={() => setShowOverwriteModal(false)} className="mr-2">Cancel</button>
              <button onClick={executePaste} className="bg-red-600 text-white px-4 py-2 rounded">Overwrite</button>
            </div>
          </div>
        )}

        {showUsageConfirmModal && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
             <div className="bg-white p-6 rounded-lg shadow-xl">
               <p className="mb-4">Using AI will be logged. Continue?</p>
               <button onClick={() => setShowUsageConfirmModal(false)} className="mr-2">Cancel</button>
               <button onClick={confirmUsage} className="bg-blue-600 text-white px-4 py-2 rounded">Continue</button>
             </div>
           </div>
        )}
      </div>
    );
  }

  // Fallback for Unfamiliar interface (simplified for brevity but functional)
  return (
    <div className="h-full bg-slate-900 text-green-400 p-6 font-mono flex flex-col">
       <div className="border-b border-green-800 pb-4 mb-4 flex justify-between">
         <span>SYSTEM_V2.1</span>
         {generatedText && <button onClick={handleTransferClick}>[TRANSFER_DATA]</button>}
       </div>

       <div className="flex-1 flex gap-4">
         <div className="w-1/3 border-r border-green-900 pr-4">
            {conditionGroup === 'tradeoff_ai' ? (
                <div>
                   {renderSlider('speed', 'Speed', 'Fast vs Deep', 'Slow', 'Fast', false)}
                   {renderSlider('quality', 'Quality', 'Basic vs Complex', 'Basic', 'High', false)}
                   {renderSlider('control', 'Control', 'Auto vs Manual', 'Auto', 'Manual', false)}
                   {renderSlider('trust', 'Trust', 'Verify vs Blind', 'Verify', 'Blind', false)}
                   {renderSlider('compensation', 'Compensation', 'Fee Sacrifice', '0%', '25%', false)}
                   <button onClick={handleGenerateClick} className="w-full bg-green-900 text-green-100 py-2 mt-4">EXECUTE</button>
                </div>
            ) : (
                <button onClick={handleGenerateClick} className="w-full bg-green-900 text-green-100 py-2">EXECUTE_DEFAULT</button>
            )}
         </div>
         <div className="flex-1 bg-black p-4 border border-green-900 overflow-y-auto">
             {isProcessing ? <span className="animate-pulse">PROCESSING_STREAMS...</span> : generatedText}
         </div>
       </div>

       {/* Duplicate Modals for this view would go here */}
       {showUsageConfirmModal && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
             <div className="bg-slate-800 border border-green-500 p-6">
               <p className="mb-4">CONFIRM UTILIZATION?</p>
               <button onClick={() => setShowUsageConfirmModal(false)} className="mr-4 text-slate-400">ABORT</button>
               <button onClick={confirmUsage} className="text-green-400 border border-green-400 px-4 py-1">CONFIRM</button>
             </div>
           </div>
       )}
    </div>
  );
};