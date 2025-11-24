export default function RichResumePreview({ content, suggestions, onDownload, selectedSuggestionId, isDownloading }) {
    // Function to render text with highlights
    const renderContent = () => {
        if (typeof content === 'object' && content !== null) {
            return (
                <div className="space-y-6 text-sm text-slate-700">
                    {content.summary && (
                        <section>
                            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2">Professional Summary</h3>
                            <p className="leading-relaxed">{content.summary}</p>
                        </section>
                    )}
                    {content.skills && (
                        <section>
                            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2">Skills</h3>
                            <p className="leading-relaxed">{content.skills}</p>
                        </section>
                    )}
                    {content.experience && content.experience.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2">Experience</h3>
                            {content.experience.map((exp, i) => (
                                <div key={i} className="mb-4 last:mb-0">
                                    <h4 className="font-bold text-slate-800">{exp.role} at {exp.company}</h4>
                                    <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">{exp.duration} | {exp.location}</p>
                                    <p className="leading-relaxed whitespace-pre-line">{exp.description}</p>
                                </div>
                            ))}
                        </section>
                    )}
                    {content.education && content.education.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2">Education</h3>
                            {content.education.map((edu, i) => (
                                <div key={i} className="mb-2">
                                    <h4 className="font-bold text-slate-800">{edu.institution}</h4>
                                    <p>{edu.degree} - {edu.year}</p>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            );
        }

        // Fallback for string content (old behavior)
        let parts = [];
        let displayText = content || "";
        const replacements = [];

        suggestions.forEach(suggestion => {
            if (suggestion.applied) return;
            const escapedOriginal = suggestion.original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const pattern = escapedOriginal.replace(/\s+/g, '\\s+');
            try {
                const regex = new RegExp(pattern);
                const match = displayText.match(regex);
                if (match && match.index !== undefined) {
                    replacements.push({
                        start: match.index,
                        end: match.index + match[0].length,
                        original: match[0],
                        replacement: suggestion.replacement,
                        id: suggestion.id
                    });
                }
            } catch (e) {
                console.error("Invalid regex pattern for suggestion:", suggestion.original);
            }
        });

        replacements.sort((a, b) => a.start - b.start);

        let currentIndex = 0;
        const renderParts = [];

        replacements.forEach((rep, i) => {
            if (rep.start > currentIndex) {
                renderParts.push(
                    <span key={`text-${i}`}>{displayText.slice(currentIndex, rep.start)}</span>
                );
            }
            const isSelected = selectedSuggestionId === rep.id;
            renderParts.push(
                <span key={`diff-${i}`} className={`relative group cursor-pointer ${isSelected ? 'bg-blue-100 ring-2 ring-blue-400 rounded px-1' : 'bg-yellow-100 hover:bg-yellow-200 rounded px-1'}`}>
                    <span className="line-through text-red-400 opacity-60 mr-1 decoration-2">{rep.original}</span>
                    <span className="text-green-700 font-medium">{rep.replacement}</span>
                </span>
            );
            currentIndex = rep.end;
        });

        if (currentIndex < displayText.length) {
            renderParts.push(
                <span key="text-end">{displayText.slice(currentIndex)}</span>
            );
        }

        return renderParts.length > 0 ? renderParts : <span>{displayText}</span>;
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden flex flex-col h-[600px] lg:h-[calc(100vh-8rem)] sticky top-8">
            <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center">
                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <span>📄</span> Live Preview
                </h2>
                <button
                    className={`bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold py-2 px-4 rounded-lg transition-all flex items-center gap-2 ${isDownloading ? 'opacity-70 cursor-wait' : ''}`}
                    onClick={onDownload}
                    disabled={isDownloading}
                >
                    {isDownloading ? (
                        <>
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating PDF...
                        </>
                    ) : (
                        <>
                            <span>Download PDF</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        </>
                    )}
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-white font-serif text-slate-800 leading-relaxed text-sm">
                <div className="max-w-[210mm] mx-auto bg-white min-h-full shadow-sm p-[10mm]">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}
