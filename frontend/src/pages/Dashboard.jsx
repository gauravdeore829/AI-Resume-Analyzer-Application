import React from 'react';
import FileUpload from '../components/FileUpload';
import ScoreCard from '../components/ScoreCard';
import ExecutiveSummary from '../components/ExecutiveSummary';
import ExtractedSkills from '../components/ExtractedSkills';
import SkillGapChart from '../components/SkillGapChart';
import { 
  ArrowRight, Sparkles, CheckCircle2, ChevronRight, Briefcase, 
  Wand2, MessageSquare, Compass, FileText, Printer, Users
} from 'lucide-react';

export default function Dashboard({
  resumeAnalysis,
  isLoading,
  onUploadFile,
  onLoadSample,
  onReset,
  setActiveTab,
  onOpenPrintReport
}) {
  return (
    <div className="space-y-8 animate-in fade-in">
      
      {/* Upload Zone */}
      <FileUpload
        onUploadSuccess={onUploadFile}
        onLoadSample={onLoadSample}
        isLoading={isLoading}
        currentFileName={resumeAnalysis?.filename}
        onReset={onReset}
      />

      {resumeAnalysis ? (
        <>
          {/* Candidate Profile Summary */}
          <ExecutiveSummary analysis={resumeAnalysis} />

          {/* 100-Point Resume Quality ScoreCard */}
          <ScoreCard 
            analysis={resumeAnalysis} 
            onOpenPrintReport={onOpenPrintReport}
            onNavigateTab={setActiveTab}
          />

          {/* AI Career Acceleration Suite Quick Access Grid */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  AI Career Acceleration Ecosystem
                </span>
                <h3 className="text-base font-bold text-slate-900">Interactive Career Tools</h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                100% Production Ready
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Bullet Rewriter Card */}
              <div 
                onClick={() => setActiveTab('bullet-optimizer')}
                className="p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-xs transition cursor-pointer bg-slate-50/60 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                    <Wand2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition">
                    AI Bullet Rewriter
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Transform weak resume points into Google's high-impact XYZ formula with power verbs.
                  </p>
                </div>
                <div className="mt-4 flex items-center space-x-1 text-xs font-bold text-blue-600">
                  <span>Rewrite Bullets</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Interview Prep Card */}
              <div 
                onClick={() => setActiveTab('interview-prep')}
                className="p-4 rounded-xl border border-slate-200 hover:border-purple-500 hover:shadow-xs transition cursor-pointer bg-slate-50/60 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-purple-600 transition">
                    AI Interview Prep
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Personalized technical, system design, and STAR behavioral mock questions.
                  </p>
                </div>
                <div className="mt-4 flex items-center space-x-1 text-xs font-bold text-purple-600">
                  <span>Start Mock Prep</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Learning Roadmap Card */}
              <div 
                onClick={() => setActiveTab('roadmap')}
                className="p-4 rounded-xl border border-slate-200 hover:border-emerald-500 hover:shadow-xs transition cursor-pointer bg-slate-50/60 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition">
                    Skill Gap Roadmap
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    Step-by-step curricula, curated courses, and portfolio project guides for missing skills.
                  </p>
                </div>
                <div className="mt-4 flex items-center space-x-1 text-xs font-bold text-emerald-600">
                  <span>View Curricula</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Cover Letter Card */}
              <div 
                onClick={() => setActiveTab('cover-letter')}
                className="p-4 rounded-xl border border-slate-200 hover:border-amber-500 hover:shadow-xs transition cursor-pointer bg-slate-50/60 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-700 transition">
                    Tailored Cover Letter
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    1-Click customized cover letter with matched technical metrics and tone selection.
                  </p>
                </div>
                <div className="mt-4 flex items-center space-x-1 text-xs font-bold text-amber-700">
                  <span>Draft Letter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

            </div>
          </div>

          {/* Categorized Skills Taxonomy */}
          <ExtractedSkills skills={resumeAnalysis.skills} />

          {/* Visual Analytics & Dimensional Benchmarks */}
          <SkillGapChart
            analysis={resumeAnalysis}
            recommendations={resumeAnalysis.recommendations}
          />

          {/* Quick Recommendations Teaser Card */}
          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold">Top Matched Engineering Roles Available</h3>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                We've matched your extracted profile against our active job index with deep skill gap analysis.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('jobs')}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition shadow-sm"
            >
              <span>Explore All Recommendations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        /* Empty State / Welcome Splash */
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center shadow-xs">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Ready to Analyze Your Resume</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Upload any PDF resume or test immediately using our preloaded sample profile to view real-time ATS scoring, NLP skill extraction, and semantic job matching.
            </p>
            <button
              onClick={onLoadSample}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-xs font-bold transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Load Sample Candidate (Alex Morgan)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
