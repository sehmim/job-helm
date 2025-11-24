import { NextResponse } from 'next/server';
import { generateResumeDocx, generateResumePdf, mapDataToTemplate } from '@/lib/resumeGenerator';
import path from 'path';

export async function POST(request) {
    try {
        const { data } = await request.json();
        const templatePath = path.join(process.cwd(), 'src/lib/Sehmim_Haque_Resume_template.docx');

        const mappedData = mapDataToTemplate(data);
        const docxBuffer = generateResumeDocx(templatePath, mappedData);

        // Try to convert to PDF
        try {
            const pdfBuffer = await generateResumePdf(docxBuffer);

            return new NextResponse(pdfBuffer, {
                headers: {
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': 'attachment; filename="resume.pdf"',
                },
            });
        } catch (pdfError) {
            console.warn("PDF conversion failed, falling back to DOCX download", pdfError);
            // Fallback to DOCX if PDF conversion fails (e.g. no libreoffice)
            return new NextResponse(docxBuffer, {
                headers: {
                    'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    'Content-Disposition': 'attachment; filename="resume.docx"',
                },
            });
        }

    } catch (error) {
        console.error('Error generating download:', error);
        return NextResponse.json({ error: 'Failed to generate download' }, { status: 500 });
    }
}
