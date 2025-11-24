import { useState } from 'react';
import ResumePreview from './ResumePreview';

export default function MatchScore({ score, analysisData }) {
    const percentage = `${score}%`;
    const [showPreview, setShowPreview] = useState(false);

    // Determine color based on score
    const getColor = (s) => {
        if (s >= 80) return 'text-green-500 border-green-500';
        if (s >= 60) return 'text-yellow-500 border-yellow-500';
        return 'text-red-500 border-red-500';
    };

    const colorClass = getColor(score);

    return (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center">
            <div className="relative w-40 h-40 mx-auto mb-6 flex items-center justify-center rounded-full border-8 border-slate-100">
                <div className={`absolute inset-0 rounded-full border-8 ${colorClass} opacity-20`}></div>
                <div className="text-4xl font-bold text-slate-900">
                    {score}%
                </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-6">Match Score</h3>

            <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:-translate-y-0.5"
                onClick={() => setShowPreview(true)}
            >
                Preview Tailored Resume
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
