import { NextResponse } from 'next/server';
import { formatResume } from '@/lib/llm';

export async function POST(request) {
    try {
        const { resumeText } = await request.json();

        if (!resumeText) {
            return NextResponse.json(
                { error: 'Resume text is required' },
                { status: 400 }
            );
        }

        const htmlContent = await formatResume(resumeText);

        return NextResponse.json({ htmlContent });
    } catch (error) {
        console.error('Error formatting resume:', error);
        return NextResponse.json(
            { error: 'Failed to format resume' },
            { status: 500 }
        );
    }
}
