const fetch = require('node-fetch');

// Simulate the structured data that the LLM would return
const mockLLMData = {
    summary: "Experienced Full-Stack Software Engineer with 5+ years building scalable web applications. Proficient in React, Node.js, and cloud infrastructure. Proven track record of leading teams and delivering high-impact features.",
    skills: "JavaScript, TypeScript, React, Node.js, Python, AWS, Docker, PostgreSQL, MongoDB, CI/CD",
    experience: [
        {
            title: "Senior Software Engineer",
            company: "TechCorp Inc.",
            location: "San Francisco, CA",
            dates: "Jan 2021 - Present",
            points: [
                "Led development of microservices architecture serving 1M+ daily users",
                "Reduced API response time by 40% through query optimization and caching",
                "Mentored 3 junior engineers and conducted code reviews",
                "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes"
            ]
        },
        {
            title: "Software Engineer",
            company: "StartupXYZ",
            location: "Remote",
            dates: "Jun 2019 - Dec 2020",
            points: [
                "Built real-time collaboration features using WebSockets and Redis",
                "Developed RESTful APIs consumed by mobile and web clients",
                "Migrated legacy codebase to modern React with TypeScript"
            ]
        }
    ],
    education: [
        {
            school: "University of California, Berkeley",
            degree: "B.S. Computer Science",
            dates: "2015 - 2019"
        }
    ]
};

async function testPreviewAPI() {
    try {
        console.log("Testing /api/preview-resume with LLM-structured data...\n");

        const response = await fetch('http://localhost:3000/api/preview-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: mockLLMData }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API returned ${response.status}: ${errorText}`);
        }

        const result = await response.json();

        console.log("✓ API call successful");
        console.log("✓ HTML preview generated");
        console.log(`✓ HTML length: ${result.html.length} characters\n`);

        // Check if key content is present in the HTML
        const checks = [
            { label: "Summary", value: "Experienced Full-Stack" },
            { label: "Company", value: "TechCorp Inc." },
            { label: "Job Title", value: "Senior Software Engineer" },
            { label: "Education", value: "University of California" },
            { label: "Skills", value: "JavaScript" },
        ];

        console.log("Content verification:");
        let allPassed = true;
        checks.forEach(check => {
            const present = result.html.includes(check.value);
            if (present) {
                console.log(`  ✓ ${check.label}: Found "${check.value}"`);
            } else {
                console.log(`  ✗ ${check.label}: Missing "${check.value}"`);
                allPassed = false;
            }
        });

        if (allPassed) {
            console.log("\n✓ SUCCESS: All content verified in preview!");
        } else {
            console.log("\n✗ FAILURE: Some content missing from preview");
        }

    } catch (error) {
        console.error("✗ Error testing preview API:", error.message);
        process.exit(1);
    }
}

testPreviewAPI();
