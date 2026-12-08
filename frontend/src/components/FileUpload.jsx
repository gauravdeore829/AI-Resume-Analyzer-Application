import React, { useState, useRef } from 'react';
import { UploadCloud, FileCheck, RefreshCw, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

export default function FileUpload({ onUploadSuccess, onLoadSample, isLoading, currentFileName, onReset }) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please upload a valid PDF file (.pdf).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('File size exceeds the 15MB limit.');
      return;
    }

    setErrorMsg(null);
    try {
      await onUploadSuccess(file);
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Failed to parse resume. Please try again.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8 transition-all">
      {currentFileName ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-medium">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-slate-800 text-sm">{currentFileName}</span>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-medium">
                  Analyzed
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Parsed via NLP Entity Engine • Ready for job matching & gap analysis
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 shadow-sm transition"
            >
              Upload Another
            </button>
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition flex items-center space-x-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => !isLoading && fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-blue-500 bg-blue-50/50'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              accept=".pdf"
              className="hidden"
            />

            {isLoading ? (
              <div className="py-6 flex flex-col items-center justify-center space-y-3">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                <div className="text-sm font-medium text-slate-800">
                  Parsing Resume & Extracting Intelligence...
                </div>
                <p className="text-xs text-slate-500 max-w-sm">
                  Extracting skills, computing multi-factor score, and running semantic matching models.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    <span className="text-blue-600 hover:underline">Click to upload</span> or drag & drop your resume PDF
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Supports standard PDF resumes up to 15MB
                  </p>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1-Click Sample Preloader */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="text-xs text-slate-500 flex items-center space-x-1.5">
              <span>Don't have a PDF ready?</span>
            </div>
            <button
              onClick={onLoadSample}
              disabled={isLoading}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Try with Sample Resume (Alex Morgan, Senior Full-Stack)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
