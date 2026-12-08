import React from 'react';
import { User, Mail, Phone, ExternalLink, GraduationCap, Clock, Award, CheckCircle } from 'lucide-react';

export default function ExecutiveSummary({ analysis }) {
  if (!analysis) return null;

  const {
    candidate_name = 'Candidate',
    candidate_email,
    candidate_phone,
    candidate_links = {},
    education = [],
    experience = [],
    impact_analysis = {},
    word_count = 0,
    page_count = 1
  } = analysis;

  const expData = experience[0] || {};
  const estimatedYears = expData.estimated_years || 2;
  const primaryRole = expData.detected_roles?.[0] || 'Software Engineer';
  const highlights = expData.sample_highlights || [];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">
      {/* Header Profile Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xl">
            {candidate_name.charAt(0) || 'U'}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold text-slate-900">{candidate_name}</h1>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                {primaryRole}
              </span>
            </div>
            
            {/* Contact details */}
            <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-500">
              {candidate_email && (
                <div className="flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <a href={`mailto:${candidate_email}`} className="hover:text-blue-600 transition">
                    {candidate_email}
                  </a>
                </div>
              )}
              {candidate_phone && (
                <div className="flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{candidate_phone}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Links (LinkedIn, GitHub, Portfolio) */}
        <div className="flex flex-wrap items-center gap-2">
          {candidate_links.linkedin && (
            <a
              href={`https://${candidate_links.linkedin.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          )}
          {candidate_links.github && (
            <a
              href={`https://${candidate_links.github.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          )}
          {candidate_links.portfolio && (
            <a
              href={`https://${candidate_links.portfolio.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition"
            >
              <span>Portfolio</span>
              <ExternalLink className="w-3 h-3 text-blue-400" />
            </a>
          )}
        </div>
      </div>

      {/* Profile Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-slate-100">
        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center space-x-2 text-slate-500 text-xs font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Experience</span>
          </div>
          <p className="text-base font-bold text-slate-900 mt-1">~{estimatedYears}+ Years</p>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center space-x-2 text-slate-500 text-xs font-medium">
            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
            <span>Education</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-1 truncate" title={education[0]?.institution || 'Higher Degree'}>
            {education[0]?.degree || 'Degree Completed'}
          </p>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center space-x-2 text-slate-500 text-xs font-medium">
            <Award className="w-3.5 h-3.5 text-slate-400" />
            <span>Power Verbs</span>
          </div>
          <p className="text-base font-bold text-slate-900 mt-1">
            {impact_analysis.action_verbs_count || 0} Verbs
          </p>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center space-x-2 text-slate-500 text-xs font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>Quantified Metrics</span>
          </div>
          <p className="text-base font-bold text-slate-900 mt-1">
            {impact_analysis.quantitative_metrics_count || 0} Data Points
          </p>
        </div>
      </div>

      {/* Key Highlights Bullet Section */}
      {highlights.length > 0 && (
        <div className="mt-4 pt-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Key Extracted Responsibilities & Impact
          </h4>
          <div className="space-y-2">
            {highlights.map((h, i) => (
              <div key={i} className="text-xs text-slate-700 bg-slate-50/70 p-2.5 rounded border border-slate-100 flex items-start space-x-2">
                <span className="text-blue-500 font-bold">•</span>
                <span className="leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
