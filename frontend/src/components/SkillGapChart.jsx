import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { BarChart3 } from 'lucide-react';

export default function SkillGapChart({ analysis, recommendations = [] }) {
  if (!analysis) return null;

  const subScores = analysis.sub_scores || {};

  const dimensionData = [
    { name: 'Skill Match', score: subScores.skill_diversity?.score || 24, max: 30, pct: subScores.skill_diversity?.percentage || 80 },
    { name: 'Impact / Verbs', score: subScores.impact_action_verbs?.score || 17, max: 20, pct: subScores.impact_action_verbs?.percentage || 85 },
    { name: 'Formatting', score: subScores.formatting_completeness?.score || 18, max: 20, pct: subScores.formatting_completeness?.percentage || 90 },
    { name: 'Depth', score: subScores.experience_depth?.score || 25, max: 30, pct: subScores.experience_depth?.percentage || 83 },
  ];

  // Top job match distribution
  const jobMatchData = (recommendations.slice(0, 5) || []).map((job) => ({
    name: job.title.length > 18 ? job.title.substring(0, 16) + '...' : job.title,
    match: job.match_percentage,
    semantic: job.semantic_similarity,
  }));

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Visual Analytics
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">Resume Analytics & Match Benchmarks</h3>
        </div>
        <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
          <BarChart3 className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Core Resume Dimensions Bar Chart */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Core Dimensions Mastery (%)
          </h4>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dimensionData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(val) => [`${val}%`, 'Mastery']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Bar dataKey="pct" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Roles Compatibility */}
        <div>
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Top Job Roles Compatibility (%)
          </h4>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jobMatchData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} interval={0} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  formatter={(val) => [`${val}%`, 'Match Rate']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  itemStyle={{ color: '#34d399' }}
                />
                <Bar dataKey="match" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
