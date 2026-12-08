import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import JobRecommendations from './components/JobRecommendations';
import CustomJobMatcher from './components/CustomJobMatcher';
import BulletOptimizer from './components/BulletOptimizer';
import InterviewPrep from './components/InterviewPrep';
import LearningRoadmap from './components/LearningRoadmap';
import CoverLetterGenerator from './components/CoverLetterGenerator';
import RecruiterPortal from './components/RecruiterPortal';
import AnalyticsView from './components/AnalyticsView';
import JobDetails from './pages/JobDetails';
import PrintReportModal from './components/PrintReportModal';
import api from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [resumeAnalysis, setResumeAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  // Load sample resume on initial visit so dashboard is instantly interactive
  useEffect(() => {
    async function loadInitial() {
      setIsLoading(true);
      try {
        const res = await api.getSampleResume();
        if (res?.data) {
          setResumeAnalysis(res.data);
        }
      } catch (err) {
        console.warn('Backend loading initial sample:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitial();
  }, []);

  const handleUploadFile = async (file) => {
    setIsLoading(true);
    try {
      const response = await api.uploadResume(file);
      setResumeAnalysis(response.data);
      return response;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = async () => {
    setIsLoading(true);
    try {
      const response = await api.getSampleResume();
      setResumeAnalysis(response.data);
    } catch (err) {
      console.error('Failed to load sample resume:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResumeAnalysis(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 text-slate-800">
      {/* Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setSelectedJobId(null);
          setActiveTab(tab);
        }}
        resumeLoaded={!!resumeAnalysis}
        candidateName={resumeAnalysis?.candidate_name}
        onOpenPrintReport={() => setShowPrintModal(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedJobId ? (
          <JobDetails
            jobId={selectedJobId}
            onBack={() => setSelectedJobId(null)}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard
                resumeAnalysis={resumeAnalysis}
                isLoading={isLoading}
                onUploadFile={handleUploadFile}
                onLoadSample={handleLoadSample}
                onReset={handleReset}
                setActiveTab={setActiveTab}
                onOpenPrintReport={() => setShowPrintModal(true)}
              />
            )}

            {activeTab === 'jobs' && (
              <JobRecommendations
                recommendations={resumeAnalysis?.recommendations || []}
                onSelectJob={(job) => setSelectedJobId(job.job_id)}
              />
            )}

            {activeTab === 'custom-match' && (
              <CustomJobMatcher resumeAnalysis={resumeAnalysis} />
            )}

            {activeTab === 'bullet-optimizer' && (
              <BulletOptimizer resumeAnalysis={resumeAnalysis} />
            )}

            {activeTab === 'interview-prep' && (
              <InterviewPrep resumeAnalysis={resumeAnalysis} />
            )}

            {activeTab === 'roadmap' && (
              <LearningRoadmap resumeAnalysis={resumeAnalysis} />
            )}

            {activeTab === 'cover-letter' && (
              <CoverLetterGenerator resumeAnalysis={resumeAnalysis} />
            )}

            {activeTab === 'recruiter' && (
              <RecruiterPortal />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView />
            )}
          </>
        )}
      </main>

      {/* Printable ATS Audit Report Modal */}
      {showPrintModal && (
        <PrintReportModal
          analysis={resumeAnalysis}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-semibold text-slate-700">TalentPulse AI • Complete Capstone Platform</span>
          <span>FastAPI • Sentence-Transformers • React 18 • Vite • Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
