import React, { useState } from 'react';
import { FileText, Copy, Download, Check, Sparkles, Building, Briefcase, Loader2, ArrowRight } from 'lucide-react';
import api from '../services/api';

export default function CoverLetterGenerator({ resumeAnalysis }) {
  const topJob = resumeAnalysis?.recommendations?.[0];
  const [jobTitle, setJobTitle] = useState(topJob?.title || 'Senior Full-Stack Engineer');
  const [companyName, setCompanyName] = useState(topJob?.company || 'Apex Cloud Systems');
  const [tone, setTone] = useState('professional');
  const [isLoading, setIsLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState(null);
  const [copied, setCopied] = useState(false);

  // Flatten candidate skills
  const skillsList = [];
  if (resumeAnalysis?.skills) {
    Object.values(resumeAnalysis.skills).forEach((arr) => {
      if (Array.isArray(arr)) skillsList.push(...arr);
    });
  }

  const handleGenerate = async () => {
    if (!jobTitle || !companyName) return;

    setIsLoading(true);
    try {
      const res = await api.generateCoverLetter({
        candidate_name: resumeAnalysis?.candidate_name || 'Alex Morgan',
        candidate_email: resumeAnalysis?.candidate_email || 'alex.morgan.dev@gmail.com',
        candidate_phone: resumeAnalysis?.candidate_phone || '(415) 890-3421',
        job_title: jobTitle,
        company_name: companyName,
        skills_summary: skillsList.slice(0, 8),
        experience_years: resumeAnalysis?.experience?.[0]?.estimated_years || 5,
        key_highlights: resumeAnalysis?.experience?.[0]?.sample_highlights || [],
        tone: tone
      });
      setCoverLetter(res.data);
    } catch (err) {
      console.error('Failed to generate cover letter:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!coverLetter?.cover_letter_text) return;
    navigator.clipboard.writeText(coverLetter.cover_letter_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    if (!coverLetter?.cover_letter_text) return;
    const blob = new Blob([coverLetter.cover_letter_text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resumeAnalysis?.candidate_name || 'Candidate'}_Cover_Letter_${companyName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Configuration Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI Tailored Cover Letter Generator</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Automatically drafts a tailored, high-impact cover letter weaving your verified technical metrics and matching achievements.
              </p>
            </div>
          </div>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            Tailored to Role
          </span>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Job Title
            </label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Full-Stack Engineer"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Company
            </label>
            <div className="relative">
              <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Google, Apex Cloud"
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Cover Letter Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition font-medium text-slate-800"
            >
              <option value="professional">Professional & Technical</option>
              <option value="confident">Confident & Impact-Driven</option>
              <option value="passionate">Passionate & Mission-Aligned</option>
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !jobTitle || !companyName}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                <span>Synthesizing Cover Letter...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Generate Tailored Cover Letter</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Cover Letter Document Preview */}
      {coverLetter && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 space-y-6 animate-in fade-in">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Generated Document ({coverLetter.word_count} Words)
              </span>
              <h3 className="text-base font-bold text-slate-900">
                Application for {coverLetter.job_title} at {coverLetter.company_name}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
              </button>

              <button
                onClick={handleDownload}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .txt</span>
              </button>
            </div>
          </div>

          {/* Letter Content Container */}
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80">
            <pre className="text-xs font-sans text-slate-800 leading-relaxed whitespace-pre-wrap">
              {coverLetter.cover_letter_text}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
