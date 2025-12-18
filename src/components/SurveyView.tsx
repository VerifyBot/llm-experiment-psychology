import React, { useState } from 'react';
import { SurveySection, SurveyOption } from '../types';

interface SurveyViewProps {
  sections: SurveySection[];
  title: string;
  onComplete: (data: Record<string, any>) => void;
}

export const SurveyView: React.FC<SurveyViewProps> = ({ sections, title, onComplete }) => {
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleChange = (sectionId: string, itemIdx: number, value: any, subSectionIdx?: number) => {
    // Create a unique key for the answer
    const key = subSectionIdx !== undefined
      ? `${sectionId}_sub${subSectionIdx}_item${itemIdx}`
      : `${sectionId}_item${itemIdx}`;

    setAnswers(prev => ({ ...prev, [key]: value }));

    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: false }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    sections.forEach(section => {
      // Check standard items
      section.items?.forEach((_, idx) => {
        const key = `${section.section_id}_item${idx}`;
        if (answers[key] === undefined) {
          newErrors[key] = true;
          hasError = true;
        }
      });

      // Check subsection items
      section.sub_sections?.forEach((sub, subIdx) => {
        sub.items.forEach((_, itemIdx) => {
           const key = `${section.section_id}_sub${subIdx}_item${itemIdx}`;
           if (answers[key] === undefined) {
             newErrors[key] = true;
             hasError = true;
           }
        });
      });
    });

    setErrors(newErrors);
    return !hasError;
  };

  const handleSubmit = () => {
    if (validate()) {
      window.scrollTo(0,0);
      onComplete(answers);
    } else {
      alert("Please answer all questions before proceeding.");
    }
  };

  const renderScale = (options: string[] | SurveyOption[], currentVal: any, onChange: (val: any) => void) => {
    const isObjectOptions = typeof options[0] !== 'string';

    return (
      <div className="flex flex-wrap gap-2 mt-2">
        {options.map((opt: any, idx) => {
          const val = isObjectOptions ? opt.value : idx; // Use index as value for string arrays if strictly string
          const label = isObjectOptions ? opt.label : opt;
          const displayVal = isObjectOptions ? opt.value : label; // What we basically save

          // Determine if selected
          const isSelected = currentVal === displayVal;

          return (
            <label
              key={idx}
              className={`flex-1 min-w-[80px] cursor-pointer text-center p-3 rounded-lg border text-sm transition-all
                ${isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }
              `}
            >
              <input
                type="radio"
                className="sr-only"
                value={displayVal}
                checked={isSelected}
                onChange={() => onChange(displayVal)}
              />
              <span className="font-medium">{label}</span>
            </label>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
        <div className="bg-slate-900 p-8">
            <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
            <p className="text-slate-400">Please complete all sections below.</p>
        </div>

        <div className="p-8 space-y-12">
          {sections.map((section) => (
            <div key={section.section_id} className="border-b border-slate-100 last:border-0 pb-12 last:pb-0">
              <h3 className="text-xl font-bold text-slate-800 mb-2">{section.topic}</h3>
              {section.instructions && (
                <p className="text-sm text-slate-500 italic mb-6">{section.instructions}</p>
              )}

              <div className="space-y-8">
                {/* Standard Items */}
                {section.items?.map((itemText, itemIdx) => {
                   const key = `${section.section_id}_item${itemIdx}`;
                   const error = errors[key];

                   return (
                     <div key={key} className={`p-4 rounded-xl ${error ? 'bg-red-50 border border-red-200' : 'bg-slate-50'}`}>
                        <p className="font-medium text-slate-700 mb-3">{itemText}</p>
                        {renderScale(
                          section.response_scale,
                          answers[key],
                          (val) => handleChange(section.section_id, itemIdx, val)
                        )}
                     </div>
                   );
                })}

                {/* Sub-sections */}
                {section.sub_sections?.map((sub, subIdx) => (
                  <div key={subIdx} className="mt-6 ml-4">
                     <h4 className="font-bold text-slate-600 mb-4 border-l-4 border-blue-500 pl-3">{sub.subtitle}</h4>
                     <div className="space-y-6">
                        {sub.items.map((itemText, itemIdx) => {
                            const key = `${section.section_id}_sub${subIdx}_item${itemIdx}`;
                            const error = errors[key];
                            return (
                                <div key={key} className={`p-4 rounded-xl ${error ? 'bg-red-50 border border-red-200' : 'bg-slate-50'}`}>
                                    <p className="font-medium text-slate-700 mb-3">{itemText}</p>
                                    {renderScale(
                                        section.response_scale,
                                        answers[key],
                                        (val) => handleChange(section.section_id, itemIdx, val, subIdx)
                                    )}
                                </div>
                            );
                        })}
                     </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 p-8 flex justify-end border-t border-slate-200">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-4 px-12 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            Submit Questionnaire
          </button>
        </div>
      </div>
    </div>
  );
};