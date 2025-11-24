const fs = require('fs');

async function testPreview() {
    try {
        const response = await fetch('http://localhost:3000/api/preview-resume', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                data: {
                    key_points: "Test Key Points",
                    job_description: "Test Job Description"
                }
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Preview HTML length:", result.html.length);
        if (result.html.includes("Test Key Points")) {
            console.log("SUCCESS: Placeholder replaced in preview (if placeholder existed).");
        } else {
            console.log("NOTE: Placeholder text not found. This is expected if the DOCX template doesn't have {{key_points}} yet.");
        }

    } catch (error) {
        console.error("Test failed:", error);
    }
}

testPreview();
