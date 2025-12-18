import React, { useState } from 'react';
import { SurveySection, SurveyOption } from '../types';

interface SurveyViewProps {
  sections: SurveySection[];
  title: string;
  onComplete: (data: Record<string, any>) => void;
  testMode?: boolean;
}

export const SurveyView: React.FC<SurveyViewProps> = ({ sections, title, onComplete, testMode = false }) => {
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const currentSection = sections[currentSectionIndex];
  const isLastSection = currentSectionIndex === sections.length - 1;
  const isFirstSection = currentSectionIndex === 0;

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

  const autoFillCurrentSection = () => {
    const newAnswers = { ...answers };

    // Auto-fill standard items
    currentSection.items?.forEach((_, itemIdx) => {
      const key = `${currentSection.section_id}_item${itemIdx}`;
      const options = currentSection.response_scale;
      const randomValue = typeof options[0] === 'string'
        ? options[Math.floor(Math.random() * options.length)]
        : (options[Math.floor(Math.random() * options.length)] as SurveyOption).value;
      newAnswers[key] = randomValue;
    });

    // Auto-fill subsection items
    currentSection.sub_sections?.forEach((sub, subIdx) => {
      sub.items.forEach((_, itemIdx) => {
        const key = `${currentSection.section_id}_sub${subIdx}_item${itemIdx}`;
        const options = currentSection.response_scale;
        const randomValue = typeof options[0] === 'string'
          ? options[Math.floor(Math.random() * options.length)]
          : (options[Math.floor(Math.random() * options.length)] as SurveyOption).value;
        newAnswers[key] = randomValue;
      });
    });

    setAnswers(newAnswers);
    setErrors({});
  };

  const handleSkipQuestionnaire = () => {
    const allAnswers = { ...answers };

    sections.forEach(section => {
      // Auto-fill standard items
      section.items?.forEach((_, itemIdx) => {
        const key = `${section.section_id}_item${itemIdx}`;
        // Skip if already answered
        if (allAnswers[key] !== undefined) return;

        const options = section.response_scale;
        const randomValue = typeof options[0] === 'string'
          ? options[Math.floor(Math.random() * options.length)]
          : (options[Math.floor(Math.random() * options.length)] as SurveyOption).value;
        allAnswers[key] = randomValue;
      });

      // Auto-fill subsection items
      section.sub_sections?.forEach((sub, subIdx) => {
        sub.items.forEach((_, itemIdx) => {
          const key = `${section.section_id}_sub${subIdx}_item${itemIdx}`;
          // Skip if already answered
          if (allAnswers[key] !== undefined) return;

          const options = section.response_scale;
          const randomValue = typeof options[0] === 'string'
            ? options[Math.floor(Math.random() * options.length)]
            : (options[Math.floor(Math.random() * options.length)] as SurveyOption).value;
          allAnswers[key] = randomValue;
        });
      });
    });

    setAnswers(allAnswers);
    onComplete(allAnswers);
  };

  const validateCurrentSection = () => {
    const newErrors: Record<string, boolean> = {};
    let hasError = false;

    // Check standard items
    currentSection.items?.forEach((_, idx) => {
      const key = `${currentSection.section_id}_item${idx}`;
      if (answers[key] === undefined) {
        newErrors[key] = true;
        hasError = true;
      }
    });

    // Check subsection items
    currentSection.sub_sections?.forEach((sub, subIdx) => {
      sub.items.forEach((_, itemIdx) => {
        const key = `${currentSection.section_id}_sub${subIdx}_item${itemIdx}`;
        if (answers[key] === undefined) {
          newErrors[key] = true;
          hasError = true;
        }
      });
    });

    setErrors(newErrors);
    return !hasError;
  };

  const validateAllSections = () => {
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

  const handleNext = () => {
    if (validateCurrentSection()) {
      window.scrollTo(0, 0);
      setCurrentSectionIndex(prev => prev + 1);
      setErrors({});
    } else {
      alert("Please answer all questions in this section before proceeding.");
    }
  };

  const handlePrevious = () => {
    window.scrollTo(0, 0);
    setCurrentSectionIndex(prev => prev - 1);
    setErrors({});
  };

  const handleSubmit = () => {
    if (validateCurrentSection()) {
      window.scrollTo(0, 0);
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
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xl font-bold text-white">{title}</h2>
            <span className="text-slate-400 text-sm font-mono">
              Section {currentSectionIndex + 1} of {sections.length}
            </span>
          </div>
          <p className="text-slate-400">Please complete all questions in this section.</p>
        </div>

        <div className="p-8 space-y-12">
          {/* Auto-fill button - only visible in test mode */}
          {testMode && (
            <div className="flex justify-end gap-2">
              <button
                onClick={autoFillCurrentSection}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <span>🎲</span>
                <span>Auto-Fill Section</span>
              </button>
              <button
                onClick={handleSkipQuestionnaire}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <span>⏩</span>
                <span>Skip Questionnaire</span>
              </button>
            </div>
          )}

          {/* Current Section Only */}
          <div key={currentSection.section_id} className="border-b border-slate-100 last:border-0 pb-12 last:pb-0">
            <h3 className="text-xl font-bold text-slate-800 mb-2">{currentSection.topic}</h3>
            {currentSection.instructions && (
              <p className="text-sm text-slate-500 italic mb-6">{currentSection.instructions}</p>
            )}

            <div className="space-y-8">
              {/* Standard Items */}
              {currentSection.items?.map((itemText, itemIdx) => {
                const key = `${currentSection.section_id}_item${itemIdx}`;
                const error = errors[key];

                return (
                  <div key={key} className={`p-4 rounded-xl ${error ? 'bg-red-50 border border-red-200' : 'bg-slate-50'}`}>
                    <p className="font-medium text-slate-700 mb-3">{itemText}</p>
                    {renderScale(
                      currentSection.response_scale,
                      answers[key],
                      (val) => handleChange(currentSection.section_id, itemIdx, val)
                    )}
                  </div>
                );
              })}

              {/* Sub-sections */}
              {currentSection.sub_sections?.map((sub, subIdx) => (
                <div key={subIdx} className="mt-6 ml-4">
                  <h4 className="font-bold text-slate-600 mb-4 border-l-4 border-blue-500 pl-3">{sub.subtitle}</h4>
                  <div className="space-y-6">
                    {sub.items.map((itemText, itemIdx) => {
                      const key = `${currentSection.section_id}_sub${subIdx}_item${itemIdx}`;
                      const error = errors[key];
                      return (
                        <div key={key} className={`p-4 rounded-xl ${error ? 'bg-red-50 border border-red-200' : 'bg-slate-50'}`}>
                          <p className="font-medium text-slate-700 mb-3">{itemText}</p>
                          {renderScale(
                            currentSection.response_scale,
                            answers[key],
                            (val) => handleChange(currentSection.section_id, itemIdx, val, subIdx)
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-8 flex justify-between border-t border-slate-200">
          {/* Previous Button */}
          {!isFirstSection && (
            <button
              onClick={handlePrevious}
              className="bg-slate-600 hover:bg-slate-700 text-white text-lg font-bold py-4 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              ← Previous
            </button>
          )}

          {/* Spacer for first section */}
          {isFirstSection && <div></div>}

          {/* Next or Submit Button */}
          {!isLastSection ? (
            <button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-4 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700 text-white text-lg font-bold py-4 px-12 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              Submit Questionnaire
            </button>
          )}
        </div>
      </div>
    </div>
  );
};