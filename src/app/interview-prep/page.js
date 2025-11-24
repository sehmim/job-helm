'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function InterviewPrep() {
    const [activeTab, setActiveTab] = useState('guide');

    const tabs = [
        { id: 'guide', label: 'Prep Guide', icon: '📚' },
        { id: 'company', label: 'Company Research', icon: '🏢' },
        { id: 'questions', label: 'Interview Questions', icon: '❓' },
        { id: 'mock', label: 'Mock Interview', icon: '🎤' },
    ];

    return (
        <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-2 text-sm font-medium">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                            Back to Home
                        </Link>
                        <div className="h-6 w-px bg-slate-200"></div>
                        <h1 className="text-xl font-bold text-slate-900">Interview Prep</h1>
                    </div>
                </div>

                {/* Tabs */}
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex space-x-8 overflow-x-auto no-scrollbar">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-all ${activeTab === tab.id
                                        ? 'border-blue-600 text-blue-600'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                    }`}
                            >
                                <span className="mr-2 text-lg">{tab.icon}</span>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 min-h-[60vh]">
                    {activeTab === 'guide' && <PrepGuide />}
                    {activeTab === 'company' && <CompanyResearch />}
                    {activeTab === 'questions' && <InterviewQuestions />}
                    {activeTab === 'mock' && <MockInterview />}
                </div>

                {/* Request Human Prep */}
                <div className="mt-12">
                    <RequestHumanPrep />
                </div>
            </div>
        </main>
    );
}

// Prep Guide Component
function PrepGuide() {
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Interview Game Plan</h2>
                <p className="text-slate-600">Everything you need to know to ace the interview, tailored to the job description.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 hover:bg-blue-50 transition-colors">
                    <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                        <span>🎯</span> General Tips
                    </h3>
                    <ul className="space-y-3 text-slate-700">
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            Research the company thoroughly before the interview
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            Prepare specific examples using the STAR method
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            Practice common interview questions out loud
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            Prepare thoughtful questions to ask the interviewer
                        </li>
                    </ul>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 hover:bg-emerald-50 transition-colors">
                    <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                        <span>📖</span> Topics to Master
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-1">Technical Skills</h4>
                            <p className="text-sm text-slate-600">Review key technologies mentioned in the job posting</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-1">Behavioral Competencies</h4>
                            <p className="text-sm text-slate-600">Prepare examples demonstrating leadership & teamwork</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 mb-1">Company Culture</h4>
                            <p className="text-sm text-slate-600">Research company values and work environment</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Company Research Component
function CompanyResearch() {
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Company Intelligence</h2>
                <p className="text-slate-600">Deep dive into what the company does and what people are saying.</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">🏢 Company Overview</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                    Learn about the company's mission, products, and culture. We automatically extract this from the job description and web research to give you a head start.
                </p>
                <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm text-slate-500 italic flex items-center gap-2">
                    <span className="text-xl">ℹ️</span>
                    Company information will appear here based on the job link provided.
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                    <h4 className="font-bold text-orange-900 mb-2 flex items-center gap-2">
                        <span>💬</span> Reddit
                    </h4>
                    <p className="text-sm text-slate-600">Community insights and candid employee experiences.</p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                    <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                        <span>⭐</span> Glassdoor
                    </h4>
                    <p className="text-sm text-slate-600">Employee ratings, salary data, and interview reviews.</p>
                </div>
                <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                    <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                        <span>👔</span> LinkedIn
                    </h4>
                    <p className="text-sm text-slate-600">Professional network updates and company news.</p>
                </div>
            </div>
        </div>
    );
}

// Interview Questions Component
function InterviewQuestions() {
    const sampleQuestions = [
        { category: 'Technical', question: 'Describe your experience with [specific technology]' },
        { category: 'Behavioral', question: 'Tell me about a time you overcame a significant challenge' },
        { category: 'Culture Fit', question: 'Why do you want to work for our company?' },
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Question Bank</h2>
                <p className="text-slate-600">Practice with real questions asked in previous interviews.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Common Questions</h3>
                    {sampleQuestions.map((q, idx) => (
                        <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                            <span className="inline-block bg-white border border-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded mb-3">
                                {q.category}
                            </span>
                            <p className="text-slate-800 font-medium">{q.question}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold mb-4 text-white">💻 Coding Challenges</h3>
                        <p className="text-slate-300 mb-6">
                            For technical roles, we aggregate relevant LeetCode problems tailored to this company.
                        </p>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                            <p className="text-sm text-slate-300 italic">LeetCode questions will appear here.</p>
                        </div>
                    </div>
                    {/* Decorative background */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
                </div>
            </div>
        </div>
    );
}

// Mock Interview Component
function MockInterview() {
    const [isStarted, setIsStarted] = useState(false);

    return (
        <div className="animate-fadeIn h-full flex flex-col">
            {!isStarted ? (
                <div className="text-center py-12 max-w-2xl mx-auto">
                    <div className="text-6xl mb-6">🎤</div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to Practice?</h2>
                    <p className="text-slate-600 mb-8 text-lg">
                        Simulate a real interview experience. Our AI will ask you questions based on the job description and provide instant feedback on your answers.
                    </p>
                    <button
                        onClick={() => setIsStarted(true)}
                        className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:-translate-y-1"
                    >
                        Start Mock Interview
                    </button>
                </div>
            ) : (
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Question 1 of 5</span>
                        <button
                            onClick={() => setIsStarted(false)}
                            className="text-slate-400 hover:text-red-500 text-sm font-medium transition-colors"
                        >
                            End Session
                        </button>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-3xl mb-6 border border-slate-100">
                        <p className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed">
                            "Tell me about a challenging project you worked on and how you handled it."
                        </p>
                    </div>

                    <textarea
                        className="w-full flex-1 p-6 bg-white border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all resize-none text-lg text-slate-700 placeholder:text-slate-300 mb-6"
                        placeholder="Type your answer here..."
                    />

                    <div className="flex justify-between items-center">
                        <button className="text-slate-400 hover:text-slate-600 font-medium px-4 py-2">
                            Skip Question
                        </button>
                        <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                            Submit Answer
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// Request Human Prep Component
function RequestHumanPrep() {
    return (
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Need a Human Touch?</h2>
                    <p className="text-purple-100 mb-8 text-lg leading-relaxed">
                        Sometimes you just need to talk to a real person. Request a 1-on-1 session with an industry expert to polish your interview skills.
                    </p>
                    <div className="flex items-center gap-4 text-purple-200 text-sm">
                        <span className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            Expert Feedback
                        </span>
                        <span className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            Mock Interviews
                        </span>
                    </div>
                </div>

                <form className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors"
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors"
                        />
                    </div>
                    <textarea
                        placeholder="What do you want to focus on?"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-colors h-24 resize-none"
                    />
                    <button
                        type="submit"
                        className="w-full bg-white text-purple-700 font-bold py-3 rounded-xl hover:bg-purple-50 transition-colors"
                    >
                        Request Session
                    </button>
                </form>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-30"></div>
        </div>
    );
}
