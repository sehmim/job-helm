// Polyfill for pdf-parse build issue
if (typeof Promise.withResolvers === 'undefined') {
    // ...
}
global.DOMMatrix = global.DOMMatrix || class DOMMatrix { };
global.ImageData = global.ImageData || class ImageData { };
global.Path2D = global.Path2D || class Path2D { };

let pdf = require('pdf-parse/lib/pdf-parse.js');
import mammoth from 'mammoth';

export async function parseResume(fileBuffer, fileType) {
    try {
        if (fileType === 'application/pdf') {
            const data = await pdf(fileBuffer);
            return data.text;
        } else if (
            fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
            fileType === 'application/msword'
        ) {
            const result = await mammoth.extractRawText({ buffer: fileBuffer });
            return result.value;
        } else if (fileType === 'text/plain') {
            return fileBuffer.toString('utf-8');
        } else {
            throw new Error('Unsupported file type');
        }
    } catch (error) {
        console.error('Error parsing resume:', error);
        throw new Error('Failed to parse resume file');
    }
}
