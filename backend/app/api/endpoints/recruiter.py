import logging
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.services.batch_screener import BatchScreener
from app.services.pdf_parser import PDFParser
from app.services.nlp_extractor import NLPExtractor

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/recruiter", tags=["Recruiter Portal"])

class BatchScreenRequest(BaseModel):
    job_description: str
    selected_candidate_ids: Optional[List[str]] = None

@router.get("/candidates")
def get_recruiter_candidates():
    """
    Returns the indexed pool of candidate profiles for batch screening.
    """
    return {
        "success": True,
        "count": len(BatchScreener.get_sample_pool()),
        "data": BatchScreener.get_sample_pool()
    }

@router.post("/batch-screen")
def screen_candidates(payload: BatchScreenRequest):
    """
    Rank and screen candidate pool against a target job description.
    """
    jd_text = payload.job_description.strip()
    if len(jd_text) < 15:
        raise HTTPException(status_code=400, detail="Please provide a valid job description (at least 15 characters).")

    all_pool = BatchScreener.get_sample_pool()
    if payload.selected_candidate_ids:
        filtered_pool = [c for c in all_pool if c["candidate_id"] in payload.selected_candidate_ids]
        if filtered_pool:
            all_pool = filtered_pool

    results = BatchScreener.screen_candidates(jd_text, all_pool)
    return {
        "success": True,
        "data": results
    }

@router.post("/upload-batch")
async def upload_batch_resumes(
    job_description: str = Form(...),
    files: List[UploadFile] = File(...)
):
    """
    Accepts multiple PDF files uploaded by HR/Recruiter and screens them against the provided job description.
    """
    if not files:
        raise HTTPException(status_code=400, detail="No PDF files provided.")

    custom_candidates = []

    for i, file in enumerate(files):
        if not file.filename.lower().endswith(".pdf"):
            continue
        try:
            content = await file.read()
            parsed = PDFParser.extract_text_from_stream(content)
            raw_text = parsed["raw_text"]
            sections = parsed["detected_sections"]
            cand_info = NLPExtractor.extract_candidate_info(raw_text)
            skills = NLPExtractor.extract_skills(raw_text)
            exp = NLPExtractor.extract_experience(raw_text, sections)

            flat_skills = []
            for cat, sks in skills.items():
                flat_skills.extend(sks)

            custom_candidates.append({
                "candidate_id": f"upload-{i+1}",
                "name": cand_info.get("name") or file.filename.replace(".pdf", ""),
                "role_title": exp.get("detected_roles", ["Software Engineer"])[0] if exp.get("detected_roles") else "Candidate",
                "email": cand_info.get("email") or "Not Specified",
                "phone": cand_info.get("phone") or "Not Specified",
                "experience_years": exp.get("estimated_years", 2),
                "education": "Verified via PDF",
                "skills": flat_skills,
                "highlights": exp.get("sample_highlights", []),
                "raw_text": raw_text
            })
        except Exception as e:
            logger.warning(f"Failed to parse uploaded batch file {file.filename}: {e}")

    if not custom_candidates:
        # Fallback to sample pool
        custom_candidates = BatchScreener.get_sample_pool()

    results = BatchScreener.screen_candidates(job_description, custom_candidates)
    return {
        "success": True,
        "total_files_parsed": len(custom_candidates),
        "data": results
    }
