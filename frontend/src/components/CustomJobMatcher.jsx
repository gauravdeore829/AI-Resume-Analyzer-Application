import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight, Loader2, Copy, BookOpen } from 'lucide-react';
import api from '../services/api';

export default function CustomJobMatcher({ resumeAnalysis }) {
  const [jobDescription, setJobDescription] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [matchResult, setMatchResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const sampleJDs = [
    {
      title: 'Senior AI / NLP Engineer',
      text: `We are looking for a Senior AI & NLP Engineer to build cutting-edge Transformer models and vector search pipelines. 
Required Skills: Python, PyTorch, Transformers, NLP, Vector Databases, FastAPI, Docker, Git.
Nice to have: LangChain, Hugging Face, Kubernetes, MLOps, CI/CD.
Responsibilities: Design semantic search systems, fine-tune open-source LLMs, optimize inference latency with ONNX/FastAPI.`
    },
    {
      title: 'Staff Full-Stack Architect',
      text: `Seeking a Staff Full-Stack Engineer to lead frontend and backend cloud architecture.
Requirements: React, TypeScript, Python, FastAPI, PostgreSQL, AWS, Docker, Microservices, Redis, Tailwind CSS.
Responsibilities: Architect scalable distributed microservices, mentor junior engineers, build responsive web applications with 99.99% reliability.`
    },
    {
      title: 'DevOps & Cloud SRE Specialist',
      text: `Join us as a Senior Cloud Infrastructure & DevOps Engineer.
Required Skills: AWS, Kubernetes, Terraform, Docker, CI/CD, Linux, Prometheus, Grafana, Python.
Responsibilities: Manage multi-region EKS clusters, automate IaC with Terraform, build zero-downtime deployment pipelines.`
    }
  ];

  const handleMatch = async () => {
    if (!jobDescription.trim() || jobDescription.trim().length < 20) {
      setErrorMsg('Please enter a descriptive job description (at least 20 characters).');
      return;
    }

    setIsMatching(true);
    setErrorMsg(null);

    try {
      const response = await api.matchCustomJob({
        jobDescription,
        resumeId: resumeAnalysis?.id,
        resumeText: resumeAnalysis?.raw_text
      });

      setMatchResult(response.data);
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Failed to analyze job description.');
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-8">
      {/* Header */}
      <div className="pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Custom Job Description Matcher</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Paste any custom job posting from LinkedIn, Indeed, or company career sites to test your resume's fit in real-time.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Template Presets */}
      <div className="py-4 border-b border-slate-100">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
          Quick Test Templates:
        </span>
        <div className="flex flex-wrap gap-2">
          {sampleJDs.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => setJobDescription(sample.text)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>{sample.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Textarea */}
      <div className="pt-4 space-y-3">
        <textarea
          rows={5}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the target job description here (qualifications, responsibilities, tech stack)..."
          className="w-full p-4 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-slate-800"
        />

        {errorMsg && (
          <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleMatch}
            disabled={isMatching}
            className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition disabled:opacity-50"
          >
            {isMatching ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                <span>Computing Embeddings & Skill Gap...</span>
              </>
            ) : (
              <>
                <span>Run Instant Job Match</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Match Results Card */}
      {matchResult && (
        <div className="mt-6 pt-6 border-t border-slate-100 animate-in fade-in">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
            
            {/* Top Score Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Target Alignment Score
                </span>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-3xl font-extrabold text-slate-900">
                    {matchResult.match_percentage}%
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                    matchResult.match_percentage >= 75
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : matchResult.match_percentage >= 50
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-slate-200 text-slate-800 border-slate-300'
                  }`}>
                    {matchResult.match_percentage >= 75 ? 'Strong Match' : matchResult.match_percentage >= 50 ? 'Moderate Fit' : 'Skill Gap Detected'}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                <div>Semantic NLP Match: <span className="font-bold text-slate-800">{matchResult.semantic_similarity}%</span></div>
                <div>Keywords Analyzed: <span className="font-bold text-slate-800">{matchResult.detected_jd_skills?.length || 0} skills</span></div>
              </div>
            </div>

            {/* Matched vs Missing Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-slate-200">
              <div>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-800 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Your Matching Skills ({matchResult.matched_skills.length})</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {matchResult.matched_skills.length > 0 ? (
                    matchResult.matched_skills.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-md text-xs font-medium">
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">No direct skills matched</span>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-800 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Missing Target Keywords ({matchResult.missing_skills.length})</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {matchResult.missing_skills.length > 0 ? (
                    matchResult.missing_skills.map((s, i) => (
                      <span key={i} className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-medium">
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-600 font-semibold">Zero skill gaps detected!</span>
                  )}
                </div>
              </div>
            </div>

            {/* Tailoring Recommendations */}
            {matchResult.tailoring_tips?.length > 0 && (
              <div className="pt-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Resume Tailoring Suggestions:
                </span>
                <ul className="space-y-1.5">
                  {matchResult.tailoring_tips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
