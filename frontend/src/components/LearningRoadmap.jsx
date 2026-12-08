import React, { useState, useEffect } from 'react';
import { Compass, BookOpen, ExternalLink, Calendar, CheckSquare, Code2, Award, Loader2, Sparkles } from 'lucide-react';
import api from '../services/api';

export default function LearningRoadmap({ resumeAnalysis }) {
  const [roadmapData, setRoadmapData] = useState(null);
  const [selectedSkillIndex, setSelectedSkillIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Collect missing skills across all top job recommendations
  const allMissingSkills = [];
  (resumeAnalysis?.recommendations || []).forEach((rec) => {
    (rec.missing_skills || []).forEach((s) => {
      if (!allMissingSkills.includes(s)) {
        allMissingSkills.push(s);
      }
    });
  });

  const skillsToAddress = allMissingSkills.length > 0
    ? allMissingSkills.slice(0, 5)
    : ['Kubernetes', 'Docker', 'AWS', 'PyTorch', 'Redis'];

  const targetRole = resumeAnalysis?.recommendations?.[0]?.title || 'Senior Software Engineer';

  const fetchRoadmap = async () => {
    setIsLoading(true);
    try {
      const res = await api.getUpskillRoadmap({
        missing_skills: skillsToAddress,
        targetRole: targetRole
      });
      setRoadmapData(res.data);
    } catch (err) {
      console.error('Failed to load roadmap:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, [resumeAnalysis]);

  const activePlan = roadmapData?.roadmap_plans?.[selectedSkillIndex] || roadmapData?.roadmap_plans?.[0];

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Personalized Skill Gap Learning Roadmap</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Structured, week-by-week technical curricula designed to bridge missing skills for target roles.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
              Target: <span className="font-bold text-slate-900">{targetRole}</span>
            </span>
          </div>
        </div>

        {/* Skill Selector Tabs */}
        {roadmapData?.roadmap_plans?.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
              Select Missing Skill to Inspect Roadmap:
            </span>
            <div className="flex flex-wrap gap-2">
              {roadmapData.roadmap_plans.map((plan, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSkillIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedSkillIndex === idx
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {plan.skill_name || plan.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Roadmap Display */}
      {isLoading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
          <span className="text-xs font-semibold text-slate-600">Curating Learning Path & Documentation...</span>
        </div>
      ) : activePlan ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6 animate-in fade-in">
          {/* Plan Meta Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900">{activePlan.title}</h3>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {activePlan.category}
                </span>
              </div>
              <div className="flex items-center space-x-3 mt-1.5 text-xs text-slate-500 font-medium">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Estimated Time: {activePlan.estimated_hours}</span>
                </span>
                <span>•</span>
                <span>Prerequisites: {activePlan.prerequisites?.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Week-by-Week Timeline Milestones */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center space-x-1.5">
              <CheckSquare className="w-4 h-4 text-emerald-600" />
              <span>Step-by-Step Curriculum Timeline</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activePlan.milestones?.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{m.week}</span>
                  </div>
                  <p className="text-xs text-slate-700 pl-8 leading-relaxed">
                    {m.topic}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Curated Resources Grid */}
          <div>
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>Curated Documentation & Free Video Courses</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {activePlan.curated_resources?.map((r, rIdx) => (
                <a
                  key={rIdx}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-xs transition bg-white flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 inline-block mb-1.5">
                      {r.type}
                    </span>
                    <h5 className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition line-clamp-2">
                      {r.title}
                    </h5>
                  </div>
                  <div className="mt-3 flex items-center space-x-1 text-[11px] text-blue-600 font-medium">
                    <span>Open Resource</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Portfolio Proof Project */}
          {activePlan.portfolio_project && (
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <div className="flex items-center space-x-2 text-emerald-900 text-xs font-bold mb-1.5">
                <Code2 className="w-4 h-4 text-emerald-600" />
                <span>Recommended Portfolio Project (Proof of Competence for Recruiters):</span>
              </div>
              <p className="text-xs text-emerald-950 leading-relaxed font-mono">
                {activePlan.portfolio_project}
              </p>
            </div>
          )}
        </div>
      ) : null}

      {/* Recommended Strategy Footer */}
      {roadmapData?.recommended_strategy && (
        <div className="p-4 rounded-xl bg-slate-900 text-white shadow-xs">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-2">
            Upskilling Success Strategy:
          </span>
          <ul className="space-y-1 text-xs text-slate-300">
            {roadmapData.recommended_strategy.map((s, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
