import React from 'react';
import { Award, CheckCircle2, AlertTriangle, Layers, Zap, FileText, Briefcase } from 'lucide-react';

export default function ScoreCard({ analysis, onOpenPrintReport, onNavigateTab }) {
  if (!analysis) return null;

  const {
    overall_score = 0,
    grade = 'B',
    sub_scores = {},
    strengths = [],
    improvements = []
  } = analysis;

  // Map subscores
  const scoreDimensions = [
    {
      key: 'skill_diversity',
      name: 'Skill Match & Diversity',
      max: 30,
      icon: Layers,
      data: sub_scores.skill_diversity || { score: 24, max: 30, percentage: 80 }
    },
    {
      key: 'experience_depth',
      name: 'Project & Experience Depth',
      max: 30,
      icon: Briefcase,
      data: sub_scores.experience_depth || { score: 25, max: 30, percentage: 83 }
    },
    {
      key: 'impact_action_verbs',
      name: 'Action Verbs & Impact',
      max: 20,
      icon: Zap,
      data: sub_scores.impact_action_verbs || { score: 17, max: 20, percentage: 85 }
    },
    {
      key: 'formatting_completeness',
      name: 'Formatting & Completeness',
      max: 20,
      icon: FileText,
      data: sub_scores.formatting_completeness || { score: 18, max: 20, percentage: 90 }
    }
  ];

  // Helper for radial stroke dash calculation
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overall_score / 100) * circumference;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600 stroke-emerald-600 bg-emerald-50 text-emerald-700 border-emerald-200';
    if (score >= 65) return 'text-blue-600 stroke-blue-600 bg-blue-50 text-blue-700 border-blue-200';
    return 'text-amber-600 stroke-amber-600 bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Executive Assessment
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">Resume Quality Score</h2>
          <p className="text-sm text-slate-500 mt-1">
            Calculated across structural ATS compatibility, semantic depth, and quantified achievements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto justify-end">
          {onOpenPrintReport && (
            <button
              onClick={onOpenPrintReport}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
            >
              Export Full Report
            </button>
          )}
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 text-white flex items-center space-x-2">
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-medium text-slate-300">Grade</span>
            <span className="text-base font-bold text-white">{grade}</span>
          </div>
        </div>
      </div>

      {/* Main Score Metrics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-6 items-center">
        
        {/* Radial Score Gauge */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 bg-slate-50/70 rounded-xl border border-slate-100">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
              {/* Background circle */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="stroke-slate-200"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Progress circle */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                className="transition-all duration-1000 ease-out"
                stroke={overall_score >= 80 ? '#10b981' : overall_score >= 65 ? '#2563eb' : '#f59e0b'}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            {/* Centered Score Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {overall_score}
              </span>
              <span className="text-[11px] uppercase font-semibold text-slate-400 tracking-wider">
                out of 100
              </span>
            </div>
          </div>

          <div className="mt-3 text-center">
            <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${getScoreColor(overall_score)}`}>
              {overall_score >= 80 ? 'ATS Ready & Competitive' : overall_score >= 65 ? 'Solid - Minor Improvements' : 'Needs Optimization'}
            </span>
          </div>
        </div>

        {/* 4 Dimension Breakdown Bars */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {scoreDimensions.map((dim) => {
            const Icon = dim.icon;
            const scoreVal = dim.data?.score ?? 0;
            const maxVal = dim.data?.max ?? dim.max;
            const percentage = dim.data?.percentage ?? Math.round((scoreVal / maxVal) * 100);

            return (
              <div key={dim.key} className="p-3.5 bg-slate-50/50 rounded-lg border border-slate-200/80">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-md bg-white border border-slate-200 text-slate-700">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{dim.name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    {scoreVal} / {maxVal} <span className="text-[10px] text-slate-400 font-normal">pts</span>
                  </span>
                </div>

                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      percentage >= 80 ? 'bg-emerald-500' : percentage >= 60 ? 'bg-blue-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400 font-medium">
                  <span>{percentage}% mastery</span>
                  <span>Target: 85%+</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Strengths & Improvements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
        
        {/* Identified Strengths */}
        <div className="p-4 rounded-lg bg-emerald-50/50 border border-emerald-100">
          <div className="flex items-center space-x-2 mb-2 text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Candidate Strengths</h4>
          </div>
          <ul className="space-y-1.5">
            {strengths.length > 0 ? (
              strengths.map((str, idx) => (
                <li key={idx} className="text-xs text-emerald-950 flex items-start space-x-2 leading-relaxed">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))
            ) : (
              <li className="text-xs text-slate-500">No major strengths highlighted.</li>
            )}
          </ul>
        </div>

        {/* Actionable Improvements */}
        <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-100">
          <div className="flex items-center space-x-2 mb-2 text-amber-800">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Actionable Improvements</h4>
          </div>
          <ul className="space-y-1.5">
            {improvements.length > 0 ? (
              improvements.map((imp, idx) => (
                <li key={idx} className="text-xs text-amber-950 flex items-start space-x-2 leading-relaxed">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{imp}</span>
                </li>
              ))
            ) : (
              <li className="text-xs text-slate-500">No critical fixes needed. Resume looks excellent.</li>
            )}
          </ul>
        </div>

      </div>

    </div>
  );
}
