import { NextResponse } from 'next/server';
import { parseResume } from '@/lib/parsers';
import { scrapeJobDescription } from '@/lib/scraper';
import { analyzeWithLLM } from '@/lib/llm';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');
        const jobLink = formData.get('jobLink');

        if (!file || !jobLink) {
            return NextResponse.json(
                { error: 'Missing file or job link' },
                { status: 400 }
            );
        }

        // 1. Parse Resume
        const buffer = Buffer.from(await file.arrayBuffer());
        const resumeText = await parseResume(buffer, file.type);

        // 2. Scrape Job Description
        const jobDescription = await scrapeJobDescription(jobLink);

        // 3. Analyze with LLM
        const analysis = await analyzeWithLLM(resumeText, jobDescription);

        return NextResponse.json(analysis);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
