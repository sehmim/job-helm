const PizZip = require('pizzip');
const Docxtemplater = require('docxtemplater');
const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

function mapDataToTemplate(data) {
    const mapped = {
        'FULL NAME': 'Sehmim Haque',
        'HEADER.website': 'sehmim.io',
        'HEADER.email': 'sehmim@example.com',
        'HEADER.phonenumber': '123-456-7890',
        'HEADER.CITY': 'New York, NY',
        'HEADER.GITHUB': 'github.com/sehmim',
        'SUMMARY': data.summary || '',
        'SKILLS': data.skills || '',
        'SKILLS_KEY': data.skills || '',
        'TOOLS': data.skills || '',
        'EXPERIENCE': 'Experience',
    };

    // Experience
    if (data.experience && Array.isArray(data.experience) && data.experience.length > 0) {
        const job = data.experience[0];
        mapped['JOB.TITLE'] = job.title || '';
        mapped['JOB.COMPANY'] = job.company || '';
        mapped['JOB.LOCATION'] = job.location || '';
        mapped['JOB.DURATION [start - end]'] = job.dates || '';
        mapped['JOB.TECH_STACK'] = '';

        if (job.points && Array.isArray(job.points)) {
            job.points.forEach((point, index) => {
                mapped[`JOB.POINT_${index + 1}`] = point;
            });
            if (job.points.length > 2) {
                mapped['JOB.POINT_N'] = job.points.slice(2).join('\n');
            }
        }

        mapped.experience = data.experience.map(exp => ({
            'JOB.TITLE': exp.title,
            'JOB.COMPANY': exp.company,
            'JOB.LOCATION': exp.location,
            'JOB.DURATION [start - end]': exp.dates,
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

const mockData = {
    summary: "Experienced software engineer with a passion for AI.",
    skills: "JavaScript, Python, React, Node.js",
    experience: [
        {
            title: "Senior Developer",
            company: "Tech Corp",
            location: "San Francisco, CA",
            dates: "2020 - Present",
            points: [
                "Led a team of 5 developers.",
                "Implemented CI/CD pipelines.",
                "Optimized database queries."
            ]
        }
    ],
    education: [
        {
            school: "University of Technology",
            degree: "B.S. Computer Science",
            dates: "2016 - 2020"
        }
    ]
};

const templatePath = path.join(process.cwd(), 'src/lib/Sehmim_Haque_Resume_template.docx');
const outputPath = path.join(process.cwd(), 'debug_output.docx');

(async () => {
    try {
        console.log("Reading template from:", templatePath);
        const content = fs.readFileSync(templatePath, 'binary');
        const zip = new PizZip(content);

        const doc = new Docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
        });

        console.log("Mapping data...");
        const mappedData = mapDataToTemplate(mockData);

        console.log("Rendering template...");
        doc.render(mappedData);

        const buffer = doc.getZip().generate({
            type: 'nodebuffer',
            compression: 'DEFLATE',
        });

        fs.writeFileSync(outputPath, buffer);
        console.log(`DOCX generated successfully at ${outputPath}`);

        // Verify content
        console.log("Verifying content...");
        const result = await mammoth.extractRawText({ buffer: buffer });
        const text = result.value;

        const checks = [
            { label: "Job Title", value: "Senior Developer", expected: true },
            { label: "Company", value: "Tech Corp", expected: true },
            { label: "Placeholder Gone", value: "{JOB.DURATION [start - end]}", expected: false },
            { label: "Placeholder Gone", value: "{JOB.TITLE}", expected: false }
        ];

        let allPassed = true;
        checks.forEach(check => {
            const present = text.includes(check.value);
            if (present === check.expected) {
                console.log(`[PASS] ${check.label}: "${check.value}" is ${present ? 'present' : 'absent'} as expected.`);
            } else {
                console.log(`[FAIL] ${check.label}: "${check.value}" is ${present ? 'present' : 'absent'}, expected ${check.expected ? 'present' : 'absent'}.`);
                allPassed = false;
            }
        });

        if (allPassed) {
            console.log("SUCCESS: Resume generation verified!");
        } else {
            console.error("FAILURE: Resume generation verification failed.");
        }

    } catch (error) {
        console.error("Error generating DOCX:", error);
        if (error.properties && error.properties.errors) {
            error.properties.errors.forEach(e => console.error(e));
        }
    }
})();
