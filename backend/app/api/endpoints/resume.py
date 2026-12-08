import os
import json
import logging
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.db.database import get_db
from app.db.models import ResumeAnalysis, Job
from app.services.pdf_parser import PDFParser
from app.services.nlp_extractor import NLPExtractor
from app.services.scorer import ResumeScorer
from app.services.matcher import JobMatcher
from app.services.bullet_optimizer import BulletOptimizer
from app.services.interview_prep import InterviewPrepService
from app.services.roadmap_generator import RoadmapGenerator
from app.services.cover_letter import CoverLetterGenerator

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/resume", tags=["Resume Analysis"])

class CustomJobMatchRequest(BaseModel):
    job_description: str
    resume_id: Optional[int] = None
    resume_text: Optional[str] = None

class BulletOptimizeRequest(BaseModel):
    bullet_text: str
    role_context: Optional[str] = None
    tone: Optional[str] = "impactful"

class InterviewPrepRequest(BaseModel):
    resume_id: Optional[int] = None
    target_role: Optional[str] = None
    candidate_skills: Optional[dict] = None
    missing_skills: Optional[list] = None

class RoadmapRequest(BaseModel):
    missing_skills: list
    target_role: Optional[str] = None

class CoverLetterRequest(BaseModel):
    candidate_name: Optional[str] = "Candidate"
    candidate_email: Optional[str] = "candidate@email.com"
    candidate_phone: Optional[str] = "(555) 000-0000"
    job_title: str
    company_name: str
    skills_summary: Optional[list] = None
    experience_years: Optional[int] = 3
    key_highlights: Optional[list] = None
    tone: Optional[str] = "professional"

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload and analyze a PDF resume:
    1. Extracts and cleans text from PDF.
    2. Identifies candidate info, skills, education, experience, and projects.
    3. Computes 100-point multi-factor quality score and actionable feedback.
    4. Persists analysis to database.
    """
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Invalid file format. Please upload a valid PDF document (.pdf)."
        )

    try:
        content = await file.read()
        if len(content) == 0:
            raise HTTPException(status_code=400, detail="The uploaded PDF file is empty.")

        # 1. Parse PDF
        parse_result = PDFParser.extract_text_from_stream(content)
        raw_text = parse_result["raw_text"]
        sections = parse_result["detected_sections"]
        word_count = len(raw_text.split())

        if word_count < 10:
            raise HTTPException(
                status_code=422,
                detail="Could not extract readable text from PDF. Ensure the PDF contains selectable text and is not an empty scanned image."
            )

        # 2. NLP Extraction
        candidate_info = NLPExtractor.extract_candidate_info(raw_text)
        skills = NLPExtractor.extract_skills(raw_text)
        education = NLPExtractor.extract_education(raw_text, sections)
        experience = NLPExtractor.extract_experience(raw_text, sections)
        projects = NLPExtractor.extract_projects(raw_text, sections)
        impact_data = NLPExtractor.analyze_impact_and_metrics(raw_text)

        # 3. Compute Resume Quality Score
        score_data = ResumeScorer.calculate_score(
            candidate_info=candidate_info,
            skills=skills,
            education=education,
            experience=experience,
            projects=projects,
            sections=sections,
            impact_data=impact_data,
            word_count=word_count
        )

        # 4. Save to Database
        analysis_record = ResumeAnalysis(
            filename=file.filename,
            candidate_name=candidate_info.get("name"),
            candidate_email=candidate_info.get("email"),
            candidate_phone=candidate_info.get("phone"),
            candidate_links=candidate_info.get("links", {}),
            skills=skills,
            education=education,
            experience=[experience],
            projects=projects,
            overall_score=score_data["overall_score"],
            sub_scores=score_data["sub_scores"],
            strengths=score_data["strengths"],
            improvements=score_data["improvements"],
            grade=score_data["grade"],
            raw_text=raw_text
        )

        db.add(analysis_record)
        db.commit()
        db.refresh(analysis_record)

        # 5. Fetch all jobs for instant recommendation computation
        jobs = db.query(Job).all()
        jobs_data = [j.to_dict() for j in jobs]
        recommendations = JobMatcher.match_resume_to_jobs(raw_text, skills, jobs_data)

        result = analysis_record.to_dict()
        result["page_count"] = parse_result["page_count"]
        result["word_count"] = word_count
        result["impact_analysis"] = impact_data
        result["recommendations"] = recommendations[:6]

        return {
            "success": True,
            "message": "Resume parsed and analyzed successfully.",
            "data": result
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.exception(f"Error processing resume upload: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"An error occurred while parsing the resume: {str(e)}"
        )


@router.get("/latest")
def get_latest_resume(db: Session = Depends(get_db)):
    """
    Retrieve the most recently analyzed resume.
    """
    latest = db.query(ResumeAnalysis).order_by(ResumeAnalysis.id.desc()).first()
    if not latest:
        raise HTTPException(status_code=404, detail="No resume analyses found in database.")

    jobs = db.query(Job).all()
    jobs_data = [j.to_dict() for j in jobs]
    recommendations = JobMatcher.match_resume_to_jobs(latest.raw_text, latest.skills, jobs_data)

    result = latest.to_dict()
    result["recommendations"] = recommendations[:6]

    return {
        "success": True,
        "data": result
    }


@router.get("/sample")
def get_sample_resume_analysis(db: Session = Depends(get_db)):
    """
    Provides a rich pre-computed sample resume analysis for instant UI preview.
    """
    sample_raw_text = """
    Alex Morgan
    San Francisco, CA • alex.morgan.dev@gmail.com • (415) 890-3421
    LinkedIn: linkedin.com/in/alexmorgan-dev • GitHub: github.com/alexmorgandev • Portfolio: alexmorgan.dev

    PROFESSIONAL SUMMARY
    Senior Full-Stack & Cloud Software Engineer with 5+ years of experience designing scalable microservices, high-throughput REST APIs, and responsive React applications. Spearheaded distributed systems handling 500k+ daily active users with 99.95% uptime on AWS. Passionate about clean code, test-driven development, and LLM-powered applications.

    SKILLS & TECHNOLOGIES
    • Languages: Python, TypeScript, JavaScript, Go, SQL, Bash, HTML5, CSS3
    • Frameworks: React, Next.js, FastAPI, Node.js, Express.js, Tailwind CSS, Redux
    • Cloud & DevOps: AWS (ECS, S3, RDS, Lambda), Docker, Kubernetes, Terraform, CI/CD (GitHub Actions), Nginx, Prometheus
    • Databases: PostgreSQL, Redis, MongoDB, Elasticsearch
    • AI / ML & Tools: PyTorch, Scikit-Learn, NLP, Transformers, Git, Vite, Postman, Jest, PyTest

    PROFESSIONAL EXPERIENCE
    Senior Full-Stack Engineer | Nexus Core Technologies | Jan 2021 – Present
    • Architected and deployed 12+ asynchronous microservices in FastAPI and PostgreSQL, boosting data throughput by 42%.
    • Spearheaded frontend revamp using React and Tailwind CSS, reducing page load times by 35% and improving Core Web Vitals.
    • Orchestrated Docker and Kubernetes CI/CD deployment pipelines on AWS, accelerating release velocity from bi-weekly to daily.
    • Engineered automated Redis caching strategy that slashed average database query latency from 180ms to 24ms.

    Software Engineer | CloudScale Innovations | Jun 2018 – Dec 2020
    • Engineered RESTful APIs and background ETL ingestion workers in Python and Django processing 2M+ records daily.
    • Implemented comprehensive end-to-end unit and integration test suites with PyTest and Jest, boosting test coverage to 91%.
    • Mentored 4 junior engineers on software architecture, asynchronous programming, and clean code principles.

    EDUCATION
    Bachelor of Science in Computer Science | University of California, Berkeley | 2014 – 2018

    KEY PROJECTS
    • AI Resume Intelligence Platform: Full-stack NLP semantic match engine built with React, FastAPI, Sentence-Transformers, and SQLite.
    • High-Throughput Stream Processor: Distributed event processing engine using Go, Redis Streams, and PostgreSQL.
    """

    sections = PDFParser.segment_sections(sample_raw_text)
    candidate_info = NLPExtractor.extract_candidate_info(sample_raw_text)
    skills = NLPExtractor.extract_skills(sample_raw_text)
    education = NLPExtractor.extract_education(sample_raw_text, sections)
    experience = NLPExtractor.extract_experience(sample_raw_text, sections)
    projects = NLPExtractor.extract_projects(sample_raw_text, sections)
    impact_data = NLPExtractor.analyze_impact_and_metrics(sample_raw_text)
    word_count = len(sample_raw_text.split())

    score_data = ResumeScorer.calculate_score(
        candidate_info=candidate_info,
        skills=skills,
        education=education,
        experience=experience,
        projects=projects,
        sections=sections,
        impact_data=impact_data,
        word_count=word_count
    )

    jobs = db.query(Job).all()
    jobs_data = [j.to_dict() for j in jobs]
    recommendations = JobMatcher.match_resume_to_jobs(sample_raw_text, skills, jobs_data)

    return {
        "success": True,
        "message": "Sample candidate profile loaded successfully.",
        "data": {
            "id": 0,
            "filename": "Alex_Morgan_Senior_FullStack_Resume.pdf",
            "candidate_name": candidate_info["name"],
            "candidate_email": candidate_info["email"],
            "candidate_phone": candidate_info["phone"],
            "candidate_links": candidate_info["links"],
            "skills": skills,
            "education": education,
            "experience": [experience],
            "projects": projects,
            "overall_score": score_data["overall_score"],
            "grade": score_data["grade"],
            "sub_scores": score_data["sub_scores"],
            "strengths": score_data["strengths"],
            "improvements": score_data["improvements"],
            "page_count": 1,
            "word_count": word_count,
            "impact_analysis": impact_data,
            "recommendations": recommendations[:6],
            "raw_text": sample_raw_text
        }
    }


@router.post("/match-job")
def match_custom_job(
    payload: CustomJobMatchRequest,
    db: Session = Depends(get_db)
):
    """
    Compare current resume text or candidate skills against a user-pasted custom Job Description.
    """
    jd_text = payload.job_description.strip()
    if len(jd_text) < 20:
        raise HTTPException(status_code=400, detail="Job description text is too short. Please paste at least 2-3 sentences.")

    resume_text = payload.resume_text
    extracted_skills = {}

    if payload.resume_id:
        record = db.query(ResumeAnalysis).filter(ResumeAnalysis.id == payload.resume_id).first()
        if record:
            resume_text = record.raw_text
            extracted_skills = record.skills

    if not resume_text:
        # Fallback to latest resume
        latest = db.query(ResumeAnalysis).order_by(ResumeAnalysis.id.desc()).first()
        if latest:
            resume_text = latest.raw_text
            extracted_skills = latest.skills
        else:
            # If no resume uploaded yet, perform extraction on sample text
            sample_res = get_sample_resume_analysis(db)
            resume_text = sample_res["data"]["raw_text"]
            extracted_skills = sample_res["data"]["skills"]

    if not extracted_skills:
        extracted_skills = NLPExtractor.extract_skills(resume_text)

    match_result = JobMatcher.match_custom_job_description(
        resume_text=resume_text,
        extracted_skills=extracted_skills,
        custom_jd_text=jd_text
    )

    return {
        "success": True,
        "data": match_result
    }


@router.post("/optimize-bullet")
def optimize_bullet_point(payload: BulletOptimizeRequest):
    """
    Transforms weak resume bullet points into Google XYZ formula accomplishment statements.
    """
    if len(payload.bullet_text.strip()) < 5:
        raise HTTPException(status_code=400, detail="Bullet text is too short to optimize.")

    result = BulletOptimizer.optimize(
        bullet_text=payload.bullet_text,
        role_context=payload.role_context,
        tone=payload.tone or "impactful"
    )
    return {
        "success": True,
        "data": result
    }


@router.post("/interview-prep")
def generate_interview_prep(
    payload: InterviewPrepRequest,
    db: Session = Depends(get_db)
):
    """
    Generates targeted technical, system design, and behavioral interview questions
    based on candidate skills and detected skill gaps.
    """
    skills = payload.candidate_skills or {}
    target_role = payload.target_role or "Full-Stack Software Engineer"
    missing = payload.missing_skills or []

    if payload.resume_id and not skills:
        record = db.query(ResumeAnalysis).filter(ResumeAnalysis.id == payload.resume_id).first()
        if record:
            skills = record.skills
            if not target_role and record.experience and len(record.experience) > 0:
                detected_roles = record.experience[0].get("detected_roles", [])
                if detected_roles:
                    target_role = detected_roles[0]

    if not skills:
        # Load sample profile skills as fallback
        sample_res = get_sample_resume_analysis(db)
        skills = sample_res["data"]["skills"]

    kit = InterviewPrepService.generate_interview_kit(
        candidate_skills=skills,
        target_role=target_role,
        missing_skills=missing
    )
    return {
        "success": True,
        "data": kit
    }


@router.post("/upskill-roadmap")
def generate_learning_roadmap(payload: RoadmapRequest):
    """
    Generates structured, step-by-step 4-week learning curricula for missing skills.
    """
    if not payload.missing_skills:
        return {
            "success": True,
            "data": {
                "target_role": payload.target_role or "Target Role",
                "total_skills_addressed": 0,
                "roadmap_plans": [],
                "recommended_strategy": ["No critical missing skills detected. Continue building full-scale projects."]
            }
        }

    roadmap = RoadmapGenerator.generate_roadmap(
        missing_skills=payload.missing_skills,
        target_role=payload.target_role
    )
    return {
        "success": True,
        "data": roadmap
    }


@router.post("/generate-cover-letter")
def generate_cover_letter(payload: CoverLetterRequest):
    """
    Generates a tailored, executive cover letter aligned with a specific role and company.
    """
    letter = CoverLetterGenerator.generate(
        candidate_name=payload.candidate_name or "Candidate",
        candidate_email=payload.candidate_email or "candidate@email.com",
        candidate_phone=payload.candidate_phone or "(555) 000-0000",
        job_title=payload.job_title,
        company_name=payload.company_name,
        skills_summary=payload.skills_summary or ["Software Engineering", "Full-Stack Development"],
        experience_years=payload.experience_years or 3,
        key_highlights=payload.key_highlights or [],
        tone=payload.tone or "professional"
    )
    return {
        "success": True,
        "data": letter
    }


@router.get("/history")
def get_resume_history(db: Session = Depends(get_db)):
    """
    Retrieves all previously analyzed resumes from the database for quick switching.
    """
    records = db.query(ResumeAnalysis).order_by(ResumeAnalysis.id.desc()).all()
    history = []
    for r in records:
        history.append({
            "id": r.id,
            "filename": r.filename,
            "candidate_name": r.candidate_name or "Candidate",
            "candidate_email": r.candidate_email,
            "overall_score": r.overall_score,
            "grade": r.grade,
            "uploaded_at": r.uploaded_at.isoformat() if r.uploaded_at else None
        })
    return {
        "success": True,
        "count": len(history),
        "data": history
    }
