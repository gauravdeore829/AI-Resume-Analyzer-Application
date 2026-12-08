import json
import logging
from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.core.config import settings, BASE_DIR
from app.db.database import engine, Base, SessionLocal
from app.db.models import Job, ResumeAnalysis
from app.api.endpoints import resume, jobs, analytics, recruiter

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s"
)
logger = logging.getLogger(__name__)

def seed_database_jobs():
    """
    Seed sample tech jobs into SQLite database if not present.
    """
    db = SessionLocal()
    try:
        existing_count = db.query(Job).count()
        if existing_count == 0 and settings.SAMPLE_JOBS_FILE.exists():
            logger.info(f"Seeding database with jobs from {settings.SAMPLE_JOBS_FILE}...")
            with open(settings.SAMPLE_JOBS_FILE, "r", encoding="utf-8") as f:
                jobs_data = json.load(f)

            for job_item in jobs_data:
                job_record = Job(
                    job_id=job_item.get("job_id"),
                    title=job_item.get("title"),
                    company=job_item.get("company"),
                    location=job_item.get("location"),
                    experience_level=job_item.get("experience_level"),
                    salary_range=job_item.get("salary_range"),
                    job_type=job_item.get("job_type", "Full-Time"),
                    department=job_item.get("department", "Engineering"),
                    description=job_item.get("description"),
                    required_skills=job_item.get("required_skills", []),
                    preferred_skills=job_item.get("preferred_skills", []),
                    responsibilities=job_item.get("responsibilities", [])
                )
                db.add(job_record)

            db.commit()
            logger.info(f"Successfully seeded {len(jobs_data)} jobs into database.")
        else:
            logger.info(f"Database already contains {existing_count} jobs.")
    except Exception as e:
        logger.error(f"Failed to seed jobs database: {e}")
        db.rollback()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Create tables and seed data
    logger.info("Initializing database schema...")
    Base.metadata.create_all(bind=engine)
    seed_database_jobs()
    yield
    # Shutdown logic if needed
    logger.info("Application shutting down...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Production-grade AI-Powered Resume Analyzer and Semantic Job Recommendation Platform.",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers
app.include_router(resume.router, prefix=settings.API_V1_STR)
app.include_router(jobs.router, prefix=settings.API_V1_STR)
app.include_router(analytics.router, prefix=settings.API_V1_STR)
app.include_router(recruiter.router, prefix=settings.API_V1_STR)

@app.get(f"{settings.API_V1_STR}/health")
def health_check():
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs_url": "/docs",
        "endpoints": {
            "upload_resume": f"{settings.API_V1_STR}/resume/upload",
            "sample_resume": f"{settings.API_V1_STR}/resume/sample",
            "custom_match": f"{settings.API_V1_STR}/resume/match-job",
            "job_recommendations": f"{settings.API_V1_STR}/jobs/recommendations",
            "market_analytics": f"{settings.API_V1_STR}/analytics/summary"
        }
    }


FRONTEND_DIST_DIR = BASE_DIR.parent / "frontend" / "dist"

if FRONTEND_DIST_DIR.exists() and (FRONTEND_DIST_DIR / "index.html").exists():
    assets_dir = FRONTEND_DIST_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="frontend-assets")

    @app.get("/", include_in_schema=False)
    def serve_frontend_root():
        return FileResponse(str(FRONTEND_DIST_DIR / "index.html"))

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_frontend_spa(full_path: str):
        # Prevent SPA fallback from swallowing unmatched API or OpenAPI routes
        if full_path.startswith(("api/", "api", "docs", "redoc", "openapi.json")):
            raise HTTPException(status_code=404, detail="Not Found")

        candidate = (FRONTEND_DIST_DIR / full_path).resolve()
        if candidate.is_file() and str(candidate).startswith(str(FRONTEND_DIST_DIR.resolve())):
            return FileResponse(str(candidate))

        return FileResponse(str(FRONTEND_DIST_DIR / "index.html"))
else:
    @app.get("/")
    def root():
        return health_check()
