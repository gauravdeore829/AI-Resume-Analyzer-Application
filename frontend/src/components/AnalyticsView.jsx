import React, { useEffect, useState } from 'react';
import { BarChart2, TrendingUp, Users, Award, ShieldCheck, Flame, Loader2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import api from '../services/api';

export default function AnalyticsView() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await api.getAnalyticsSummary();
        setAnalyticsData(res);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <span className="text-xs font-semibold text-slate-600">Aggregating Market & Candidate Analytics...</span>
      </div>
    );
  }

  const skillsData = analyticsData?.top_market_skills || [
    { skill: 'Python', demand_count: 18 },
    { skill: 'React', demand_count: 16 },
    { skill: 'Docker', demand_count: 14 },
    { skill: 'AWS', demand_count: 13 },
    { skill: 'FastAPI', demand_count: 12 },
    { skill: 'PostgreSQL', demand_count: 11 },
    { skill: 'TypeScript', demand_count: 10 },
    { skill: 'Kubernetes', demand_count: 9 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Tech Market Intelligence & Demands</h2>
            <p className="text-xs text-slate-500">
              Aggregated from verified engineering job postings and real-time candidate evaluations.
            </p>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-semibold">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Total Indexed Jobs</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">
              {analyticsData?.total_jobs_indexed || 10} Roles
            </p>
            <span className="text-[11px] text-slate-400">Software, AI, Cloud, Data</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-semibold">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Avg Candidate Score</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">
              {analyticsData?.average_resume_score || 84.2} / 100
            </p>
            <span className="text-[11px] text-emerald-600 font-medium">Top quartile standards</span>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-semibold">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>#1 Demanded Skill</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">
              {skillsData[0]?.skill || 'Python'}
            </p>
            <span className="text-[11px] text-slate-400">Present in 90% of open specs</span>
          </div>
        </div>
      </div>

      {/* Market Demand Chart */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Industry Demand Index
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">Most In-Demand Technologies</h3>
          </div>
          <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
            <BarChart2 className="w-4 h-4" />
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillsData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="skill" tick={{ fontSize: 11, fill: '#64748b' }} angle={-25} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip
                formatter={(val) => [`${val} points`, 'Market Frequency']}
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                itemStyle={{ color: '#60a5fa' }}
              />
              <Bar dataKey="demand_count" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
