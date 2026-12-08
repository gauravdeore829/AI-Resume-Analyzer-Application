import React, { useState, useEffect } from 'react';
import { Users, UploadCloud, Search, Award, CheckCircle, AlertTriangle, ArrowUpDown, ChevronRight, X, Sparkles, Loader2, GitCompare } from 'lucide-react';
import api from '../services/api';

export default function RecruiterPortal() {
  const [jobDescription, setJobDescription] = useState(
    "Senior Full-Stack Cloud Engineer with strong experience in React, TypeScript, Python FastAPI, PostgreSQL, Docker, and AWS microservices."
  );
  const [leaderboardData, setLeaderboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const sampleJDPresets = [
    { title: "Senior Full-Stack Cloud Engineer", text: "Senior Full-Stack Engineer with React, TypeScript, Python, FastAPI, PostgreSQL, Docker, AWS, and Redis microservices." },
    { title: "AI / Machine Learning Engineer", text: "AI / ML Engineer with PyTorch, NLP, Transformers, Vector Databases, LangChain, Scikit-Learn, and low-latency FastAPI inference." },
    { title: "DevOps & Cloud Architect", text: "DevOps Architect with AWS, Kubernetes, Terraform, Docker, CI/CD, Prometheus, Grafana, and Linux automation." }
  ];

  const handleScreen = async (jd = jobDescription) => {
    if (!jd.trim()) return;
    setIsLoading(true);
    try {
      const res = await api.screenCandidatesBatch(jd);
      setLeaderboardData(res.data);
    } catch (err) {
      console.error('Failed to screen candidates:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleScreen();
  }, []);

  const toggleCompare = (candidate) => {
    if (compareList.find((c) => c.candidate_id === candidate.candidate_id)) {
      setCompareList(compareList.filter((c) => c.candidate_id !== candidate.candidate_id));
    } else {
      if (compareList.length >= 3) {
        alert("You can compare up to 3 candidates at once.");
        return;
      }
      setCompareList([...compareList, candidate]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header & JD Input */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-slate-900 text-white">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-slate-900">Recruiter Batch Screening & Leaderboard</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  Enterprise HR Mode
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Screen, rank, and compare candidate talent pools against target job requisitions using semantic vector similarity.
              </p>
            </div>
          </div>

          {compareList.length > 0 && (
            <button
              onClick={() => setShowCompareModal(true)}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-sm transition"
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Compare Selected ({compareList.length})</span>
            </button>
          )}
        </div>

        {/* Preset Buttons */}
        <div className="mt-4 pt-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Target Requisition Presets:
          </span>
          <div className="flex flex-wrap gap-2">
            {sampleJDPresets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setJobDescription(preset.text);
                  handleScreen(preset.text);
                }}
                className="text-xs px-3 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 font-medium transition"
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea */}
        <div className="mt-4 space-y-3">
          <textarea
            rows={3}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste target job specification or qualifications here..."
            className="w-full p-3.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
          />

          <div className="flex justify-end">
            <button
              onClick={() => handleScreen()}
              disabled={isLoading || !jobDescription.trim()}
              className="inline-flex items-center space-x-2 px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg shadow-sm transition disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                  <span>Ranking Candidate Pool...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span>Run Batch Screening</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Ranked Candidate Leaderboard */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Screened Candidate Rankings</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ranked descending by hybrid semantic alignment and required tech-stack coverage.
            </p>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full">
            {leaderboardData?.total_candidates_screened || 0} Candidates Evaluated
          </span>
        </div>

        {isLoading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            <span className="text-xs font-medium text-slate-600">Computing Cross-Candidate Similarity Matrix...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-y border-slate-200">
                <tr>
                  <th className="py-3 px-4">Rank / Candidate</th>
                  <th className="py-3 px-4">Current Role</th>
                  <th className="py-3 px-4">Match %</th>
                  <th className="py-3 px-4">Quality Score</th>
                  <th className="py-3 px-4">Matched Skills</th>
                  <th className="py-3 px-4">Missing Skills</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaderboardData?.leaderboard?.map((cand, idx) => {
                  const isChecked = !!compareList.find((c) => c.candidate_id === cand.candidate_id);

                  return (
                    <tr key={cand.candidate_id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                            idx === 0
                              ? 'bg-amber-100 text-amber-800 border border-amber-300'
                              : idx === 1
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            #{idx + 1}
                          </span>
                          <div>
                            <span className="font-bold text-slate-900 block">{cand.name}</span>
                            <span className="text-[11px] text-slate-400">{cand.email}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        {cand.role_title}
                        <span className="text-[10px] text-slate-400 block">{cand.experience_years}+ Yrs Exp</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          cand.match_percentage >= 75
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : cand.match_percentage >= 50
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}>
                          {cand.match_percentage}%
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {cand.quality_score}/100
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {cand.matched_skills?.slice(0, 4).map((s, sIdx) => (
                            <span key={sIdx} className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[10px] font-medium border border-emerald-100">
                              {s}
                            </span>
                          ))}
                          {cand.matched_skills?.length > 4 && (
                            <span className="text-[10px] text-slate-400">+{cand.matched_skills.length - 4} more</span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {cand.missing_skills?.slice(0, 3).map((s, sIdx) => (
                            <span key={sIdx} className="px-1.5 py-0.5 bg-amber-50 text-amber-800 rounded text-[10px] font-medium border border-amber-100">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => toggleCompare(cand)}
                            className={`px-2.5 py-1 rounded text-[11px] font-medium border transition ${
                              isChecked
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {isChecked ? 'Selected' : 'Compare'}
                          </button>

                          <button
                            onClick={() => setSelectedCandidate(cand)}
                            className="p-1 rounded text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                            title="Inspect Profile"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Candidate Profile Details Drawer / Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-slate-200 animate-in fade-in">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedCandidate.name}</h3>
                <p className="text-xs text-slate-500">{selectedCandidate.role_title} • {selectedCandidate.experience_years}+ Yrs Experience</p>
              </div>
              <button
                onClick={() => setSelectedCandidate(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 leading-relaxed">
              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <span className="font-semibold text-slate-500 block">Match Score:</span>
                  <span className="text-base font-extrabold text-slate-900">{selectedCandidate.match_percentage}%</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-500 block">Education:</span>
                  <span className="text-xs font-bold text-slate-800">{selectedCandidate.education}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-2">Key Accomplishments</h4>
                <ul className="space-y-1.5 list-disc pl-4">
                  {selectedCandidate.highlights?.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-[11px] tracking-wider mb-2">Skills Inventory</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.all_candidate_skills?.map((sk, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-800 rounded font-medium text-[11px]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedCandidate(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[85vh] flex flex-col border border-slate-200 animate-in fade-in">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Candidate Side-by-Side Comparison Matrix</h3>
                <p className="text-xs text-slate-500">Evaluating technical alignment against target job requisition.</p>
              </div>
              <button
                onClick={() => setShowCompareModal(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <div className={`grid grid-cols-${compareList.length} gap-4`}>
                {compareList.map((cand) => (
                  <div key={cand.candidate_id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                    <div className="border-b border-slate-200 pb-2">
                      <h4 className="font-bold text-slate-900 text-sm">{cand.name}</h4>
                      <p className="text-[11px] text-slate-500">{cand.role_title}</p>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Match %:</span>
                        <span className="font-extrabold text-blue-600">{cand.match_percentage}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Quality Score:</span>
                        <span className="font-bold text-slate-800">{cand.quality_score}/100</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Experience:</span>
                        <span className="font-bold text-slate-800">{cand.experience_years}+ Yrs</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-emerald-800 uppercase block mb-1">Matching Skills ({cand.matched_skills?.length}):</span>
                      <div className="flex flex-wrap gap-1">
                        {cand.matched_skills?.map((s, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-amber-800 uppercase block mb-1">Missing Skills ({cand.missing_skills?.length}):</span>
                      <div className="flex flex-wrap gap-1">
                        {cand.missing_skills?.map((s, idx) => (
                          <span key={idx} className="px-1.5 py-0.5 bg-amber-100 text-amber-800 rounded text-[10px] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowCompareModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
