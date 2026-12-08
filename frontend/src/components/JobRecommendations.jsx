import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, CheckCircle, AlertCircle, ArrowUpRight, Search, Filter, ChevronRight, X } from 'lucide-react';

export default function JobRecommendations({ recommendations = [], onSelectJob }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFit, setFilterFit] = useState('all');
  const [activeModalJob, setActiveModalJob] = useState(null);

  const filteredJobs = recommendations.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;
    if (filterFit === 'high') return job.match_percentage >= 75;
    if (filterFit === 'moderate') return job.match_percentage >= 50 && job.match_percentage < 75;
    return true;
  });

  const getBadgeStyle = (pct) => {
    if (pct >= 75) {
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        label: 'High Match'
      };
    }
    if (pct >= 50) {
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
        label: 'Moderate Match'
      };
    }
    return {
      bg: 'bg-slate-50 text-slate-700 border-slate-200',
      dot: 'bg-slate-400',
      label: 'Growth Fit'
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">AI Job Matches & Skill Gap Analysis</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked by semantic vector similarity (`all-MiniLM-L6-v2`) and taxonomy skill coverage.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roles or companies..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg w-full sm:w-auto">
              <button
                onClick={() => setFilterFit('all')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  filterFit === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({recommendations.length})
              </button>
              <button
                onClick={() => setFilterFit('high')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  filterFit === 'high' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                High Match (75%+)
              </button>
              <button
                onClick={() => setFilterFit('moderate')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  filterFit === 'moderate' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Moderate
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Job Cards Grid */}
      {filteredJobs.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-700">No matching jobs found</p>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your search terms or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {filteredJobs.map((job) => {
            const badge = getBadgeStyle(job.match_percentage);

            return (
              <div
                key={job.job_id}
                className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                      <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.bg}`}>
                        <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
                        <span>{job.match_percentage}% Match</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-slate-600 font-medium">
                      <span className="font-semibold text-slate-800">{job.company}</span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{job.location}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                        <span>{job.salary_range}</span>
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{job.experience_level}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveModalJob(job)}
                    className="self-start lg:self-auto inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition"
                  >
                    <span>Inspect Requirements</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                {/* Skill Gap Visualizer */}
                <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Matched Skills */}
                  <div>
                    <div className="flex items-center space-x-1.5 mb-2 text-xs font-semibold text-emerald-800">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Matched Skills ({job.matched_skills.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {job.matched_skills.length > 0 ? (
                        job.matched_skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">No primary skills matched</span>
                      )}
                    </div>
                  </div>

                  {/* Missing Skills */}
                  <div>
                    <div className="flex items-center space-x-1.5 mb-2 text-xs font-semibold text-amber-800">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Missing / Upskill Focus ({job.missing_skills.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {job.missing_skills.length > 0 ? (
                        job.missing_skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-emerald-600 font-medium">All target skills present!</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Gap Advice Footer */}
                {job.gap_advice && (
                  <div className="mt-2 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="italic">{job.gap_advice}</span>
                    <span className="font-medium text-slate-700 hidden sm:inline">
                      Semantic NLP Fit: {job.semantic_similarity}%
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Job Details & Responsibilities */}
      {activeModalJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-slate-200 animate-in fade-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{activeModalJob.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{activeModalJob.company} • {activeModalJob.location}</p>
              </div>
              <button
                onClick={() => setActiveModalJob(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-2">Role Overview</h4>
                <p className="bg-slate-50 p-3 rounded-lg border border-slate-100">{activeModalJob.description}</p>
              </div>

              {activeModalJob.responsibilities?.length > 0 && (
                <div>
                  <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-2">Key Responsibilities</h4>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {activeModalJob.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-2">Skills Analysis</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-100">
                    <span className="font-bold text-emerald-800 block mb-1">You Have:</span>
                    <div className="flex flex-wrap gap-1">
                      {activeModalJob.matched_skills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-medium text-[11px]">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-100">
                    <span className="font-bold text-amber-800 block mb-1">Recommended Upskill:</span>
                    <div className="flex flex-wrap gap-1">
                      {activeModalJob.missing_skills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-medium text-[11px]">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveModalJob(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
