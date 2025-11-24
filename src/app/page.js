'use client';

import { useState } from 'react';
import JobLinkInput from '@/components/JobLinkInput';
import ResumeUploader from '@/components/ResumeUploader';
import MatchScore from '@/components/MatchScore';
import SuggestionList from '@/components/SuggestionList';
import RichResumePreview from '@/components/RichResumePreview';
import LoadingFacts from '@/components/LoadingFacts';
import GeneratedJobSections from '@/components/GeneratedJobSections';

export default function Home() {
  const [jobLink, setJobLink] = useState('');
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [resumeContent, setResumeContent] = useState('');
  const [selectedSuggestionId, setSelectedSuggestionId] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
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

  const handleDownload = async () => {
    if (!resumeContent) return;
    setIsDownloading(true);

    try {
      const resumeTextToSend =
        typeof resumeContent === 'string'
          ? resumeContent
          : JSON.stringify(resumeContent);

      const response = await fetch('/api/format', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: resumeTextToSend }),
      });

      if (!response.ok) throw new Error('HTML failed');

      const { htmlContent } = await response.json();
      const html2pdf = (await import('html2pdf.js')).default;

      await html2pdf()
        .set({
          margin: 10,
          filename: 'tailored_resume.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        })
        .from(htmlContent)
        .save();
    } catch {
      alert('Download failed.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-black">
      {!analysis && !isAnalyzing && (
        <div className="max-w-xl mx-auto pt-20 pb-32">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold tracking-tight">JobHelm</h1>
            <p className="mt-4 text-sm text-neutral-600">
              Tailor your resume with a clean, minimal interface
            </p>
          </div>

          <div className="border p-6 rounded-xl space-y-6">
            <JobLinkInput value={jobLink} onChange={setJobLink} />
            <ResumeUploader onFileSelect={setFile} />

            {jobLink && file && (
              <button
                onClick={handleAnalyze}
                className="w-full border border-black px-4 py-2 rounded-lg text-sm hover:bg-black hover:text-white transition"
              >
                Analyze →
              </button>
            )}
          </div>
        </div>
      )}

      {isAnalyzing && <LoadingFacts />}

      {analysis && (
        <div className="p-6 m-12">
          <div className="space-y-6 p-4 m-4">
            <MatchScore score={analysis.score} analysisData={analysis} />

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

            <button
              onClick={() => {
                setAnalysis(null);
                setFile(null);
                setJobLink('');
                setResumeContent('');
              }}
              className="text-xs underline text-neutral-500"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
