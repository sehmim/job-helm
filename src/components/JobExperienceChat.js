'use client';

import { useState, useRef, useEffect } from 'react';

export default function JobExperienceChat({ onGenerateJobSection, isGenerating }) {
    const [step, setStep] = useState(0);
    const [jobTitle, setJobTitle] = useState('');
    const [company, setCompany] = useState('');
    const [responsibilities, setResponsibilities] = useState('');
    const [achievements, setAchievements] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [step, isOpen]);

    const questions = [
        {
            id: 'jobTitle',
            question: "What was your job title and company?",
            placeholder: "e.g., Software Engineer Intern at Tech Corp",
            value: jobTitle,
            setValue: setJobTitle,
            multiline: false
        },
        {
            id: 'responsibilities',
            question: "What did you do there? Describe your main responsibilities.",
            placeholder: "e.g., Developed web applications, collaborated with team members, participated in code reviews...",
            value: responsibilities,
            setValue: setResponsibilities,
            multiline: true
        },
        {
            id: 'achievements',
            question: "How did you do it? What were your key achievements and the impact you made?",
            placeholder: "e.g., Improved page load time by 40%, implemented new features that increased user engagement...",
            value: achievements,
            setValue: setAchievements,
            multiline: true
        }
    ];

    const currentQuestion = questions[step];

    const handleNext = () => {
        if (currentQuestion.value.trim()) {
            if (step < questions.length - 1) {
                setStep(step + 1);
            }
        }
    };

    const handleBack = () => {
        if (step > 0) {
            setStep(step - 1);
        }
    };

    const handleGenerate = () => {
        if (jobTitle.trim() && responsibilities.trim() && achievements.trim()) {
            onGenerateJobSection({
                jobTitle,
                company,
                responsibilities,
                achievements
            });
            // Reset form
            setJobTitle('');
            setCompany('');
            setResponsibilities('');
            setAchievements('');
            setStep(0);
            setIsOpen(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !currentQuestion.multiline) {
            e.preventDefault();
            handleNext();
        }
    };

    if (!isOpen) {
        return (
            <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <button
                    onClick={() => setIsOpen(true)}
                    className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 font-bold text-white transition-all duration-200 bg-slate-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 hover:bg-slate-800 hover:-translate-y-0.5 shadow-lg shadow-slate-900/20"
                >
                    <span className="text-xl">💼</span>
                    Add New Job Experience
                </button>
                <p className="mt-3 text-sm text-slate-500 font-medium">
                    Let AI help you craft a perfect job description
                </p>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="bg-white border-b border-slate-100 p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                            🤖
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900">Job Experience Assistant</h4>
                            <p className="text-xs text-slate-500 font-medium">I'll help you write a great description</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-lg transition-colors"
                        aria-label="Close"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="h-1 bg-slate-100 w-full">
                    <div
                        className="h-full bg-blue-600 transition-all duration-500 ease-out"
                        style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                    ></div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
                    {/* History */}
                    {questions.slice(0, step + 1).map((q, idx) => (
                        <div key={idx} className="space-y-4">
                            {/* Bot Message */}
                            <div className="flex gap-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex-shrink-0 flex items-center justify-center text-sm">
                                    🤖
                                </div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-slate-700 text-sm leading-relaxed max-w-[85%]">
                                    {q.question}
                                </div>
                            </div>

                            {/* User Message (if answered) */}
                            {idx < step && (
                                <div className="flex gap-3 justify-end">
                                    <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-sm text-white text-sm leading-relaxed max-w-[85%]">
                                        {q.value}
                                    </div>
                                    <div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center text-sm">
                                        👤
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100">
                    <div className="space-y-4">
                        {currentQuestion.multiline ? (
                            <textarea
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none text-slate-900 placeholder:text-slate-400 text-sm"
                                value={currentQuestion.value}
                                onChange={(e) => currentQuestion.setValue(e.target.value)}
                                placeholder={currentQuestion.placeholder}
                                rows={3}
                                autoFocus
                            />
                        ) : (
                            <input
                                type="text"
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400 text-sm"
                                value={currentQuestion.value}
                                onChange={(e) => currentQuestion.setValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder={currentQuestion.placeholder}
                                autoFocus
                            />
                        )}

                        <div className="flex justify-between items-center">
                            {step > 0 ? (
                                <button
                                    onClick={handleBack}
                                    className="text-slate-500 hover:text-slate-700 font-medium text-sm px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                                    disabled={isGenerating}
                                >
                                    Back
                                </button>
                            ) : <div></div>}

                            {step < questions.length - 1 ? (
                                <button
                                    onClick={handleNext}
                                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-900/20"
                                    disabled={!currentQuestion.value.trim() || isGenerating}
                                >
                                    Next Step →
                                </button>
                            ) : (
                                <button
                                    onClick={handleGenerate}
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20 flex items-center gap-2"
                                    disabled={!currentQuestion.value.trim() || isGenerating}
                                >
                                    {isGenerating ? (
                                        <>
                                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            ✨ Generate Job Section
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
