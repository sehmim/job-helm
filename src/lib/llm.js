import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
You are an expert resume reviewer and career coach. Your goal is to help candidates tailor their resumes to specific job descriptions to increase their chances of getting an interview.

You will be provided with:
1. A candidate's resume text.
2. A job description text.

Your task is to:
1. Analyze the match between the resume and the job description.
2. Identify key gaps in skills, experience, or keywords.
3. Provide a match score (0-100).
4. Generate specific, actionable suggestions to improve the resume, **organized by job experience**.
5. Rewrite the resume content to better align with the job description.

Return your response in the following JSON format:
{
  "score": number,
  "suggestions": [
    {
      "jobTitle": "Job Title at Company Name",
      "edits": [
        {
          "id": number,
          "original": "original text snippet",
          "replacement": "suggested replacement",
          "reason": "explanation"
        }
      ]
    }
  ],
  "tailoredContent": {
    "summary": "Rewritten professional summary...",
    "experience": [
      {
        "company": "Company Name",
        "title": "Job Title",
        "dates": "Date Range",
        "location": "City, Country",
        "points": ["Bullet point 1", "Bullet point 2", ...]
      }
    ],
    "education": [
      {
        "school": "University Name",
        "degree": "Degree Name",
        "dates": "Year"
      }
    ],
    "skills": "List of relevant skills..."
  }
}

**Important**: 
- Group all suggestions by the job experience they relate to
- Use "jobTitle" format like "Senior Engineer at Google" or "Software Developer at Microsoft"
- Each job should have its own array of edits
- Include suggestions for summary, skills, and education under a job titled "General" or "Other Sections"
`;

export async function analyzeWithLLM(resumeText, jobDescription) {
    try {
        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}` }
            ],
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content);
    } catch (error) {
        console.error('Error calling LLM:', error);
        // Fallback for dev/testing if LLM fails or returns bad JSON
        return {
            score: 0,
            suggestions: [],
            tailoredContent: { summary: "", experience: [], education: [], skills: "" }
        };
    }
}
export async function formatResume(resumeText) {
    try {
        // Ensure resumeText is a string for the OpenAI API
        const textToSend = typeof resumeText === 'string' ? resumeText : JSON.stringify(resumeText);

        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are an expert resume formatter. Your task is to take the provided resume text and reconstruct it into a professional, clean, and well-structured HTML resume.

          RULES:
          1. Return ONLY valid HTML code. Do not include markdown code blocks.
          2. Use inline CSS for all styling.
          3. The design should be professional and standard (e.g., Times New Roman or Arial, 10-12pt font).
          4. INFER the original structure (Header, Summary, Experience, Education, Skills) from the text and maintain it.
          5. Use <hr> tags to separate sections.
          6. Ensure the layout is suitable for A4/Letter PDF printing (margins, page breaks).
          7. The output must be a complete HTML document (<html><body>...</body></html>).`
                },
                { role: "user", content: textToSend }
            ],
            model: "gpt-4o",
        });

        let html = completion.choices[0].message.content;
        // Clean up any stray markdown fences
        html = html.replace(/```html/g, "").replace(/```/g, "");
        return html;
    } catch (error) {
        console.error('Error formatting resume:', error);
        throw new Error('Failed to format resume');
    }
}
