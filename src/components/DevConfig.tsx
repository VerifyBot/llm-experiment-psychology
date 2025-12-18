import React, { useState } from 'react';
import { ConditionGroup, AIFamiliarity } from '../types';

interface DevConfigProps {
  onStart: (condition: ConditionGroup, familiarity: AIFamiliarity, testMode: boolean) => void;
}

export const DevConfig: React.FC<DevConfigProps> = ({ onStart }) => {
  const [condition, setCondition] = useState<ConditionGroup>('tradeoff_ai');
  const [familiarity, setFamiliarity] = useState<AIFamiliarity>('familiar');
  const [testMode, setTestMode] = useState(true); // Default to true for easier testing

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">🧪 Experiment Config</h1>
        <p className="text-slate-500 mb-8 text-sm">Select conditions for this mock session.</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">AI Condition</label>
            <div className="space-y-2">
              {[
                { val: 'no_ai', label: 'No AI (Hidden)' },
                { val: 'automated_ai', label: 'Automated (One Click)' },
                { val: 'tradeoff_ai', label: 'Trade-off (Sliders)' },
              ].map((opt) => (
                <label key={opt.val} className="flex items-center p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                  <input
                    type="radio"
                    name="condition"
                    value={opt.val}
                    checked={condition === opt.val}
                    onChange={(e) => setCondition(e.target.value as ConditionGroup)}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span className="ml-3 text-slate-700 font-medium">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">AI Persona (Familiarity)</label>
            <div className="flex gap-4">
              <label className={`flex-1 p-3 border rounded-lg cursor-pointer text-center ${familiarity === 'familiar' ? 'border-blue-500 bg-blue-50' : 'hover:bg-slate-50'}`}>
                <input
                  type="radio"
                  name="familiarity"
                  value="familiar"
                  checked={familiarity === 'familiar'}
                  onChange={() => setFamiliarity('familiar')}
                  className="sr-only"
                />
                <span className="font-bold text-slate-800">ChatGPT Style</span>
              </label>

              <label className={`flex-1 p-3 border rounded-lg cursor-pointer text-center ${familiarity === 'unfamiliar' ? 'border-indigo-500 bg-indigo-50' : 'hover:bg-slate-50'}`}>
                <input
                  type="radio"
                  name="familiarity"
                  value="unfamiliar"
                  checked={familiarity === 'unfamiliar'}
                  onChange={() => setFamiliarity('unfamiliar')}
                  className="sr-only"
                />
                <span className="font-bold text-slate-800">Generic Bot</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <label className="flex items-center p-4 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100">
              <input
                type="checkbox"
                checked={testMode}
                onChange={(e) => setTestMode(e.target.checked)}
                className="h-5 w-5 text-amber-600 rounded"
              />
              <div className="ml-3">
                <span className="font-bold text-amber-900">🧪 Test Mode</span>
                <p className="text-xs text-amber-700 mt-1">Enable auto-fill for questionnaires</p>
              </div>
            </label>
          </div>

          <button
            onClick={() => onStart(condition, familiarity, testMode)}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-all active:scale-95 mt-4"
          >
            Launch Experiment
          </button>
        </div>
      </div>
    </div>
  );
};
