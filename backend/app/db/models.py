import json
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Text, DateTime, JSON
from app.db.database import Base

class ResumeAnalysis(Base):
    __tablename__ = "resume_analyses"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String(255), nullable=False)
    uploaded_at = Column(DateTime, default=datetime.utcnow)
    
    # Candidate Info
    candidate_name = Column(String(255), nullable=True)
    candidate_email = Column(String(255), nullable=True)
    candidate_phone = Column(String(100), nullable=True)
    candidate_links = Column(JSON, default=dict)
    
    # Extracted Sections
    skills = Column(JSON, default=dict)  # {"technical": [...], "soft": [...], "tools": [...], "frameworks": [...]}
    education = Column(JSON, default=list)  # [{"degree": "...", "institution": "...", "year": "..."}]
    experience = Column(JSON, default=list)  # [{"role": "...", "company": "...", "years": 2, "highlights": [...]}]
    projects = Column(JSON, default=list)  # [{"title": "...", "description": "...", "tech_stack": [...]}]
    
    # Scoring
    overall_score = Column(Float, default=0.0)
    sub_scores = Column(JSON, default=dict)  # {"skill_match": 25, "action_verbs": 18, "formatting": 19, "depth": 26}
    strengths = Column(JSON, default=list)
    improvements = Column(JSON, default=list)
    grade = Column(String(10), default="B")
    
    # Raw parsed text
    raw_text = Column(Text, nullable=True)

    def to_dict(self):
        return {
            "id": self.id,
            "filename": self.filename,
            "uploaded_at": self.uploaded_at.isoformat() if self.uploaded_at else None,
            "candidate_name": self.candidate_name,
            "candidate_email": self.candidate_email,
            "candidate_phone": self.candidate_phone,
            "candidate_links": self.candidate_links or {},
            "skills": self.skills or {},
            "education": self.education or [],
            "experience": self.experience or [],
            "projects": self.projects or [],
            "overall_score": round(self.overall_score, 1),
            "sub_scores": self.sub_scores or {},
            "strengths": self.strengths or [],
            "improvements": self.improvements or [],
            "grade": self.grade,
            "raw_text": self.raw_text
        }


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    job_id = Column(String(100), unique=True, index=True)
    title = Column(String(255), nullable=False)
    company = Column(String(255), nullable=False)
    location = Column(String(255), default="Remote")
    experience_level = Column(String(100), default="Mid-Level")
    salary_range = Column(String(100), default="$110k - $140k")
    job_type = Column(String(50), default="Full-Time")
    department = Column(String(100), default="Engineering")
    description = Column(Text, nullable=False)
    required_skills = Column(JSON, default=list)
    preferred_skills = Column(JSON, default=list)
    responsibilities = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "job_id": self.job_id,
            "title": self.title,
            "company": self.company,
            "location": self.location,
            "experience_level": self.experience_level,
            "salary_range": self.salary_range,
            "job_type": self.job_type,
            "department": self.department,
            "description": self.description,
            "required_skills": self.required_skills or [],
            "preferred_skills": self.preferred_skills or [],
            "responsibilities": self.responsibilities or []
        }
