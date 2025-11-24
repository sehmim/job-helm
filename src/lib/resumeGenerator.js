import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import fs from 'fs';
import path from 'path';
import libre from 'libreoffice-convert';
import mammoth from 'mammoth';
import { promisify } from 'util';

const libreConvert = promisify(libre.convert);

/**
 * Generates a DOCX resume by replacing placeholders in the template.
 * @param {string} templatePath - Absolute path to the DOCX template.
 * @param {object} data - Data to replace placeholders (e.g., { key_points: "...", job_description: "..." }).
 * @returns {Buffer} - The generated DOCX buffer.
 */
export function generateResumeDocx(templatePath, data) {
    const content = fs.readFileSync(templatePath, 'binary');
    const zip = new PizZip(content);
    const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
    });

    doc.render(data);

    return doc.getZip().generate({
        type: 'nodebuffer',
        compression: 'DEFLATE',
    });
}

/**
 * Converts a DOCX buffer to HTML for preview.
 * @param {Buffer} docxBuffer - The DOCX buffer.
 * @returns {Promise<string>} - The generated HTML.
 */
export async function generateResumePreview(docxBuffer) {
    const result = await mammoth.convertToHtml({ buffer: docxBuffer });
    return result.value;
}

/**
 * Converts a DOCX buffer to PDF.
 * @param {Buffer} docxBuffer - The DOCX buffer.
 * @returns {Promise<Buffer>} - The generated PDF buffer.
 */
export async function generateResumePdf(docxBuffer) {
    // Check if libreoffice is available is handled by the library somewhat, 
    // but usually it requires the binary to be in the path.
    // We'll try to convert.
    try {
        const pdfBuffer = await libreConvert(docxBuffer, '.pdf', undefined);
        return pdfBuffer;
    } catch (error) {
        console.error("Error converting to PDF:", error);
        throw new Error("Failed to convert resume to PDF. Ensure LibreOffice is installed.");
    }
}

/**
 * Maps the structured resume data to the placeholders expected by the DOCX template.
 * @param {object} data - The structured resume data (summary, experience, etc.).
 * @returns {object} - The mapped data for docxtemplater.
 */
export function mapDataToTemplate(data) {
    const mapped = {
        'FULL NAME': 'Sehmim Haque', // Placeholder default
        'HEADER.website': 'sehmim.io',
        'HEADER.email': 'sehmim@example.com',
        'HEADER.phonenumber': '123-456-7890',
        'HEADER.CITY': 'New York, NY',
        'HEADER.GITHUB': 'github.com/sehmim',
        'SUMMARY': data.summary || '',
        'SKILLS': data.skills || '',
        'SKILLS_KEY': data.skills || '',
        'TOOLS': data.skills || '',
        'EXPERIENCE': 'Experience', // Header placeholder?
    };

    // Experience
    if (data.experience && Array.isArray(data.experience) && data.experience.length > 0) {
        // Map first job to specific placeholders (legacy support / scalar replacement)
        const job = data.experience[0];
        mapped['JOB.TITLE'] = job.title || '';
        mapped['JOB.COMPANY'] = job.company || '';
        mapped['JOB.LOCATION'] = job.location || '';
        mapped['JOB.DURATION [start - end]'] = job.dates || ''; // Fixed key
        mapped['JOB.TECH_STACK'] = ''; // Placeholder, maybe map to something if available

        if (job.points && Array.isArray(job.points)) {
            job.points.forEach((point, index) => {
                mapped[`JOB.POINT_${index + 1}`] = point;
            });
            // Handle POINT_N if it exists
            if (job.points.length > 2) {
                mapped['JOB.POINT_N'] = job.points.slice(2).join('\n');
            }
        }

        // Map for loops (if template uses them)
        mapped.experience = data.experience.map(exp => ({
            'JOB.TITLE': exp.title,
            'JOB.COMPANY': exp.company,
            'JOB.LOCATION': exp.location,
            'JOB.DURATION [start - end]': exp.dates, // Fixed key
            'JOB.TECH_STACK': '',
            'points': Array.isArray(exp.points) ? exp.points.map(p => ({ point: p })) : []
        }));
    }

    // Education
    if (data.education && Array.isArray(data.education) && data.education.length > 0) {
        const edu = data.education[0];
        mapped['UNIVERSITY'] = edu.school || '';
        mapped['PROGRAM'] = edu.degree || '';

        mapped.education = data.education.map(ed => ({
            'UNIVERSITY': ed.school,
            'PROGRAM': ed.degree,
            'DATES': ed.dates
        }));
    }

    return mapped;
}
