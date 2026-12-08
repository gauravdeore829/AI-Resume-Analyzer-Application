import React, { useEffect, useState } from 'react';
import { ArrowLeft, MapPin, DollarSign, Building, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import api from '../services/api';

export default function JobDetails({ jobId, onBack }) {
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const res = await api.getJobById(jobId);
        setJob(res.data);
      } catch (err) {
        console.error('Failed to load job:', err);
      } finally {
        setIsLoading(false);
      }
    }
    if (jobId) {
      fetchDetails();
    }
  }, [jobId]);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <span className="text-xs text-slate-500">Loading Job Specifications...</span>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <p className="text-sm text-slate-700 font-semibold">Job not found.</p>
        <button onClick={onBack} className="mt-4 px-3 py-1.5 bg-slate-100 rounded text-xs font-semibold text-slate-700">
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Recommendations</span>
      </button>

      <div className="border-b border-slate-100 pb-5">
        <h1 className="text-2xl font-bold text-slate-900">{job.title}</h1>
        <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-medium text-slate-600">
          <span className="flex items-center space-x-1 font-semibold text-slate-800">
            <Building className="w-4 h-4 text-slate-400" />
            <span>{job.company}</span>
          </span>
          <span className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span>{job.location}</span>
          </span>
          <span className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-slate-400" />
            <span>{job.salary_range}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]">
            {job.experience_level}
          </span>
        </div>
      </div>

      <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
        <div>
          <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-2">Role Overview</h3>
          <p className="p-4 bg-slate-50 rounded-lg border border-slate-100">{job.description}</p>
        </div>

        {job.responsibilities?.length > 0 && (
          <div>
            <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-2">Key Responsibilities</h3>
            <ul className="space-y-1.5 list-disc pl-4">
              {job.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <h4 className="font-bold text-slate-900 text-xs mb-2">Required Skills</h4>
            <div className="flex flex-wrap gap-1.5">
              {job.required_skills?.map((s, i) => (
                <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[11px] font-medium text-slate-800">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <h4 className="font-bold text-slate-900 text-xs mb-2">Preferred / Bonus Skills</h4>
            <div className="flex flex-wrap gap-1.5">
              {job.preferred_skills?.map((s, i) => (
                <span key={i} className="px-2 py-0.5 bg-blue-50 border border-blue-100 rounded text-[11px] font-medium text-blue-700">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
