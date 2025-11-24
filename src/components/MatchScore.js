import { useState } from 'react';
import ResumePreview from './ResumePreview';

export default function MatchScore({ score, analysisData }) {
    const percentage = `${score}%`;
    const [showPreview, setShowPreview] = useState(false);

    // Determine color based on score - using cleaner colors
    const getColor = (s) => {
        if (s >= 80) return 'text-emerald-600 border-emerald-600';
        if (s >= 60) return 'text-amber-500 border-amber-500';
        return 'text-red-500 border-red-500';
    };

    const colorClass = getColor(score);

    return (
        <div className="bg-white rounded-xl p-6 border border-neutral-200 text-center">
            <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center rounded-full border-4 border-neutral-100">
                <div className={`absolute inset-0 rounded-full border-4 ${colorClass} opacity-20`}></div>
                <div className="text-3xl font-bold text-black">
                    {score}%
                </div>
            </div>

            <h3 className="text-lg font-semibold text-black mb-6">Match Score</h3>

            <button
                className="w-full bg-black text-white font-medium py-3 px-6 rounded-lg transition hover:bg-neutral-800"
                onClick={() => setShowPreview(true)}
            >
                Preview Resume
            </button>

            {showPreview && (
                <ResumePreview
                    data={analysisData}
                    onClose={() => setShowPreview(false)}
                />
            )}
        </div>
    );
}
