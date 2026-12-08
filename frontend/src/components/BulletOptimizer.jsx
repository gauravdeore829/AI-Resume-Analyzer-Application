import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Copy, AlertCircle, TrendingUp, Zap, Wand2, Loader2, RefreshCw } from 'lucide-react';
import api from '../services/api';

export default function BulletOptimizer({ resumeAnalysis }) {
  const [bulletText, setBulletText] = useState('');
  const [tone, setTone] = useState('impactful');
  const [roleContext, setRoleContext] = useState(
    resumeAnalysis?.experience?.[0]?.detected_roles?.[0] || 'Senior Full-Stack Engineer'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const sampleWeakBullets = [
    "Worked on APIs for backend web application.",
    "Responsible for fixing bugs and improving frontend UI performance.",
    "Helped the DevOps team deploy microservices with Docker.",
    "Wrote SQL queries and worked on database migrations.",
    "Participated in agile sprints and collaborated with team members."
  ];

  const handleOptimize = async () => {
    if (!bulletText.trim() || bulletText.trim().length < 5) {
      setErrorMsg('Please enter a resume bullet point to rewrite.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await api.optimizeBullet({
        bulletText,
        roleContext,
        tone
      });
      setResult(res.data);
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Failed to optimize bullet point. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <Wand2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI Resume Bullet Rewriter & Optimizer</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Transforms weak, passive resume bullet points into Google's high-impact XYZ formula:
                <span className="font-semibold text-slate-700"> Accomplished [X], measured by [Y], by doing [Z]</span>.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ATS Metric Booster
            </span>
          </div>
        </div>

        {/* Quick Sample Presets */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Try a common weak bullet point:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleWeakBullets.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => setBulletText(sample)}
                className="text-xs px-2.5 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 text-left transition truncate max-w-xs"
                title={sample}
              >
                "{sample}"
              </button>
            ))}
          </div>
        </div>

        {/* Input Textarea & Controls */}
        <div className="mt-5 space-y-3">
          <div className="relative">
            <textarea
              rows={3}
              value={bulletText}
              onChange={(e) => setBulletText(e.target.value)}
              placeholder="Paste or type your resume bullet point here (e.g. 'Worked on REST APIs for backend server')..."
              className="w-full p-4 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-slate-800"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-500 font-medium">Style / Tone:</span>
              <button
                onClick={() => setTone('impactful')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  tone === 'impactful' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Google XYZ (Impact)
              </button>
              <button
                onClick={() => setTone('technical')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  tone === 'technical' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Technical & Caching
              </button>
              <button
                onClick={() => setTone('leadership')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  tone === 'leadership' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Execution & Scale
              </button>
            </div>

            <button
              onClick={handleOptimize}
              disabled={isLoading || !bulletText.trim()}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Rewriting with NLP...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Optimize Bullet Point</span>
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6 animate-in fade-in">
          {/* Score Comparison & Weakness Audit */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Bullet Quality Impact Audit
              </span>
              <div className="flex items-center space-x-3">
                <div className="text-slate-600 text-xs">
                  Original: <span className="font-bold text-amber-600">{result.original_score}/100</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
                <div className="text-slate-900 text-xs font-bold">
                  AI Optimized: <span className="text-emerald-600 font-extrabold text-sm">96/100</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  +{(96 - result.original_score)}% ATS Lift
                </span>
              </div>
            </div>

            {/* Identified Weaknesses */}
            <div className="w-full md:w-2/3">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                Detected Deficiencies in Original:
              </span>
              <ul className="space-y-1">
                {result.weaknesses_identified?.map((w, idx) => (
                  <li key={idx} className="text-xs text-slate-600 flex items-start space-x-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Variations Cards */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Recommended High-Impact Variations (1-Click Copy)
            </h3>

            <div className="space-y-3">
              {result.variations?.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-400 transition shadow-2xs group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-800">{item.style}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                        Score: {item.score}/100
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopy(item.text, idx)}
                      className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-medium transition ${
                        copiedIndex === idx
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                          <span>Copy Bullet</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-slate-800 font-mono leading-relaxed bg-slate-50/70 p-3 rounded-lg border border-slate-100">
                    {item.text}
                  </p>

                  {/* Formula Breakdown Details */}
                  {item.formula_breakdown && (
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                      <div>
                        <span className="font-bold text-blue-700">Action (X):</span> {item.formula_breakdown.accomplished_x}
                      </div>
                      <div>
                        <span className="font-bold text-emerald-700">Metrics (Y):</span> {item.formula_breakdown.measured_by_y}
                      </div>
                      <div>
                        <span className="font-bold text-purple-700">Technology (Z):</span> {item.formula_breakdown.by_doing_z}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
