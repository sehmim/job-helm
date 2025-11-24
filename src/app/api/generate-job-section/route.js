import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
    try {
        const { jobExperience, jobDescription, companyValues } = await request.json();

        if (!jobExperience || !jobExperience.jobTitle || !jobExperience.responsibilities || !jobExperience.achievements) {
            return NextResponse.json(
                { error: 'Missing required job experience information' },
                { status: 400 }
            );
        }

        const systemPrompt = `You are an expert resume writer and career coach specializing in helping job seekers craft compelling, tailored job experience sections.

Your task is to take the user's raw job experience information and transform it into a professional, impactful resume entry that:
1. Aligns with the target job description and company values
2. Uses strong action verbs and quantifiable achievements
3. Highlights transferable skills relevant to the target role
4. Follows best practices for ATS (Applicant Tracking System) optimization
5. Is particularly helpful for interns, recent graduates, young professionals, and career changers

Return your response in the following JSON format:
{
  "jobSection": {
    "company": "Company Name",
    "role": "Job Title",
    "duration": "Date Range (if provided, otherwise leave as TBD)",
    "location": "Location (if provided, otherwise leave as TBD)",
    "bullets": [
      "Action-oriented bullet point 1 with quantifiable impact",
      "Action-oriented bullet point 2 highlighting relevant skills",
      "Action-oriented bullet point 3 demonstrating achievements"
    ]
  },
  "explanation": "Brief explanation of how this section was tailored to the job description and company values",
  "tips": [
    "Specific tip for improving this section further",
    "Another actionable tip"
  ]
}`;

        const userPrompt = `
JOB EXPERIENCE PROVIDED BY USER:
- Job Title/Company: ${jobExperience.jobTitle}
- What they did: ${jobExperience.responsibilities}
- How they did it / Achievements: ${jobExperience.achievements}

TARGET JOB DESCRIPTION:
${jobDescription || 'Not provided - use general best practices'}

COMPANY VALUES:
${companyValues || 'Not provided - use general best practices'}

Please create a professional, tailored job experience section for their resume.`;

        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            temperature: 0.7,
        });

        const result = JSON.parse(completion.choices[0].message.content);

        return NextResponse.json(result);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
