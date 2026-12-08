import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, CheckCircle, Lightbulb, Shield, Code, Cpu, MessageSquare, Loader2, RefreshCw } from 'lucide-react';
import api from '../services/api';

export default function InterviewPrep({ resumeAnalysis }) {
  const [targetRole, setTargetRole] = useState(
    resumeAnalysis?.experience?.[0]?.detected_roles?.[0] || 'Senior Full-Stack Engineer'
  );
  const [kitData, setKitData] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [openQuestionIndex, setOpenQuestionIndex] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Extract missing skills from top recommended job if available
  const topJob = resumeAnalysis?.recommendations?.[0];
  const missingSkills = topJob?.missing_skills || ['Kubernetes', 'AWS', 'Docker', 'Redis'];

  const fetchInterviewKit = async (role = targetRole) => {
    setIsLoading(true);
    try {
      const res = await api.getInterviewPrep({
        resumeId: resumeAnalysis?.id,
        targetRole: role,
        candidateSkills: resumeAnalysis?.skills,
        missingSkills: missingSkills
      });
      setKitData(res.data);
    } catch (err) {
      console.error('Failed to load interview kit:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviewKit();
  }, [resumeAnalysis]);

  const toggleAccordion = (index) => {
    setOpenQuestionIndex(openQuestionIndex === index ? null : index);
  };

  const allQuestions = kitData
    ? [
        ...(kitData.technical_questions || []),
        ...(kitData.system_design_questions || []),
        ...(kitData.behavioral_questions || [])
      ]
    : [];

  const filteredQuestions = allQuestions.filter((q) => {
    if (activeCategory === 'all') return true;
    return q.category.toLowerCase().includes(activeCategory.toLowerCase());
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">AI Mock Interview Preparation Assistant</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Targeted technical, system design, and behavioral questions generated directly from your resume profile and skill gaps.
              </p>
            </div>
          </div>

          <button
            onClick={() => fetchInterviewKit(targetRole)}
            disabled={isLoading}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Regenerate Questions</span>
          </button>
        </div>

        {/* Category Filters & Question Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `All Questions (${allQuestions.length})` },
              { id: 'technical', label: `Technical Deep-Dive (${kitData?.technical_questions?.length || 0})` },
              { id: 'system design', label: `System Design (${kitData?.system_design_questions?.length || 0})` },
              { id: 'behavioral', label: `Behavioral & STAR (${kitData?.behavioral_questions?.length || 0})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  activeCategory === tab.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-medium">
            Role: <span className="font-bold text-slate-700">{targetRole}</span>
          </span>
        </div>
      </div>

      {/* Main Questions Accordion */}
      {isLoading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
          <span className="text-xs font-semibold text-slate-600">Generating Personalized Mock Interview Kit...</span>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredQuestions.map((q, idx) => {
            const isOpen = openQuestionIndex === idx;

            const categoryBadge =
              q.category === 'Technical'
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : q.category === 'System Design'
                ? 'bg-purple-50 text-purple-700 border-purple-200'
                : 'bg-amber-50 text-amber-800 border-amber-200';

            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 shadow-2xs hover:border-slate-300 transition overflow-hidden"
              >
                {/* Question Header Accordion Trigger */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 focus:outline-none"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${categoryBadge}`}>
                        {q.category}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400">
                        {q.difficulty} Level
                      </span>
                      {q.source && (
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                          {q.source}
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {q.question}
                    </h3>
                  </div>

                  <div className="p-1 rounded-md bg-slate-100 text-slate-500 flex-shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Collapsible Answer & Talking Points */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4 bg-slate-50/50 animate-in fade-in">
                    {/* Tested Concepts */}
                    {q.concepts_tested?.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-slate-500 uppercase mr-1">Skills Evaluated:</span>
                        {q.concepts_tested.map((concept, cIdx) => (
                          <span
                            key={cIdx}
                            className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-700"
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Model Answer */}
                    <div className="p-4 bg-white rounded-xl border border-slate-200">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800 mb-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Recommended Model Answer (How to frame response):</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        {q.model_answer}
                      </p>
                    </div>

                    {/* Key Talking Points */}
                    {q.talking_points?.length > 0 && (
                      <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-100">
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-900 mb-1.5">
                          <Lightbulb className="w-4 h-4 text-amber-600" />
                          <span>Key Talking Points to Mention:</span>
                        </div>
                        <ul className="space-y-1">
                          {q.talking_points.map((point, pIdx) => (
                            <li key={pIdx} className="text-xs text-amber-950 flex items-start space-x-1.5">
                              <span className="text-amber-500 font-bold">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* General Interview Tips Banner */}
      {kitData?.interview_tips && (
        <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Shield className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Executive Interview Strategy & Rules</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
            {kitData.interview_tips.map((tip, idx) => (
              <div key={idx} className="flex items-start space-x-2 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                <span className="text-purple-400 font-bold">•</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
