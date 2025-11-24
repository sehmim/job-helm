'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/Container';

export default function InterviewPrep() {
    const [activeTab, setActiveTab] = useState('guide');

    const tabs = [
        { id: 'guide', label: 'Prep Guide' },
        { id: 'company', label: 'Company Research' },
        { id: 'questions', label: 'Questions' },
        { id: 'mock', label: 'Mock Interview' },
    ];

    return (
        <main className="min-h-screen bg-white text-black py-12">
            <Container variant="wide">
                {/* Header */}
                <div className="mb-12">
                    <Link href="/" className="text-sm text-neutral-500 hover:text-black transition mb-6 inline-block">
                        ← Back to Home
                    </Link>
                    <h1 className="text-3xl font-semibold tracking-tight">Interview Prep</h1>
                    <p className="text-neutral-600 mt-2">Master your interview with AI-driven insights.</p>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-neutral-200 mb-8 overflow-x-auto no-scrollbar">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? 'border-black text-black'
                                : 'border-transparent text-neutral-500 hover:text-black'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="min-h-[50vh]">
                    {activeTab === 'guide' && <PrepGuide />}
                    {activeTab === 'company' && <CompanyResearch />}
                    {activeTab === 'questions' && <InterviewQuestions />}
                    {activeTab === 'mock' && <MockInterview />}
                </div>
            </Container>
        </main>
    );
}

// Prep Guide Component
function PrepGuide() {
    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-neutral-200 rounded-xl p-6">
                    <h3 className="font-semibold text-lg mb-4">General Tips</h3>
                    <ul className="space-y-3 text-sm text-neutral-600">
                        <li className="flex items-start gap-2">
                            <span>•</span> Research the company thoroughly
                        </li>
                        <li className="flex items-start gap-2">
                            <span>•</span> Prepare specific examples (STAR method)
                        </li>
                        <li className="flex items-start gap-2">
                            <span>•</span> Practice answers out loud
                        </li>
                        <li className="flex items-start gap-2">
                            <span>•</span> Prepare questions for the interviewer
                        </li>
                    </ul>
                </div>

                <div className="border border-neutral-200 rounded-xl p-6">
                    <h3 className="font-semibold text-lg mb-4">Key Topics</h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-medium text-sm text-black">Technical Skills</h4>
                            <p className="text-xs text-neutral-500 mt-1">Review technologies in the job post</p>
                        </div>
                        <div>
                            <h4 className="font-medium text-sm text-black">Behavioral</h4>
                            <p className="text-xs text-neutral-500 mt-1">Prepare leadership & teamwork examples</p>
                        </div>
                        <div>
                            <h4 className="font-medium text-sm text-black">Culture</h4>
                            <p className="text-xs text-neutral-500 mt-1">Understand company values</p>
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
            <div className="border border-neutral-200 rounded-xl p-6">
                <h3 className="font-semibold text-lg mb-2">Company Overview</h3>
                <p className="text-sm text-neutral-600 mb-4">
                    Insights extracted from the job description and web research.
                </p>
                <div className="bg-neutral-50 p-4 rounded-lg text-sm text-neutral-500 italic">
                    Company information will appear here based on the job link provided.
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {['Reddit', 'Glassdoor', 'LinkedIn'].map((source) => (
                    <div key={source} className="border border-neutral-200 rounded-xl p-6 hover:border-neutral-300 transition">
                        <h4 className="font-medium text-black mb-2">{source}</h4>
                        <p className="text-xs text-neutral-500">View community insights and data.</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Interview Questions Component
function InterviewQuestions() {
    const sampleQuestions = [
        { category: 'Technical', question: 'Describe your experience with [specific technology]' },
        { category: 'Behavioral', question: 'Tell me about a time you overcame a challenge' },
        { category: 'Culture', question: 'Why do you want to work here?' },
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Common Questions</h3>
                    {sampleQuestions.map((q, idx) => (
                        <div key={idx} className="border border-neutral-200 p-4 rounded-xl">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400 block mb-2">
                                {q.category}
                            </span>
                            <p className="text-sm font-medium text-black">{q.question}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-black text-white rounded-xl p-6">
                    <h3 className="font-semibold text-lg mb-2">Coding Challenges</h3>
                    <p className="text-neutral-400 text-sm mb-6">
                        Relevant LeetCode problems for technical roles.
                    </p>
                    <div className="bg-white/10 p-4 rounded-lg border border-white/10">
                        <p className="text-sm text-neutral-300 italic">LeetCode questions will appear here.</p>
                    </div>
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
                <div className="text-center py-12 border border-dashed border-neutral-200 rounded-xl">
                    <h2 className="text-2xl font-semibold mb-2">Practice Mode</h2>
                    <p className="text-neutral-600 mb-6 text-sm max-w-md mx-auto">
                        Simulate a real interview. AI will ask questions and provide feedback.
                    </p>
                    <button
                        onClick={() => setIsStarted(true)}
                        className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition"
                    >
                        Start Session
                    </button>
                </div>
            ) : (
                <div className="flex flex-col h-full space-y-6">
                    <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Question 1 of 5</span>
                        <button
                            onClick={() => setIsStarted(false)}
                            className="text-xs text-neutral-500 hover:text-red-600 transition"
                        >
                            End Session
                        </button>
                    </div>

                    <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200">
                        <p className="text-lg font-medium text-black">
                            "Tell me about a challenging project you worked on and how you handled it."
                        </p>
                    </div>

                    <textarea
                        className="w-full p-4 border border-neutral-200 rounded-xl focus:ring-1 focus:ring-black focus:border-black transition-all resize-none text-sm min-h-[150px]"
                        placeholder="Type your answer here..."
                    />

                    <div className="flex justify-end gap-3">
                        <button className="text-neutral-500 hover:text-black text-sm font-medium px-4 py-2">
                            Skip
                        </button>
                        <button className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-neutral-800 transition">
                            Submit Answer
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
