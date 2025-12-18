import React, { useState } from 'react';
import { SurveyQuestion } from '../types';

interface SurveyViewProps {
  questions: SurveyQuestion[];
  title: string;
  onComplete: (data: Record<string, any>) => void;
}

export const SurveyView: React.FC<SurveyViewProps> = ({ questions, title, onComplete }) => {
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleChange = (id: string, value: any) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleSubmit = () => {
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    questions.forEach(q => {
      if (!answers[q.id] || answers[q.id] === '') {
        newErrors[q.id] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    onComplete(answers);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="bg-white shadow-lg rounded-xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">{title}</h2>
        
        <div className="space-y-8">
          {questions.map((q) => (
            <div key={q.id} className="flex flex-col space-y-2">
              <label className="text-slate-700 font-medium">
                {q.text} <span className="text-red-500">*</span>
              </label>
              
              {q.type === 'text' && (
                <input
                  type="text"
                  className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors[q.id] ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                  onChange={(e) => handleChange(q.id, e.target.value)}
                  value={answers[q.id] || ''}
                />
              )}

              {q.type === 'choice' && (
                <div className="space-y-2">
                  {q.options?.map(opt => (
                    <label key={opt} className="flex items-center space-x-3 cursor-pointer p-2 rounded hover:bg-slate-50">
                      <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        checked={answers[q.id] === opt}
                        onChange={() => handleChange(q.id, opt)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-slate-700">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {q.type === 'scale' && (
                <div className="pt-2">
                  <div className="flex justify-between mb-2 text-xs text-slate-500 uppercase tracking-wide">
                    <span>Strongly Disagree (1)</span>
                    <span>Strongly Agree (7)</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleChange(q.id, num)}
                        className={`w-full py-3 rounded-lg border text-sm font-semibold transition-colors
                          ${answers[q.id] === num 
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }
                          ${errors[q.id] ? 'border-red-300' : ''}
                        `}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {errors[q.id] && (
                <p className="text-sm text-red-500">This field is required.</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-sm transition-transform active:scale-95"
          >
            Submit Responses
          </button>
        </div>
      </div>
    </div>
  );
};
