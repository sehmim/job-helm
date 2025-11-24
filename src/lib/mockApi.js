export const mockAnalysis = {
    score: 72,
    suggestions: [
        {
            id: 1,
            original: "Managed a team of developers.",
            replacement: "Led a cross-functional team of 5 developers to deliver 3 major features.",
            reason: "Quantify your impact and specify team size.",
            applied: false,
        },
        {
            id: 2,
            original: "Used React for frontend.",
            replacement: "Architected scalable frontend interfaces using React.js and Redux.",
            reason: "Use stronger action verbs and mention specific technologies.",
            applied: false,
        },
        {
            id: 3,
            original: "Responsible for database maintenance.",
            replacement: "Optimized database queries reducing load times by 40%.",
            reason: "Focus on achievements rather than responsibilities.",
            applied: false,
        },
    ],
    tailoredContent: `John Doe
Software Engineer

EXPERIENCE
- Led a cross-functional team of 5 developers to deliver 3 major features.
- Architected scalable frontend interfaces using React.js and Redux.
- Optimized database queries reducing load times by 40%.

SKILLS
JavaScript, React, Node.js, SQL
`
};

export async function analyzeResume(file, jobLink) {
    // Simulate network delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockAnalysis);
        }, 2000);
    });
}
