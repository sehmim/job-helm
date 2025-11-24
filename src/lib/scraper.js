import * as cheerio from 'cheerio';

export async function scrapeJobDescription(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch URL: ${response.statusText}`);
        }
        const html = await response.text();
        const $ = cheerio.load(html);

        // Remove script and style elements
        $('script, style').remove();

        // Extract text from common job description containers or body
        // This is a generic scraper; specific sites might need custom selectors
        const text = $('body').text();

        // Clean up whitespace
        return text.replace(/\s+/g, ' ').trim();
    } catch (error) {
        console.error('Error scraping job description:', error);
        throw new Error('Failed to scrape job description');
    }
}
