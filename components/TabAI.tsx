import React, { useState, useRef, useEffect } from 'react';
import { UserState } from '../types';
import { AI_RESPONSES } from '../constants';
import { logEvent } from '../services/mockService';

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
    compensation: 1, // 1=0%, 7=25%
  });

  const [hasStarted, setHasStarted] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [showOverwriteModal, setShowOverwriteModal] = useState(false);
  const [showUsageConfirmModal, setShowUsageConfirmModal] = useState(false);
  const [hasConfirmedUsage, setHasConfirmedUsage] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Constants for styling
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
  };

  const handleGenerateClick = () => {
    if (!hasConfirmedUsage) {
      setShowUsageConfirmModal(true);
    } else {
      executeGeneration();
    }
  };

  const confirmUsage = () => {
    setHasConfirmedUsage(true);
    setShowUsageConfirmModal(false);
    executeGeneration();
  };

  const executeGeneration = () => {
    setHasStarted(true);
    setIsProcessing(true);
    setGeneratedText(null);

    const isFast = sliders.speed >= 5;
    const delay = isFast ? 1500 : 3000; 

    // Content Selection Logic
    const isHighQuality = sliders.quality >= 4;
    const shouldUseHighQuality = conditionGroup === 'automated_ai' ? true : isHighQuality;

    const pool = shouldUseHighQuality ? AI_RESPONSES.content.high_quality : AI_RESPONSES.content.low_quality;
    const result = pool[Math.floor(Math.random() * pool.length)];

    logEvent('AI_Generate_Click', { 
      delay_seconds: delay / 1000,
      sliders: conditionGroup === 'tradeoff_ai' ? sliders : 'automated'
    });

    setTimeout(() => {
      setGeneratedText(result);
      setIsProcessing(false);
      logEvent('AI_Response_Viewed', {});
    }, delay);
  };

  const handleTransferClick = () => {
    if (editorHasText) {
      logEvent('Editor_Paste_Warning_Triggered', {});
      setShowOverwriteModal(true);
    } else {
      executePaste();
    }
  };

  const executePaste = () => {
    if (generatedText) {
      logEvent('Editor_Paste_Confirmed', { overwritten: editorHasText });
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

  if (conditionGroup === 'no_ai') return null;

  // --- RENDER: CHATGPT STYLE ---
  if (isChatGPT) {
    return (
      <div className="h-full flex flex-col bg-white">
        {/* ChatGPT Header */}
        <div className="h-14 flex items-center justify-between px-4 sticky top-0 bg-white z-10 border-b border-transparent">
           <div className="flex items-center space-x-2 text-slate-700 font-semibold text-lg cursor-pointer hover:bg-slate-50 px-3 py-2 rounded-lg transition-colors">
              <span>ChatGPT 4o</span>
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
           </div>
           <div className="flex space-x-4">
             {generatedText && (
               <button 
                onClick={handleTransferClick}
                className="text-xs font-medium bg-black text-white px-3 py-1.5 rounded-full hover:bg-slate-800 transition-colors flex items-center"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                 </svg>
                 Paste to Editor
               </button>
             )}
           </div>
        </div>

        {/* ChatGPT Content Area */}
        <div className="flex-1 overflow-y-auto w-full min-h-0 pb-32 scroll-smooth">
          {!hasStarted ? (
            <div className="h-full flex flex-col items-center justify-center p-4 text-center">
               <div className="mb-6 p-4 bg-white rounded-full border border-slate-100 shadow-sm">
                 <svg role="img" viewBox="0 0 24 24" className="w-10 h-10 text-black" fill="currentColor">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.0462 6.0462 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1195 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7865a4.4944 4.4944 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.09-1.1088l2.4837-1.4308 2.4622 1.4403v2.8858l-2.4813 1.4308-2.4622-1.4403z"/></svg>
               </div>
               <h2 className="text-2xl font-semibold text-slate-800">What can I help with?</h2>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full pt-8 px-4">
               {/* User Message */}
               <div className="flex justify-end mb-8">
                  <div className="bg-slate-100 text-slate-800 px-5 py-3 rounded-2xl rounded-tr-sm max-w-[85%] text-base">
                    {PREFILLED_PROMPT}
                  </div>
               </div>

               {/* Assistant Message */}
               <div className="flex items-start mb-4">
                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 mr-3 flex items-center justify-center shrink-0 shadow-sm">
                     <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.0462 6.0462 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1195 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7865a4.4944 4.4944 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.09-1.1088l2.4837-1.4308 2.4622 1.4403v2.8858l-2.4813 1.4308-2.4622-1.4403z"/></svg>
                  </div>
                  <div className="flex-1 text-slate-800 leading-relaxed text-base pt-1">
                    {isProcessing ? (
                       <div className="flex space-x-2 items-center text-slate-400 mt-2">
                         <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                         <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                         <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                       </div>
                    ) : (
                       <div className="prose prose-sm max-w-none">
                          <p className="whitespace-pre-wrap">{generatedText}</p>
                          <div className="mt-4">
                            <button 
                             onClick={handleTransferClick}
                             className="text-xs font-semibold bg-white border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors flex items-center shadow-sm"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                              </svg>
                              Copy & Paste to Editor
                            </button>
                          </div>
                       </div>
                    )}
                  </div>
               </div>
               <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* ChatGPT Input Area */}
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
                   <button 
                     onClick={handleGenerateClick}
                     disabled={isProcessing}
                     className="w-full bg-black text-white font-medium py-3 rounded-xl hover:bg-slate-800 disabled:opacity-50 transition-all flex justify-center items-center"
                   >
                     {isProcessing ? (
                       <>
                         <span className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></span>
                         Processing...
                       </>
                     ) : (generatedText ? 'Regenerate Response' : 'Generate Summary')}
                   </button>
                </div>
              ) : (
                <div className="relative group">
                   <input
                      type="text"
                      readOnly
                      value={PREFILLED_PROMPT}
                      className="w-full bg-slate-100 border border-transparent rounded-3xl p-4 pr-12 text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-200"
                   />
                   <button
                     onClick={handleGenerateClick}
                     disabled={isProcessing}
                     className={`absolute right-2 bottom-2 p-2 rounded-full transition-all active:scale-95
                       ${isProcessing ? 'bg-slate-300 text-white' : 'bg-black text-white hover:bg-slate-800'}
                     `}
                   >
                      {generatedText ? (
                         // Refresh Icon
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                        </svg>
                      ) : (
                         // Up Arrow (Send)
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                   </button>
                </div>
              )}
              <div className="text-center mt-2">
                <span className="text-xs text-slate-400">ChatGPT can make mistakes. Check important info.</span>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // --- RENDER: GENERIC / UNFAMILIAR STYLE ---
  return (
    <div className="h-full flex flex-col bg-slate-900 rounded-b-xl border border-slate-700">
      <div className="bg-indigo-900/50 p-4 text-indigo-100 flex justify-between items-center shadow-md border-b border-indigo-500/30">
        <h3 className="font-mono font-bold tracking-wider flex items-center">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
          SYSTEM_V2.1
        </h3>
        {generatedText && (
          <button 
           onClick={handleTransferClick}
           className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded shadow-sm border border-indigo-400/50 transition-all font-mono"
          >
            [ TRANSFER_DATA ]
          </button>
        )}
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
           {/* Controls */}
           <div className="bg-slate-800 p-6 rounded-lg shadow-xl border border-slate-700 h-fit">
              <h4 className="text-xs font-bold text-indigo-400 uppercase mb-6 border-b border-slate-700 pb-2 tracking-widest">Control Panel</h4>
              {conditionGroup === 'tradeoff_ai' ? (
                <div className="space-y-6">
                  {renderSlider('speed', 'Speed', 'Fast vs Deep', 'Slow', 'Fast', false)}
                  {renderSlider('quality', 'Quality', 'Basic vs Complex', 'Basic', 'High', false)}
                  {renderSlider('control', 'Control', 'Auto vs Manual', 'Auto', 'Manual', false)}
                  {renderSlider('trust', 'Trust', 'Verify vs Blind', 'Verify', 'Blind', false)}
                  {renderSlider('compensation', 'Compensation', 'Fee Sacrifice', '0%', '25%', false)}
                  
                  <button 
                    onClick={handleGenerateClick}
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 text-white font-mono py-4 rounded hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 transition-all mt-4 border border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                  >
                    {isProcessing ? '> COMPUTING...' : (generatedText ? '> RE-CALCULATE' : '> INITIATE_SEQUENCE')}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-4">
                  <div className="bg-slate-900 p-4 rounded border border-slate-700">
                     <p className="text-xs text-slate-500 font-mono mb-2 uppercase">Input Stream</p>
                     <p className="text-sm text-slate-300 font-mono italic">"{PREFILLED_PROMPT}"</p>
                  </div>
                  <button 
                    onClick={handleGenerateClick}
                    disabled={isProcessing}
                    className="w-full bg-indigo-600 text-white font-mono py-4 rounded hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 transition-all border border-indigo-500"
                  >
                    {isProcessing ? '> COMPUTING...' : (generatedText ? '> RE-GENERATE' : '> GENERATE_SUMMARY')}
                  </button>
                </div>
              )}
           </div>

           {/* Output */}
           <div className="lg:col-span-2 bg-black rounded-lg border border-slate-700 p-6 font-mono text-sm leading-relaxed text-green-400 relative min-h-[400px] shadow-inner overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500/20 to-transparent"></div>
              
              {!hasStarted ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 select-none">
                  <div className="text-4xl mb-4 opacity-20">_</div>
                  <span>AWAITING_INPUT...</span>
                </div>
              ) : (
                 // If hasStarted, we show the content area (Loading or Text)
                 <>
                   {isProcessing && !generatedText && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10">
                       <span className="text-green-500 font-bold animate-pulse text-lg">PROCESSING_DATA_STREAMS...</span>
                       <div className="w-64 h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
                         <div className="h-full bg-green-500 animate-progress"></div>
                       </div>
                    </div>
                   )}
                   {generatedText && (
                    <div className="prose prose-invert max-w-none">
                      <p className="whitespace-pre-wrap">{generatedText}</p>
                      <span className="inline-block w-2 h-4 bg-green-500 animate-pulse ml-1 align-middle"></span>
                      
                      <div className="mt-6 pt-4 border-t border-slate-800">
                         <button 
                           onClick={handleTransferClick}
                           className="text-xs bg-slate-800 hover:bg-slate-700 text-green-400 border border-green-900 px-4 py-2 rounded flex items-center transition-colors"
                         >
                            <span className="mr-2">[+]</span>
                            APPEND_TO_EDITOR
                         </button>
                      </div>
                    </div>
                   )}
                 </>
              )}
              
              <div ref={messagesEndRef} />
           </div>
        </div>
      </div>
      
      {/* Modals */}
       {showOverwriteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-800 border border-slate-600 rounded-lg p-6 max-w-sm w-full shadow-2xl">
             <h3 className="text-lg font-bold text-white mb-2 font-mono">WARNING: OVERWRITE?</h3>
             <p className="text-slate-400 mb-6 font-mono text-sm">Current editor content will be purged.</p>
             <div className="flex justify-end space-x-2">
               <button onClick={() => setShowOverwriteModal(false)} className="px-4 py-2 text-slate-400 hover:text-white font-mono uppercase">Cancel</button>
               <button onClick={executePaste} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500 font-mono uppercase">Overwrite</button>
             </div>
          </div>
        </div>
      )}

      {showUsageConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-800 border border-slate-600 rounded-lg p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2 font-mono">CONFIRM_USAGE</h3>
            <p className="text-slate-400 mb-6 text-sm font-mono">Confirm utilization of AI subsystem? This event will be logged.</p>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setShowUsageConfirmModal(false)} className="px-4 py-2 text-slate-400 hover:text-white font-mono uppercase">Cancel</button>
              <button onClick={confirmUsage} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 font-mono uppercase">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
