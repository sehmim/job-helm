'use client';

import { useState } from 'react';
import JobLinkInput from '@/components/JobLinkInput';
import ResumeUploader from '@/components/ResumeUploader';
import MatchScore from '@/components/MatchScore';
import SuggestionList from '@/components/SuggestionList';
import LoadingFacts from '@/components/LoadingFacts';
import GeneratedJobSections from '@/components/GeneratedJobSections';
import Container from '@/components/Container';

export default function Home() {
  const [jobLink, setJobLink] = useState('');
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [resumeContent, setResumeContent] = useState('');
  const [selectedSuggestionId, setSelectedSuggestionId] = useState(null);
  const [isGeneratingJob, setIsGeneratingJob] = useState(false);
  const [generatedJobSections, setGeneratedJobSections] = useState([]);

  const handleAnalyze = async () => {
    if (!jobLink || !file) return;
    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('jobLink', jobLink);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Analysis failed');

      const result = await response.json();
      setAnalysis(result);
      setResumeContent(result.tailoredContent);
    } catch (error) {
      alert('Failed to analyze resume.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSuggestionUpdate = (id, newText) => {
    setAnalysis(prev => ({
      ...prev,
      suggestions: prev.suggestions.map(s =>
        s.id === id ? { ...s, replacement: newText } : s
      )
    }));
  };

  const handleConfirmSuggestion = (id) => {
    const suggestion = analysis.suggestions.find(s => s.id === id);
    if (!suggestion || suggestion.applied) return;

    let contentStr =
      typeof resumeContent === 'string'
        ? resumeContent
        : JSON.stringify(resumeContent);

    const trimmedOriginal = suggestion.original.trim();
    const escapedOriginal = trimmedOriginal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = escapedOriginal.replace(/\s+/g, '\\s+');

    try {
      const regex = new RegExp(pattern);
      if (!contentStr.match(regex)) {
        alert('Original text not found.');
        return;
      }

      const newContentStr = contentStr.replace(regex, suggestion.replacement);
      if (typeof resumeContent === 'string') {
        setResumeContent(newContentStr);
      } else {
        try {
          setResumeContent(JSON.parse(newContentStr));
        } catch {
          setResumeContent(newContentStr);
        }
      }

      setAnalysis(prev => ({
        ...prev,
        suggestions: prev.suggestions.map(s =>
          s.id === id ? { ...s, applied: true } : s
        )
      }));
    } catch {
      alert('Error applying suggestion.');
    }
  };

  const handleGenerateJobSection = async (jobExperience) => {
    setIsGeneratingJob(true);
    try {
      const response = await fetch('/api/generate-job-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobExperience,
          jobDescription: analysis?.rawJobDescription || '',
          companyValues: analysis?.companyValues || ''
        }),
      });

      if (!response.ok) throw new Error();

      const result = await response.json();
      setGeneratedJobSections(prev => [...prev, result]);
    } catch {
      alert('Failed to generate job section.');
    } finally {
      setIsGeneratingJob(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-black py-12 md:py-20">
      {!analysis && !isAnalyzing && (
        <Container>
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold tracking-tight">JobHelm</h1>
            <p className="mt-4 text-sm text-neutral-600">
              Tailor your resume with a clean, minimal interface
            </p>
          </div>

          <div className="border border-neutral-200 p-6 rounded-xl space-y-6">
            <JobLinkInput value={jobLink} onChange={setJobLink} />
            <ResumeUploader onFileSelect={setFile} />

            {jobLink && file && (
              <button
                onClick={handleAnalyze}
                className="w-full bg-black text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-neutral-800 transition shadow-sm"
              >
                Analyze Resume →
              </button>
            )}
          </div>
        </Container>
      )}

      {isAnalyzing && <LoadingFacts />}

      {analysis && (
        <Container variant="wide">
          <div className="space-y-12">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-6">
              <h2 className="text-2xl font-semibold">Analysis Results</h2>
              <button
                onClick={() => {
                  setAnalysis(null);
                  setFile(null);
                  setJobLink('');
                  setResumeContent('');
                }}
                className="text-sm text-neutral-500 hover:text-black transition"
              >
                Start Over
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <MatchScore score={analysis.score} analysisData={analysis} />
              </div>

              <div className="md:col-span-2 space-y-8">
                <SuggestionList
                  suggestions={analysis.suggestions}
                  onUpdate={handleSuggestionUpdate}
                  onConfirm={handleConfirmSuggestion}
                  onSelect={setSelectedSuggestionId}
                  selectedId={selectedSuggestionId}
                  onGenerateJobSection={handleGenerateJobSection}
                  isGenerating={isGeneratingJob}
                  jobDescription={analysis.rawJobDescription}
                  companyValues={analysis.companyValues}
                />

                {generatedJobSections.length > 0 && (
                  <GeneratedJobSections sections={generatedJobSections} />
                )}
              </div>
            </div>
          </div>
        </Container>
      )}
    </main>
  );
}
