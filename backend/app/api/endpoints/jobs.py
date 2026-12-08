import logging
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Job, ResumeAnalysis
from app.services.matcher import JobMatcher

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/jobs", tags=["Jobs & Recommendations"])

@router.get("")
def list_jobs(
    search: Optional[str] = None,
    department: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    List all available job openings with optional search and filters.
    """
    query = db.query(Job)
    if search:
        query = query.filter(
            (Job.title.ilike(f"%{search}%")) |
            (Job.company.ilike(f"%{search}%")) |
            (Job.description.ilike(f"%{search}%"))
        )
    if department:
        query = query.filter(Job.department.ilike(f"%{department}%"))

    jobs = query.order_by(Job.id.asc()).all()
    return {
        "success": True,
        "count": len(jobs),
        "data": [j.to_dict() for j in jobs]
    }


@router.get("/recommendations")
def get_recommendations(
    resume_id: Optional[int] = Query(None, description="Optional resume ID to match against"),
    limit: int = Query(10, ge=1, le=20),
    db: Session = Depends(get_db)
):
    """
    Compute real-time semantic similarity and skill gap analysis for all jobs
    against the candidate resume.
    """
    resume_record = None
    if resume_id:
        resume_record = db.query(ResumeAnalysis).filter(ResumeAnalysis.id == resume_id).first()
    else:
        resume_record = db.query(ResumeAnalysis).order_by(ResumeAnalysis.id.desc()).first()

    jobs = db.query(Job).all()
    jobs_data = [j.to_dict() for j in jobs]

    if not resume_record:
        # Provide base match against default sample profile
        from app.api.endpoints.resume import get_sample_resume_analysis
        sample = get_sample_resume_analysis(db)
        return {
            "success": True,
            "resume_id": None,
            "candidate_name": sample["data"]["candidate_name"],
            "data": sample["data"]["recommendations"][:limit]
        }

    recommendations = JobMatcher.match_resume_to_jobs(
        resume_text=resume_record.raw_text,
        extracted_skills=resume_record.skills,
        jobs_list=jobs_data
    )

    return {
        "success": True,
        "resume_id": resume_record.id,
        "candidate_name": resume_record.candidate_name,
        "data": recommendations[:limit]
    }


@router.get("/{job_id}")
def get_job_by_id(job_id: str, db: Session = Depends(get_db)):
    """
    Fetch complete metadata for a single job opening.
    """
    job = db.query(Job).filter((Job.job_id == job_id) | (Job.id == int(job_id) if job_id.isdigit() else False)).first()
    if not job:
        raise HTTPException(status_code=404, detail=f"Job with ID '{job_id}' not found.")

    return {
        "success": True,
        "data": job.to_dict()
    }
