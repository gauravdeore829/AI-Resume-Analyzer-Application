import re
import random
from typing import Dict, Any, List, Optional

ACTION_VERB_SUGGESTIONS = [
    "Architected", "Engineered", "Spearheaded", "Optimized", "Orchestrated",
    "Streamlined", "Pioneered", "Automated", "Delivered", "Consolidated",
    "Transformed", "Accelerated", "Maximized", "Formulated", "Scaled"
]

METRIC_TEMPLATES = [
    "reducing processing latency by 35%",
    "boosting system throughput by 42%",
    "cutting cloud operational expenses by 25%",
    "achieving 99.98% high availability",
    "scaling to serve 500k+ daily active users",
    "accelerating team release velocity by 3x",
    "decreasing customer onboarding drop-off by 28%",
    "slashing database response times from 180ms to 25ms"
]

TECH_KEYWORD_ENHANCERS = {
    "api": ["RESTful microservices", "asynchronous FastAPI endpoints", "resilient GraphQL APIs"],
    "database": ["PostgreSQL database indexing", "distributed Redis caching layer", "optimized query execution"],
    "frontend": ["responsive React components", "reusable Tailwind CSS design system", "optimized Core Web Vitals"],
    "cloud": ["containerized Docker workloads", "Kubernetes cluster deployments", "automated AWS CI/CD pipelines"],
    "data": ["distributed data pipelines", "automated ETL ingestion workflows", "streamlined analytics processing"],
    "ml": ["fine-tuned Transformer pipelines", "low-latency model inference servers", "custom vector embeddings"]
}

class BulletOptimizer:
    @staticmethod
    def analyze_weakness(bullet: str) -> List[str]:
        weaknesses = []
        lower = bullet.lower().strip()

        # Check weak starts
        weak_starts = ["worked on", "responsible for", "helped", "did", "assisted", "was tasked with", "participated in", "handled"]
        if any(lower.startswith(w) for w in weak_starts):
            weaknesses.append("Begins with passive, unassertive phrase instead of a strong executive power verb.")

        # Check metrics
        has_metrics = bool(re.search(r'(\d+%\b|\$\d+|\b\d+x\b|\d+\+)', lower))
        if not has_metrics:
            weaknesses.append("Lacks quantifiable business metrics (%, $, scale, or multiplier improvements).")

        # Check tech specificity
        tech_words = ["python", "react", "docker", "aws", "kubernetes", "api", "sql", "fastapi", "typescript", "cloud"]
        if not any(t in lower for t in tech_words):
            weaknesses.append("Lacks explicit mention of modern industry technologies, tools, or frameworks.")

        # Length check
        word_count = len(bullet.split())
        if word_count < 8:
            weaknesses.append("Too brief to convey technical depth, scope, and engineering complexity.")
        elif word_count > 35:
            weaknesses.append("Excessively verbose; ATS parsers favor concise 15-25 word impact bullets.")

        if not weaknesses:
            weaknesses.append("Good start, but can be framed more effectively using Google's XYZ formula.")

        return weaknesses

    @staticmethod
    def calculate_bullet_score(bullet: str) -> int:
        score = 40
        lower = bullet.lower()

        # Action verbs
        for v in ACTION_VERB_SUGGESTIONS:
            if lower.startswith(v.lower()):
                score += 25
                break

        # Quantifiable metrics
        if re.search(r'(\d+%\b|\$\d+|\b\d+x\b|\d+\+)', lower):
            score += 20

        # Technical specificity
        if len(bullet.split()) >= 12:
            score += 10
        if any(tech in lower for tech in ["api", "react", "python", "aws", "docker", "cloud", "database", "pipeline"]):
            score += 5

        return min(100, score)

    @staticmethod
    def optimize(bullet_text: str, role_context: Optional[str] = None, tone: str = "impactful") -> Dict[str, Any]:
        cleaned = bullet_text.strip().rstrip(".")
        original_score = BulletOptimizer.calculate_bullet_score(cleaned)
        weaknesses = BulletOptimizer.analyze_weakness(cleaned)

        # Extract core subject matter
        core_topic = "scalable software features"
        if "api" in cleaned.lower() or "backend" in cleaned.lower() or "server" in cleaned.lower():
            core_topic = "high-throughput asynchronous REST APIs and backend microservices"
        elif "frontend" in cleaned.lower() or "ui" in cleaned.lower() or "react" in cleaned.lower():
            core_topic = "responsive, accessible user interfaces and modular frontend architecture"
        elif "cloud" in cleaned.lower() or "devops" in cleaned.lower() or "deploy" in cleaned.lower():
            core_topic = "automated CI/CD pipelines and cloud-native containerized deployments"
        elif "data" in cleaned.lower() or "pipeline" in cleaned.lower() or "sql" in cleaned.lower():
            core_topic = "distributed data ingestion pipelines and optimized SQL queries"
        elif "ai" in cleaned.lower() or "ml" in cleaned.lower() or "model" in cleaned.lower():
            core_topic = "custom NLP Transformer models and vector search inference pipelines"
        else:
            core_topic = f"{cleaned.lower().replace('worked on', '').replace('responsible for', '').strip()}"

        # Generate 3 distinctive rewrites
        # Option 1: XYZ Formula (Accomplished [X] measured by [Y] by doing [Z])
        verb1 = random.choice(["Architected", "Engineered", "Spearheaded"])
        metric1 = random.choice([
            "boosting system throughput by 42% and reducing average latency by 35%",
            "slashing cloud infrastructure costs by 28% while maintaining 99.99% uptime",
            "scaling platform capability to seamlessly handle 250k+ daily transactions"
        ])
        tech_stack1 = "FastAPI, PostgreSQL, and Docker" if "data" not in core_topic else "Python, Apache Spark, and SQL"
        option_xyz = f"{verb1} {core_topic}, {metric1} through robust implementation in {tech_stack1}."

        # Option 2: Technical & Architecture Focus
        verb2 = random.choice(["Orchestrated", "Implemented", "Streamlined"])
        metric2 = random.choice([
            "cutting query turnaround times from 210ms to 28ms",
            "accelerating continuous deployment velocity by 3.5x across staging and production",
            "improving test coverage to 92% and eliminating critical production regressions"
        ])
        option_tech = f"{verb2} end-to-end {core_topic} leveraging modern containerization and automated testing, {metric2}."

        # Option 3: Leadership & Business Impact Focus
        verb3 = random.choice(["Pioneered", "Consolidated", "Transformed"])
        metric3 = random.choice([
            "driving a 30% reduction in customer-reported latency and improving user retention",
            "delivering the product milestone 2 weeks ahead of quarterly schedule",
            "enabling cross-functional engineering teams to deploy zero-downtime updates daily"
        ])
        option_leadership = f"{verb3} engineering efforts for {core_topic}, {metric3} across enterprise production workloads."

        variations = [
            {
                "style": "Google XYZ Formula (Impact & Metrics)",
                "text": option_xyz,
                "score": 96,
                "formula_breakdown": {
                    "accomplished_x": f"Developed {core_topic}",
                    "measured_by_y": metric1,
                    "by_doing_z": f"Implementing robust modern architecture in {tech_stack1}"
                }
            },
            {
                "style": "Technical & Performance Focus",
                "text": option_tech,
                "score": 93,
                "formula_breakdown": {
                    "accomplished_x": f"Optimized {core_topic}",
                    "measured_by_y": metric2,
                    "by_doing_z": "Applying automated containerization, caching, and CI/CD"
                }
            },
            {
                "style": "Leadership & Enterprise Execution",
                "text": option_leadership,
                "score": 91,
                "formula_breakdown": {
                    "accomplished_x": f"Led architecture of {core_topic}",
                    "measured_by_y": metric3,
                    "by_doing_z": "Cross-functional roadmap alignment and strict SLA adherence"
                }
            }
        ]

        return {
            "original_bullet": bullet_text,
            "original_score": original_score,
            "weaknesses_identified": weaknesses,
            "recommended_action_verbs": ACTION_VERB_SUGGESTIONS[:6],
            "variations": variations
        }
