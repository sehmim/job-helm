'use client';

import { useState } from 'react';


export default function GeneratedJobSections({ sections, onCopyToClipboard }) {
    const [expandedId, setExpandedId] = useState(null);

    if (!sections || sections.length === 0) {
        return null;
    }

    const handleCopy = (section, index) => {
        const formatted = formatJobSection(section.jobSection);
        navigator.clipboard.writeText(formatted);
        if (onCopyToClipboard) {
            onCopyToClipboard(index);
        }
        alert('Job section copied to clipboard!');
    };

    const formatJobSection = (jobSection) => {
        return `${jobSection.company} | ${jobSection.role}
${jobSection.duration}${jobSection.location ? ' | ' + jobSection.location : ''}

${jobSection.bullets.map(bullet => '• ' + bullet).join('\n')}`;
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mt-8">
            <h4 className="text-xl font-bold text-slate-800 mb-2">Generated Job Sections</h4>
            <p className="text-slate-600 mb-6">
                AI-generated job descriptions tailored to your target role
            </p>

            <div className="space-y-6">
                {sections.map((item, index) => (
                    <div key={index} className="border border-slate-200 rounded-xl overflow-hidden">
                        <div className="bg-slate-50 p-4 flex justify-between items-start">
                            <div>
                                <h5 className="font-bold text-slate-800 text-lg">
                                    {item.jobSection.role}
                                </h5>
                                <p className="text-slate-600 font-medium">
                                    {item.jobSection.company}
                                </p>
                            </div>
                            <button
                                onClick={() => handleCopy(item, index)}
                                className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1 bg-white border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                                title="Copy to clipboard"
                            >
                                📋 Copy
                            </button>
                        </div>

                        <div className="p-6 bg-white">
                            <div className="space-y-2 mb-6">
                                {item.jobSection.bullets.map((bullet, bIdx) => (
                                    <div key={bIdx} className="text-slate-700 leading-relaxed pl-4 relative">
                                        <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                                        {bullet}
                                    </div>
                                ))}
                            </div>

                            {item.explanation && (
                                <div className="border-t border-slate-100 pt-4">
                                    <button
                                        onClick={() => setExpandedId(expandedId === index ? null : index)}
                                        className="text-slate-500 hover:text-blue-600 text-sm font-medium flex items-center gap-2 transition-colors"
                                    >
                                        {expandedId === index ? '▼' : '▶'} View Explanation & Tips
                                    </button>

                                    {expandedId === index && (
                                        <div className="mt-4 bg-blue-50/50 rounded-xl p-4 space-y-4 text-sm animate-fadeIn">
                                            <div>
                                                <strong className="block text-blue-900 mb-1">Why this works:</strong>
                                                <p className="text-slate-700">{item.explanation}</p>
                                            </div>

                                            {item.tips && item.tips.length > 0 && (
                                                <div>
                                                    <strong className="block text-blue-900 mb-1">Tips for improvement:</strong>
                                                    <ul className="space-y-1">
                                                        {item.tips.map((tip, tIdx) => (
                                                            <li key={tIdx} className="text-slate-700 flex items-start gap-2">
                                                                <span className="text-blue-400 mt-1">•</span>
                                                                {tip}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
