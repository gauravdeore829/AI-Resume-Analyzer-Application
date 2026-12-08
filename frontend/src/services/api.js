import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Accept': 'application/json',
  }
});

export const api = {
  // 1. Resume Endpoints
  async uploadResume(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await apiClient.post('/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getLatestResume() {
    const response = await apiClient.get('/resume/latest');
    return response.data;
  },

  async getSampleResume() {
    const response = await apiClient.get('/resume/sample');
    return response.data;
  },

  async matchCustomJob({ jobDescription, resumeId, resumeText }) {
    const response = await apiClient.post('/resume/match-job', {
      job_description: jobDescription,
      resume_id: resumeId,
      resume_text: resumeText,
    });
    return response.data;
  },

  async optimizeBullet({ bulletText, roleContext, tone }) {
    const response = await apiClient.post('/resume/optimize-bullet', {
      bullet_text: bulletText,
      role_context: roleContext,
      tone: tone || 'impactful'
    });
    return response.data;
  },

  async getInterviewPrep({ resumeId, targetRole, candidateSkills, missingSkills }) {
    const response = await apiClient.post('/resume/interview-prep', {
      resume_id: resumeId,
      target_role: targetRole,
      candidate_skills: candidateSkills,
      missing_skills: missingSkills
    });
    return response.data;
  },

  async getUpskillRoadmap({ missingSkills, targetRole }) {
    const response = await apiClient.post('/resume/upskill-roadmap', {
      missing_skills: missingSkills,
      target_role: targetRole
    });
    return response.data;
  },

  async generateCoverLetter(payload) {
    const response = await apiClient.post('/resume/generate-cover-letter', payload);
    return response.data;
  },

  async getResumeHistory() {
    const response = await apiClient.get('/resume/history');
    return response.data;
  },

  // 2. Job Endpoints
  async getJobs(params = {}) {
    const response = await apiClient.get('/jobs', { params });
    return response.data;
  },

  async getJobRecommendations(resumeId = null, limit = 10) {
    const params = { limit };
    if (resumeId) params.resume_id = resumeId;
    const response = await apiClient.get('/jobs/recommendations', { params });
    return response.data;
  },

  async getJobById(jobId) {
    const response = await apiClient.get(`/jobs/${jobId}`);
    return response.data;
  },

  // 3. Recruiter Endpoints
  async getRecruiterCandidates() {
    const response = await apiClient.get('/recruiter/candidates');
    return response.data;
  },

  async screenCandidatesBatch(jobDescription, selectedCandidateIds = null) {
    const response = await apiClient.post('/recruiter/batch-screen', {
      job_description: jobDescription,
      selected_candidate_ids: selectedCandidateIds
    });
    return response.data;
  },

  async uploadRecruiterBatch(jobDescription, files) {
    const formData = new FormData();
    formData.append('job_description', jobDescription);
    for (let f of files) {
      formData.append('files', f);
    }
    const response = await apiClient.post('/recruiter/upload-batch', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // 4. Analytics Endpoints
  async getAnalyticsSummary() {
    const response = await apiClient.get('/analytics/summary');
    return response.data;
  }
};

export default api;
