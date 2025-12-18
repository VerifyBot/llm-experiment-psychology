import React, { useState } from 'react';
import { UserState } from '../types';

interface SliderAdjustmentViewProps {
    onComplete: (data: { changed: boolean; final_sliders?: Record<string, number> }) => void;
    initialSliders?: Record<string, number>;
}

const parameterTooltips = {
    speed_quality: {
        title: "Speed vs. Quality",
        description: "Willingness to wait longer in exchange for higher-quality output.",
        left: "Faster, lower quality",
        right: "Slower, higher quality"
    },
    willingness_to_pay: {
        title: "Willingness To Pay",
        description: "Willingness to forgo a portion of the $20 lottery bonus in exchange for higher AI output quality.",
        left: "Keep full bonus potential",
        right: "Sacrifice bonus for quality"
    },
    creativity_accuracy: {
        title: "Creativity vs. Accuracy",
        description: "Preference for expressive, creative, and well-presented output versus precise, focused, and factually accurate content.",
        left: "Creative & Expressive",
        right: "Precise & Accurate"
    },
    guided_autonomous: {
        title: "Guided vs. Autonomous",
        description: "Preference for leading the system step-by-step versus allowing the system to operate with high autonomy.",
        left: "Guided (User leads)",
        right: "Autonomous (AI leads)"
    },
    trust: {
        title: "Trust",
        description: "Degree of willingness to rely on AI-generated output without further checking, editing, or verification.",
        left: "Verify everything",
        right: "Trust completely"
    }
};

export const SliderAdjustmentView: React.FC<SliderAdjustmentViewProps> = ({ onComplete, initialSliders }) => {
    const [step, setStep] = useState<'choice' | 'adjustment'>('choice');
    const [sliders, setSliders] = useState(initialSliders || {
        speed_quality: 1,
        willingness_to_pay: 1,
        creativity_accuracy: 1,
        guided_autonomous: 1,
        trust: 1,
    });

    const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

    const handleChoice = (changed: boolean) => {
        if (changed) {
            setStep('adjustment');
        } else {
            onComplete({ changed: false });
        }
    };

    const handleSliderChange = (key: keyof typeof sliders, value: number) => {
        setSliders(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = () => {
        onComplete({ changed: true, final_sliders: sliders });
    };

    const renderSlider = (
        key: keyof typeof sliders,
        label: string,
        desc: string,
        leftLabel: string,
        rightLabel: string
    ) => (
        <div key={key} className="flex flex-col relative w-full">
            <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2">
                    <label className="font-bold text-base text-slate-700">{label}</label>
                    <button
                        className="text-slate-400 hover:text-blue-500 transition-colors"
                        onClick={() => setActiveTooltip(activeTooltip === key ? null : key)}
                        onMouseEnter={() => setActiveTooltip(key)}
                        onMouseLeave={() => setActiveTooltip(null)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Tooltip */}
            {activeTooltip === key && (
                <div className="absolute left-0 bottom-full mb-2 w-72 p-4 bg-slate-800 text-white text-sm rounded-lg shadow-xl z-30 pointer-events-none">
                    <p className="font-bold mb-2">{parameterTooltips[key].description}</p>
                    <div className="grid grid-cols-2 gap-4 mt-2 opacity-90 border-t border-slate-600 pt-2">
                        <div><span className="font-semibold text-slate-300 block text-xs uppercase mb-1">Left ({leftLabel}):</span> {parameterTooltips[key].left}</div>
                        <div><span className="font-semibold text-slate-300 block text-xs uppercase mb-1">Right ({rightLabel}):</span> {parameterTooltips[key].right}</div>
                    </div>
                    <div className="absolute bottom-0 left-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-slate-800"></div>
                </div>
            )}

            <p className="text-sm mb-4 leading-relaxed text-slate-600">{desc}</p>

            <div className="flex items-center space-x-4 mt-auto">
                <span className="text-xs w-20 text-right font-bold uppercase tracking-wider text-slate-500">{leftLabel}</span>
                <input
                    type="range"
                    min="1" max="7"
                    value={sliders[key]}
                    onChange={(e) => handleSliderChange(key, parseInt(e.target.value))}
                    className="flex-1 h-3 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-blue-600"
                />
                <span className="text-xs w-20 font-bold uppercase tracking-wider text-slate-500">{rightLabel}</span>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
            <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8 animate-in fade-in zoom-in duration-300">

                {step === 'choice' && (
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Reflecting on your experience</h2>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            Knowing what you know now about how the AI assistant performed, would you have configured the settings differently if you could do the task again?
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => handleChoice(false)}
                                className="px-8 py-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95"
                            >
                                No, I would keep my original settings
                            </button>
                            <button
                                onClick={() => handleChoice(true)}
                                className="px-8 py-4 rounded-xl bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
                            >
                                Yes, I would change them
                            </button>
                        </div>
                    </div>
                )}

                {step === 'adjustment' && (
                    <div>
                        <div className="mb-4 border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-bold text-slate-800 mb-1">Adjust Configuration</h2>
                            <p className="text-slate-600 text-sm">Please adjust the sliders to show how you would configure the AI now.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            {renderSlider('speed_quality', 'Speed vs. Quality', 'Willingness to wait longer for higher quality', 'Speed', 'Quality')}
                            {renderSlider('willingness_to_pay', 'Willingness To Pay', 'Forego bonus for higher quality', '$0', '$2.00')}
                            {renderSlider('creativity_accuracy', 'Creativity vs. Accuracy', 'Expressive vs Precise', 'Creative', 'Accurate')}
                            {renderSlider('guided_autonomous', 'Guided vs. Autonomous', 'Level of user intervention', 'Guided', 'Autonomous')}
                            {renderSlider('trust', 'Trust', 'Reliance without verification', 'Verify', 'Trust')}
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                            <button
                                onClick={() => setStep('choice')}
                                className="text-slate-500 hover:text-slate-800 font-medium px-4 py-2 text-sm"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="bg-blue-600 hover:bg-blue-700 text-white text-base font-bold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105 active:scale-95"
                            >
                                Submit Changes
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
