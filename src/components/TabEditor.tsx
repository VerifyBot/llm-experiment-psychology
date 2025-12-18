import React, { useState } from 'react';
import { UserState } from '../types';

interface TabEditorProps {
  content: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  onRevealAI?: () => void; // Optional callback to reveal AI tab
  userState?: UserState; // Optional for compatibility/testing
}

export const TabEditor: React.FC<TabEditorProps> = ({ content, onChange, onSubmit, onRevealAI, userState }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;
  const MIN_WORDS = 20; // Requirement: at least 20 words

  const handleInitialSubmit = () => {
    setShowConfirm(true);
  };

  const handleFinalSubmit = () => {
    setShowConfirm(false);
    onSubmit();
  };

  // Determine button text based on familiarity
  const getButtonText = () => {
    if (userState?.aiFamiliarity === 'familiar') {
      return "Generate AI Summary with ChatGPT";
    } else {
      return "Generate AI Summary with New AI Chatbot";
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-b-xl shadow-sm border border-slate-200 overflow-hidden relative">
      <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
        <h3 className="font-semibold text-slate-800 flex items-center">
          <span className="text-xl mr-2">📝</span> My Editor
        </h3>
        {/* Word count display removed as requested */}
      </div>

      <div className="flex-1 p-6 bg-slate-50/50">
        <textarea
          className="w-full h-full p-6 text-lg text-slate-800 bg-white border border-slate-300 rounded-xl shadow-inner focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none leading-relaxed"
          placeholder="Write your summary here..."
          value={content}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="bg-white border-t border-slate-200 p-4 flex justify-between items-center">
        {/* Generate AI Summary button - shown only when AI tab hasn't been revealed yet */}
        {onRevealAI ? (
          <button
            onClick={onRevealAI}
            className="px-6 py-3 rounded-lg font-bold shadow-sm transition-all bg-blue-600 text-white hover:bg-blue-700 active:scale-95 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {getButtonText()}
          </button>
        ) : (
          <div></div>
        )}
        <button
          onClick={handleInitialSubmit}
          disabled={wordCount < MIN_WORDS}
          className={`px-8 py-3 rounded-lg font-bold shadow-sm transition-colors
            ${wordCount < MIN_WORDS
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700 active:scale-95'
            }
          `}
        >
          {wordCount < MIN_WORDS ? `Write ${MIN_WORDS - wordCount} more words` : 'Submit Task'}
        </button>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-sm w-full animate-in fade-in zoom-in duration-200">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Submit?</h3>
              <p className="text-slate-600">
                Are you sure you are ready to submit your summary? This action cannot be undone.
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 px-4 border border-slate-300 rounded-lg text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Go Back
              </button>
              <button
                onClick={handleFinalSubmit}
                className="flex-1 py-3 px-4 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 shadow-lg hover:shadow-xl transition-all"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
