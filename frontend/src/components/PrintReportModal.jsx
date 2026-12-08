import React from 'react';
import { X, Printer, Award, CheckCircle2, AlertTriangle, Briefcase, FileText } from 'lucide-react';

export default function PrintReportModal({ analysis, onClose }) {
  if (!analysis) return null;

  const handlePrint = () => {
    window.print();
  };

  const subScores = analysis.sub_scores || {};

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col border border-slate-200 animate-in fade-in">
        
        {/* Modal Top Actions (Hidden during print) */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 print:hidden bg-slate-50 rounded-t-2xl">
          <div className="flex items-center space-x-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">Executive ATS Audit & Compatibility Report</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div className="p-8 overflow-y-auto space-y-6 text-slate-800 font-sans print:p-0">
          
          {/* Header Banner */}
          <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                TalentPulse AI • Executive ATS Audit
              </span>
              <h1 className="text-2xl font-black text-slate-900 mt-0.5">
                {analysis.candidate_name || 'Candidate Profile'}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {analysis.candidate_email} • {analysis.candidate_phone}
              </p>
            </div>

            <div className="text-right">
              <div className="inline-block p-3 bg-slate-900 text-white rounded-xl text-center min-w-[90px]">
                <span className="text-2xl font-black block leading-none">{analysis.overall_score}</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400">Score / 100</span>
              </div>
              <div className="text-xs font-bold text-slate-700 mt-1">Grade: {analysis.grade}</div>
            </div>
          </div>

          {/* 4 Dimension Mastery Breakdown */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Core Evaluation Dimensions
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Skills Diversity', data: subScores.skill_diversity, max: 30 },
                { label: 'Action & Impact', data: subScores.impact_action_verbs, max: 20 },
                { label: 'Formatting', data: subScores.formatting_completeness, max: 20 },
                { label: 'Experience Depth', data: subScores.experience_depth, max: 30 }
              ].map((dim, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 font-semibold block">{dim.label}</span>
                  <div className="text-base font-bold text-slate-900 mt-1">
                    {dim.data?.score ?? 0} / {dim.max} <span className="text-xs text-slate-400 font-normal">pts</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${dim.data?.percentage ?? 75}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Fixes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-900 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Verified Candidate Strengths</span>
              </div>
              <ul className="space-y-1 text-xs text-emerald-950">
                {analysis.strengths?.map((s, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-emerald-500 font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-900 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Actionable Recommendations</span>
              </div>
              <ul className="space-y-1 text-xs text-amber-950">
                {analysis.improvements?.map((imp, idx) => (
                  <li key={idx} className="flex items-start space-x-1.5">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detected Skills Taxonomy */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Verified Technical Skills Inventory
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(analysis.skills || {}).flat().map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Top Job Recommendations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Top Semantic Job Matches & Target Roles
            </h3>
            <div className="space-y-2">
              {analysis.recommendations?.slice(0, 3).map((job, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-xs">{job.title}</span>
                    <span className="text-slate-500 text-[11px] block">{job.company} • {job.location}</span>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {job.match_percentage}% Match
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t border-slate-200 flex justify-between text-[10px] text-slate-400">
            <span>Generated by AI-Powered Resume Analyzer & Job Recommendation System</span>
            <span>FastAPI • Sentence-Transformers • React</span>
          </div>

        </div>

      </div>
    </div>
  );
}
