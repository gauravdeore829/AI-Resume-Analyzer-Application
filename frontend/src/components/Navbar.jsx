import React from 'react';
import { 
  FileText, Briefcase, Sparkles, BarChart2, CheckCircle2, 
  Wand2, MessageSquare, Compass, Users, Printer 
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  resumeLoaded, 
  candidateName, 
  onOpenPrintReport 
}) {
  const tabs = [
    { id: 'dashboard', label: 'Resume Analysis', icon: FileText },
    { id: 'jobs', label: 'Job Matches', icon: Briefcase },
    { id: 'custom-match', label: 'Custom JD Match', icon: Sparkles },
    { id: 'bullet-optimizer', label: 'Bullet Rewriter', icon: Wand2 },
    { id: 'interview-prep', label: 'Interview Prep', icon: MessageSquare },
    { id: 'roadmap', label: 'Learning Roadmap', icon: Compass },
    { id: 'cover-letter', label: 'Cover Letter', icon: FileText },
    { id: 'recruiter', label: 'Recruiter Portal', icon: Users },
    { id: 'analytics', label: 'Market Trends', icon: BarChart2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Brand & Utility Bar */}
        <div className="flex justify-between items-center h-16 border-b border-slate-100">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight">TalentPulse AI</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Full Production v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                AI Resume Intelligence, Semantic Matching & Career Acceleration Ecosystem
              </p>
            </div>
          </div>

          {/* Right Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {resumeLoaded && onOpenPrintReport && (
              <button
                onClick={onOpenPrintReport}
                className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg shadow-2xs transition"
                title="Print or Export PDF ATS Audit"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>Export Audit Report</span>
              </button>
            )}

            {resumeLoaded ? (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span className="truncate max-w-[120px] sm:max-w-[160px]">
                  {candidateName || 'Resume Loaded'}
                </span>
              </div>
            ) : (
              <span className="text-xs text-slate-400 font-medium px-2 py-1 bg-slate-100 rounded-md">
                No Resume Active
              </span>
            )}
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 py-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

      </div>
    </header>
  );
}
