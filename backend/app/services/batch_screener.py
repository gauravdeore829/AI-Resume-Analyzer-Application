import os
import json
from typing import Dict, Any, List, Optional
from app.services.matcher import JobMatcher
from app.services.scorer import ResumeScorer
from app.services.nlp_extractor import NLPExtractor
from app.services.pdf_parser import PDFParser

SAMPLE_CANDIDATE_POOL = [
    {
        "candidate_id": "cand-001",
        "name": "Alex Morgan",
        "role_title": "Senior Full-Stack Engineer",
        "email": "alex.morgan.dev@gmail.com",
        "phone": "(415) 890-3421",
        "experience_years": 5,
        "education": "B.S. in Computer Science - UC Berkeley",
        "skills": ["Python", "React", "FastAPI", "TypeScript", "PostgreSQL", "Docker", "AWS", "Kubernetes", "Redis", "CI/CD"],
        "highlights": [
            "Architected 12+ microservices in FastAPI and PostgreSQL, boosting throughput by 42%.",
            "Orchestrated Docker and Kubernetes CI/CD on AWS, accelerating release cycles.",
            "Engineered Redis caching slashing query response from 180ms to 24ms."
        ],
        "raw_text": "Alex Morgan Senior Full-Stack Engineer Python React FastAPI TypeScript PostgreSQL Docker AWS Kubernetes Redis CI/CD Microservices Linux Git"
    },
    {
        "candidate_id": "cand-002",
        "name": "Elena Rostova",
        "role_title": "AI / Machine Learning Engineer",
        "email": "elena.rostova.ai@gmail.com",
        "phone": "(212) 555-0144",
        "experience_years": 4,
        "education": "M.S. in Artificial Intelligence - Columbia University",
        "skills": ["Python", "PyTorch", "Transformers", "NLP", "Scikit-Learn", "FastAPI", "LangChain", "Vector Databases", "Docker", "Deep Learning"],
        "highlights": [
            "Developed Sentence-Transformers semantic search models over 10M+ documents.",
            "Engineered RAG pipelines with LangChain and Pinecone vector database.",
            "Optimized inference latency by 45% using ONNX runtime and TensorRT."
        ],
        "raw_text": "Elena Rostova AI Machine Learning Engineer Python PyTorch Transformers NLP Scikit-Learn FastAPI LangChain Vector Databases Deep Learning Docker Git"
    },
    {
        "candidate_id": "cand-003",
        "name": "Sarah Jenkins",
        "role_title": "Cloud & DevOps Architect",
        "email": "sarah.jenkins.dev@outlook.com",
        "phone": "(206) 555-0199",
        "experience_years": 6,
        "education": "B.S. in Computer Engineering - University of Washington",
        "skills": ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "Prometheus", "Grafana", "Linux", "Python", "Go", "Helm"],
        "highlights": [
            "Architected multi-region Kubernetes clusters on AWS EKS serving 10M+ daily requests.",
            "Automated infrastructure with Terraform, decreasing provisioning time by 60%.",
            "Engineered real-time observability pipelines with Prometheus and Grafana."
        ],
        "raw_text": "Sarah Jenkins Cloud DevOps Architect AWS Kubernetes Docker Terraform CI/CD Prometheus Grafana Linux Python Go Helm Bash Git"
    },
    {
        "candidate_id": "cand-004",
        "name": "Marcus Chen",
        "role_title": "Frontend React & UI Specialist",
        "email": "marcus.chen.ui@gmail.com",
        "phone": "(408) 555-0182",
        "experience_years": 3,
        "education": "B.S. in Software Engineering - San Jose State University",
        "skills": ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Next.js", "Redux", "Vite", "Jest", "Git"],
        "highlights": [
            "Revamped responsive web dashboard with React and Tailwind, slashing load times by 38%.",
            "Built accessible reusable design system components used by 20+ internal developers.",
            "Integrated real-time charts using Recharts and WebSocket telemetry."
        ],
        "raw_text": "Marcus Chen Frontend React UI Specialist TypeScript JavaScript Tailwind CSS HTML5 CSS3 Next.js Redux Vite Jest Git REST API"
    },
    {
        "candidate_id": "cand-005",
        "name": "David Kim",
        "role_title": "Junior Backend & Data Associate",
        "email": "david.kim.tech@gmail.com",
        "phone": "(617) 555-0129",
        "experience_years": 1,
        "education": "B.S. in Information Systems - Boston University",
        "skills": ["Python", "SQL", "PostgreSQL", "Flask", "Pandas", "Git", "REST API", "HTML5"],
        "highlights": [
            "Wrote automated data cleaning scripts in Pandas processing CSV data.",
            "Assisted backend team in building basic CRUD endpoints with Flask and PostgreSQL.",
            "Maintained automated test coverage and documentation."
        ],
        "raw_text": "David Kim Junior Backend Python SQL PostgreSQL Flask Pandas Git REST API HTML5 Data Cleaning"
    }
]

class BatchScreener:
    @staticmethod
    def get_sample_pool() -> List[Dict[str, Any]]:
        return SAMPLE_CANDIDATE_POOL

    @staticmethod
    def screen_candidates(
        job_description: str,
        candidates_list: Optional[List[Dict[str, Any]]] = None
    ) -> Dict[str, Any]:
        """
        Ranks multiple candidates against a target job description,
        computing match %, quality score, matched/missing skills, and fit recommendation.
        """
        pool = candidates_list or SAMPLE_CANDIDATE_POOL

        # Extract JD skills
        jd_skills_dict = NLPExtractor.extract_skills(job_description)
        all_jd_skills = []
        for cat, sks in jd_skills_dict.items():
            all_jd_skills.extend(sks)
        all_jd_skills = list(set(all_jd_skills))

        ranked_results = []

        for cand in pool:
            cand_skills_lower = set([s.lower() for s in cand["skills"]])
            
            matched = []
            missing = []

            for sk in all_jd_skills:
                if sk.lower() in cand_skills_lower or any(sk.lower() in cs for cs in cand_skills_lower):
                    matched.append(sk)
                else:
                    missing.append(sk)

            # Semantic match
            raw_text = cand.get("raw_text", f"{cand['name']} {' '.join(cand['skills'])}")
            semantic_sim = JobMatcher.compute_embedding_similarity(raw_text, job_description)

            # Skill overlap
            total_req = len(all_jd_skills) if all_jd_skills else 1
            overlap_ratio = len(matched) / total_req
            hybrid_score = round(((0.45 * semantic_sim) + (0.55 * overlap_ratio)) * 100, 1)

            # Fit tier
            if hybrid_score >= 75:
                verdict = "Top Tier Match"
                badge_color = "emerald"
            elif hybrid_score >= 50:
                verdict = "Strong Contender"
                badge_color = "blue"
            else:
                verdict = "Potential Growth Fit"
                badge_color = "slate"

            # Compute an estimated quality score
            quality_score = 70 + min(25, cand.get("experience_years", 2) * 4) + min(5, len(matched))

            ranked_results.append({
                "candidate_id": cand["candidate_id"],
                "name": cand["name"],
                "role_title": cand["role_title"],
                "email": cand["email"],
                "phone": cand["phone"],
                "experience_years": cand.get("experience_years", 2),
                "education": cand.get("education", "Degree in Tech"),
                "match_percentage": hybrid_score,
                "quality_score": min(100, quality_score),
                "semantic_similarity": round(semantic_sim * 100, 1),
                "matched_skills": matched,
                "missing_skills": missing,
                "all_candidate_skills": cand["skills"],
                "verdict": verdict,
                "badge_color": badge_color,
                "highlights": cand.get("highlights", [])
            })

        # Sort descending by match_percentage
        ranked_results.sort(key=lambda x: x["match_percentage"], reverse=True)

        return {
            "total_candidates_screened": len(ranked_results),
            "target_job_skills_detected": all_jd_skills,
            "top_candidate": ranked_results[0] if ranked_results else None,
            "leaderboard": ranked_results
        }
