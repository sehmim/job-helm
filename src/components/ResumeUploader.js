'use client';

import { useState, useRef } from 'react';

export default function ResumeUploader({ onFileSelect }) {
    const [dragActive, setDragActive] = useState(false);
    const [fileName, setFileName] = useState(null);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        setFileName(file.name);
        onFileSelect(file);
    };

    const onButtonClick = () => {
        inputRef.current.click();
    };

    return (
        <div className="w-full">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Upload Resume</label>
            <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 group ${dragActive
                    ? 'border-blue-500 bg-blue-50/50 scale-[1.02]'
                    : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={onButtonClick}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    multiple={false}
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx,.txt"
                />
                <div className="mb-3 transform transition-transform group-hover:scale-110 duration-200">
                    <span className="text-4xl">📄</span>
                </div>
                <p className="text-sm text-slate-600 font-medium">
                    {fileName ? (
                        <span className="flex items-center justify-center gap-2 text-blue-600 font-bold bg-blue-50 py-1 px-3 rounded-full inline-block">
                            <span>✓</span> {fileName}
                        </span>
                    ) : (
                        <>
                            <span className="text-slate-900 font-semibold">Click to upload</span> or drag and drop
                            <span className="block text-xs text-slate-400 mt-1">PDF, DOCX, or TXT</span>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
