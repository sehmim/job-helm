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
                <h3 className="text-xl font-semibold text-black">Suggested Edits</h3>
                <span className="bg-neutral-100 text-neutral-700 text-xs font-medium px-3 py-1 rounded-full">
                    {suggestions.reduce((acc, job) => acc + job.edits.length, 0)} improvements
                </span>
            </div>

            <div className="space-y-4">
                {suggestions.map((job, jobIndex) => (
                    <div key={jobIndex} className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
                        <div
                            className="bg-neutral-50/50 p-4 flex justify-between items-center cursor-pointer hover:bg-neutral-50 transition-colors border-b border-neutral-100"
                            onClick={() => toggleJob(jobIndex)}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-lg">💼</span>
                                <div>
                                    <h4 className="font-medium text-black">{job.jobTitle}</h4>
                                    <p className="text-xs text-neutral-500">
                                        {job.edits.length} suggestions
                                    </p>
                                </div>
                            </div>
                            <button className={`text-neutral-400 transform transition-transform duration-200 ${expandedJobs[jobIndex] ? 'rotate-180' : ''}`}>
                                ▼
                            </button>
                        </div>

                        {expandedJobs[jobIndex] && (
                            <div className="divide-y divide-neutral-100">
                                {job.edits.map((edit) => (
                                    <div
                                        key={edit.id}
                                        className={`p-6 transition-all ${edit.applied ? 'bg-neutral-50/50' :
                                            selectedId === edit.id ? 'bg-neutral-50 ring-1 ring-black/5' : 'hover:bg-neutral-50/30'
                                            }`}
                                        onClick={() => onSelect(edit.id)}
                                    >
                                        <div className="flex flex-col gap-4">
                                            {/* Header / Status */}
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-2">
                                                    <span className="bg-neutral-100 text-neutral-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                                                        Improvement
                                                    </span>
                                                    {edit.applied && (
                                                        <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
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
                                                        className="bg-black hover:bg-neutral-800 text-white text-xs font-medium py-1.5 px-4 rounded-lg transition-colors flex items-center gap-1"
                                                    >
                                                        Apply
                                                    </button>
                                                )}
                                            </div>

                                            {/* Content Comparison */}
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <p className="text-xs font-medium text-neutral-400 uppercase tracking-wide">Original</p>
                                                    <div className="p-3 bg-red-50/30 rounded-lg border border-red-100/50 text-sm text-neutral-500 line-through decoration-red-300/50 decoration-2 leading-relaxed">
                                                        {edit.original}
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-xs font-medium text-black uppercase tracking-wide">Suggested</p>
                                                    <div className="relative">
                                                        <textarea
                                                            className={`w-full p-3 rounded-lg border text-sm leading-relaxed transition-all resize-none overflow-hidden h-full min-h-[80px] ${edit.applied
                                                                ? 'bg-emerald-50/30 border-emerald-200/50 text-emerald-800 font-medium'
                                                                : 'bg-white border-neutral-200 focus:ring-1 focus:ring-black focus:border-black text-black'
                                                                }`}
                                                            value={edit.replacement}
                                                            onChange={(e) => onUpdate(edit.id, e.target.value)}
                                                            disabled={edit.applied}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Reason */}
                                            <div className="flex items-start gap-2 text-xs text-neutral-500 bg-neutral-50 p-3 rounded-lg">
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
