import { NextResponse } from 'next/server';
import { generateResumeDocx, generateResumePreview, mapDataToTemplate } from '@/lib/resumeGenerator';
import path from 'path';

export async function POST(request) {
    try {
        const { data } = await request.json();

        // Use the new template
        const templatePath = path.join(process.cwd(), 'src/lib/Sehmim_Haque_Resume_template.docx');

        // Map the structured data to the template placeholders
        const mappedData = mapDataToTemplate(data);

        const docxBuffer = generateResumeDocx(templatePath, mappedData);
        const html = await generateResumePreview(docxBuffer);

        return NextResponse.json({ html });
    } catch (error) {
        console.error('Error generating preview:', error);
        return NextResponse.json({ error: 'Failed to generate preview' }, { status: 500 });
    }
}
