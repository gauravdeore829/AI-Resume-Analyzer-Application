import React, { useState } from 'react';
import { Tag, Code2, Layout, Cloud, Database, Cpu, Wrench, Users } from 'lucide-react';

export default function ExtractedSkills({ skills = {} }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categoryMeta = {
    languages: { label: 'Languages', icon: Code2, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    frameworks: { label: 'Frameworks & Libs', icon: Layout, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    cloud_devops: { label: 'Cloud & DevOps', icon: Cloud, color: 'bg-sky-50 text-sky-700 border-sky-200' },
    databases: { label: 'Databases', icon: Database, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    ai_data: { label: 'AI & Data Science', icon: Cpu, color: 'bg-purple-50 text-purple-700 border-purple-200' },
    tools: { label: 'Developer Tools', icon: Wrench, color: 'bg-slate-100 text-slate-700 border-slate-200' },
    soft_skills: { label: 'Soft Skills & Org', icon: Users, color: 'bg-amber-50 text-amber-700 border-amber-200' },
  };

  const totalSkillsCount = Object.values(skills).reduce((acc, curr) => acc + (curr?.length || 0), 0);

  const categories = Object.keys(categoryMeta).filter((cat) => (skills[cat] && skills[cat].length > 0));

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Skills Taxonomy
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">Detected Skills & Technologies</h2>
          <p className="text-sm text-slate-500 mt-1">
            Normalized across 300+ technology classifications and industry taxonomy.
          </p>
        </div>

        <div className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-semibold flex items-center space-x-1.5">
          <Tag className="w-3.5 h-3.5 text-slate-500" />
          <span>{totalSkillsCount} Skills Verified</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5 py-4 border-b border-slate-100">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1 rounded-md text-xs font-medium transition ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All Skills ({totalSkillsCount})
        </button>

        {categories.map((catKey) => {
          const meta = categoryMeta[catKey];
          const count = skills[catKey]?.length || 0;
          return (
            <button
              key={catKey}
              onClick={() => setSelectedCategory(catKey)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                selectedCategory === catKey
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {meta.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Skill Badges Display */}
      <div className="pt-5 space-y-5">
        {selectedCategory === 'all' ? (
          categories.map((catKey) => {
            const meta = categoryMeta[catKey];
            const items = skills[catKey] || [];
            if (items.length === 0) return null;
            const Icon = meta.icon;

            return (
              <div key={catKey}>
                <div className="flex items-center space-x-2 mb-2.5">
                  <Icon className="w-4 h-4 text-slate-500" />
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {meta.label}
                  </h4>
                  <span className="text-[11px] text-slate-400">({items.length})</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${meta.color} shadow-2xs`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div>
            <div className="flex flex-wrap gap-2">
              {(skills[selectedCategory] || []).map((skill, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium border ${categoryMeta[selectedCategory]?.color || 'bg-slate-100 text-slate-700 border-slate-200'}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
