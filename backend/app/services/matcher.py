import logging
import json
import numpy as np
from typing import List, Dict, Any, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.core.config import settings

logger = logging.getLogger(__name__)

import threading

# Global model cache
_transformer_model = None
_model_load_attempted = False
_model_lock = threading.Lock()

def _load_model_worker():
    global _transformer_model
    try:
        from sentence_transformers import SentenceTransformer
        logger.info(f"Background loading SentenceTransformer: {settings.EMBEDDING_MODEL_NAME}...")
        model = SentenceTransformer(settings.EMBEDDING_MODEL_NAME)
        _transformer_model = model
        logger.info("SentenceTransformer loaded into cache successfully.")
    except Exception as e:
        logger.warning(f"Could not load SentenceTransformer in background ({e}). Using TF-IDF vectorizer.")

def get_sentence_transformer():
    """
    Returns SentenceTransformer if already loaded, else spawns background loader and returns None.
    """
    global _transformer_model, _model_load_attempted
    if _transformer_model is not None:
        return _transformer_model

    with _model_lock:
        if not _model_load_attempted:
            _model_load_attempted = True
            t = threading.Thread(target=_load_model_worker, daemon=True)
            t.start()

    return _transformer_model


class JobMatcher:
    @staticmethod
    def compute_embedding_similarity(text1: str, text2: str) -> float:
        """
        Computes cosine similarity between two texts using SentenceTransformer or TF-IDF fallback.
        """
        model = get_sentence_transformer()
        if model is not None:
            try:
                emb1 = model.encode([text1], normalize_embeddings=True)
                emb2 = model.encode([text2], normalize_embeddings=True)
                sim = np.dot(emb1[0], emb2[0])
                # Normalize to 0 - 1 range
                return float(max(0.0, min(1.0, (sim + 1.0) / 2.0 if sim < 0 else sim)))
            except Exception as e:
                logger.warning(f"SentenceTransformer encoding failed: {e}. Falling back to TF-IDF.")

        # TF-IDF Fallback
        try:
            vectorizer = TfidfVectorizer(stop_words='english', max_features=1000)
            tfidf_matrix = vectorizer.fit_transform([text1, text2])
            sim = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
            return float(max(0.0, min(1.0, sim)))
        except Exception as e:
            logger.error(f"TF-IDF similarity calculation failed: {e}")
            return 0.5

    @staticmethod
    def match_resume_to_jobs(
        resume_text: str,
        extracted_skills: Dict[str, List[str]],
        jobs_list: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Ranks all jobs against the candidate resume and computes skill gaps.
        """
        # Flatten all extracted candidate skills into lowercase set for fast matching
        all_candidate_skills = set()
        for cat_skills in extracted_skills.values():
            for s in cat_skills:
                all_candidate_skills.add(s.lower())

        recommendations = []

        for job in jobs_list:
            job_desc = job.get("description", "")
            req_skills = job.get("required_skills", [])
            pref_skills = job.get("preferred_skills", [])
            all_job_skills = req_skills + pref_skills

            # 1. Semantic Embedding Similarity
            job_full_text = f"{job.get('title', '')} {job_desc} {' '.join(all_job_skills)}"
            semantic_sim = JobMatcher.compute_embedding_similarity(resume_text, job_full_text)

            # 2. Direct Keyword / Taxonomy Skill Overlap
            matched_skills = []
            missing_skills = []

            for sk in req_skills:
                # Direct or alias matching
                if sk.lower() in all_candidate_skills or any(sk.lower() in c_sk for c_sk in all_candidate_skills):
                    matched_skills.append(sk)
                else:
                    missing_skills.append(sk)

            for sk in pref_skills:
                if sk.lower() in all_candidate_skills or any(sk.lower() in c_sk for c_sk in all_candidate_skills):
                    if sk not in matched_skills:
                        matched_skills.append(sk)
                else:
                    if sk not in missing_skills and sk not in matched_skills:
                        missing_skills.append(sk)

            total_req = len(req_skills) if req_skills else 1
            skill_overlap_ratio = len([s for s in req_skills if s in matched_skills]) / total_req

            # 3. Hybrid Weighted Score: 50% Semantic Sim + 50% Skill Match Ratio
            hybrid_score = (0.50 * semantic_sim) + (0.50 * skill_overlap_ratio)
            match_percentage = round(hybrid_score * 100, 1)

            # Fit level categorization
            if match_percentage >= 75:
                fit_level = "High Match"
                fit_color = "emerald"
            elif match_percentage >= 50:
                fit_level = "Moderate Match"
                fit_color = "amber"
            else:
                fit_level = "Growth Opportunity"
                fit_color = "slate"

            # Actionable gap advice
            if missing_skills:
                gap_advice = f"Upskill in {', '.join(missing_skills[:3])} to significantly boost eligibility for this role."
            else:
                gap_advice = "Your profile matches all primary technical qualifications for this position."

            recommendations.append({
                "job_id": job.get("job_id", f"job-{len(recommendations)}"),
                "title": job.get("title", "Software Engineer"),
                "company": job.get("company", "Tech Enterprise"),
                "location": job.get("location", "Remote"),
                "experience_level": job.get("experience_level", "Mid-Level"),
                "salary_range": job.get("salary_range", "$110k - $140k"),
                "department": job.get("department", "Engineering"),
                "description": job_desc,
                "match_percentage": match_percentage,
                "semantic_similarity": round(semantic_sim * 100, 1),
                "skill_match_ratio": round(skill_overlap_ratio * 100, 1),
                "matched_skills": matched_skills,
                "missing_skills": missing_skills,
                "fit_level": fit_level,
                "fit_color": fit_color,
                "gap_advice": gap_advice,
                "responsibilities": job.get("responsibilities", [])
            })

        # Sort recommendations by highest match percentage
        recommendations.sort(key=lambda x: x["match_percentage"], reverse=True)
        return recommendations

    @staticmethod
    def match_custom_job_description(
        resume_text: str,
        extracted_skills: Dict[str, List[str]],
        custom_jd_text: str
    ) -> Dict[str, Any]:
        """
        Compares candidate resume against a user-pasted custom Job Description.
        """
        from app.services.nlp_extractor import NLPExtractor

        # Extract skills from custom JD
        jd_skills = NLPExtractor.extract_skills(custom_jd_text)
        all_jd_skills = []
        for cat, sks in jd_skills.items():
            all_jd_skills.extend(sks)
        all_jd_skills = list(set(all_jd_skills))

        # Flatten candidate skills
        all_candidate_skills = set()
        for cat_skills in extracted_skills.values():
            for s in cat_skills:
                all_candidate_skills.add(s.lower())

        matched_skills = []
        missing_skills = []

        for sk in all_jd_skills:
            if sk.lower() in all_candidate_skills or any(sk.lower() in c_sk for c_sk in all_candidate_skills):
                matched_skills.append(sk)
            else:
                missing_skills.append(sk)

        # Semantic Similarity
        semantic_sim = JobMatcher.compute_embedding_similarity(resume_text, custom_jd_text)
        skill_ratio = (len(matched_skills) / len(all_jd_skills)) if all_jd_skills else 0.6
        overall_match = round(((0.50 * semantic_sim) + (0.50 * skill_ratio)) * 100, 1)

        # Generate targeted feedback
        tailoring_tips = []
        if missing_skills:
            tailoring_tips.append(f"Incorporate missing target keywords: {', '.join(missing_skills[:4])}.")
        if semantic_sim < 0.6:
            tailoring_tips.append("Align your resume summary and bullet points to mirror the terminology used in this job description.")
        else:
            tailoring_tips.append("Strong contextual relevance between your profile and this job description.")

        return {
            "match_percentage": overall_match,
            "semantic_similarity": round(semantic_sim * 100, 1),
            "matched_skills": matched_skills,
            "missing_skills": missing_skills,
            "detected_jd_skills": all_jd_skills,
            "tailoring_tips": tailoring_tips
        }
