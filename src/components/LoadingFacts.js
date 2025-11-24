import { useState, useEffect } from 'react';


const FACTS = [
    "The word 'job' comes from the obscure 17th-century phrase 'jobbe of work', meaning a piece of work.",
    "In ancient Rome, people were paid in salt, which is where the word 'salary' comes from (salarium).",
    "The first recorded strike in history was by pyramid builders in ancient Egypt around 1159 BC—they ran out of garlic!",
    "The average person will spend about 90,000 hours at work over a lifetime.",
    "Before alarm clocks, 'knocker-ups' were hired to shoot dried peas at people's windows to wake them up for work.",
    "The shortest tenure of a US President was William Henry Harrison, who served for just 31 days.",
    "In the 19th century, 'computer' was a job title for a human who performed mathematical calculations.",
    "The phrase 'bring home the bacon' originated in 12th-century England as a reward for couples who didn't argue.",
    "Monday is the most common day for people to call in sick... statistically speaking.",
    "The first resume is credited to Leonardo da Vinci in 1482, who sent a letter to the Duke of Milan listing his skills.",
    "In Japan, taking a nap at work ('inemuri') is often seen as a sign of hard work and dedication.",
    "The 40-hour workweek was popularized by Henry Ford in 1926 to give workers more time to buy and use his cars.",
    "Astronauts have to exercise for two hours a day while in orbit to keep their muscles from atrophying—talk about a workout on the job!",
    "The longest career in the same company belongs to a Brazilian man who worked at a textile firm for over 84 years."
];

export default function LoadingFacts() {
    const [currentFact, setCurrentFact] = useState(FACTS[0]);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        // Pick a random start
        setCurrentFact(FACTS[Math.floor(Math.random() * FACTS.length)]);

        const interval = setInterval(() => {
            setFade(false);
            setTimeout(() => {
                setCurrentFact(prev => {
                    let next;
                    do {
                        next = FACTS[Math.floor(Math.random() * FACTS.length)];
                    } while (next === prev);
                    return next;
                });
                setFade(true);
            }, 500); // Wait for fade out
        }, 7000); // Change every 7 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-8"></div>
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Analyzing your resume...</h3>

            <div className={`transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}>
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                    Did you know?
                </span>
                <p className="text-lg text-slate-600 font-medium leading-relaxed">
                    "{currentFact}"
                </p>
            </div>
        </div>
    );
}
