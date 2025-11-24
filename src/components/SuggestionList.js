import { useState } from 'react';
import JobExperienceChat from './JobExperienceChat';

export default function SuggestionList({
    suggestions,
    onUpdate,
    onConfirm,
    onSelect,
    selectedId,
    onGenerateJobSection,
    isGenerating,
    jobDescription,
    companyValues
}) {
    // Track which jobs are expanded
    const [expandedJobs, setExpandedJobs] = useState(
        suggestions.reduce((acc, job, index) => {
            acc[index] = true; // All jobs expanded by default
            return acc;
        }, {})
    );

    const toggleJob = (index) => {
        setExpandedJobs(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-slate-900">Suggested Edits</h3>
                <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">
                    {suggestions.reduce((acc, job) => acc + job.edits.length, 0)} improvements found
                </span>
            </div>

            <div className="space-y-6">
                {suggestions.map((job, jobIndex) => (
                    <div key={jobIndex} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
                        <div
                            className="bg-slate-50/50 p-5 flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
                            onClick={() => toggleJob(jobIndex)}
                        >
                            <div className="flex items-center gap-3">
                                <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100 text-lg">
                                    💼
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg">{job.jobTitle}</h4>
                                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                                        {job.edits.length} {job.edits.length === 1 ? 'suggestion' : 'suggestions'}
                                    </p>
                                </div>
                            </div>
                            <button className={`text-slate-400 transform transition-transform duration-200 ${expandedJobs[jobIndex] ? 'rotate-180' : ''}`}>
                                ▼
                            </button>
                        </div>

                        {expandedJobs[jobIndex] && (
                            <div className="divide-y divide-slate-100">
                                {job.edits.map((edit) => (
                                    <div
                                        key={edit.id}
                                        className={`p-6 transition-all ${edit.applied ? 'bg-green-50/30' :
                                            selectedId === edit.id ? 'bg-blue-50/50 ring-1 ring-blue-500/20' : 'hover:bg-slate-50'
                                            }`}
                                        onClick={() => onSelect(edit.id)}
                                    >
                                        <div className="flex flex-col gap-4">
                                            {/* Header / Status */}
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-2">
                                                    <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                                                        Improvement
                                                    </span>
                                                    {edit.applied && (
                                                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                                                            ✓ Applied
                                                        </span>
                                                    )}
                                                </div>

                                                {!edit.applied && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            onConfirm(edit.id);
                                                        }}
                                                        className="bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold py-1.5 px-4 rounded-lg transition-colors shadow-sm flex items-center gap-1"
                                                    >
                                                        Apply Change
                                                    </button>
                                                )}
                                            </div>

                                            {/* Content Comparison */}
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Original</p>
                                                    <div className="p-3 bg-red-50/50 rounded-xl border border-red-100 text-sm text-slate-600 line-through decoration-red-300/50 decoration-2 leading-relaxed">
                                                        {edit.original}
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">Suggested</p>
                                                    <div className="relative">
                                                        <textarea
                                                            className={`w-full p-3 rounded-xl border text-sm leading-relaxed transition-all resize-none overflow-hidden h-full min-h-[80px] ${edit.applied
                                                                ? 'bg-green-50 border-green-200 text-green-800 font-medium'
                                                                : 'bg-white border-blue-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800 shadow-sm'
                                                                }`}
                                                            value={edit.replacement}
                                                            onChange={(e) => onUpdate(edit.id, e.target.value)}
                                                            disabled={edit.applied}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Reason */}
                                            <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg">
                                                <span className="text-lg leading-none">💡</span>
                                                <p className="leading-relaxed pt-0.5">{edit.reason}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-12">
                <JobExperienceChat
                    onGenerateJobSection={onGenerateJobSection}
                    isGenerating={isGenerating}
                    jobDescription={jobDescription}
                    companyValues={companyValues}
                />
            </div>
        </div>
    );
}
