import re
from typing import Dict, Any, List, Set
from datetime import datetime

# ==========================================================
# Comprehensive Skills & Technologies Taxonomy
# ==========================================================
SKILL_TAXONOMY = {
    "languages": {
        "python": "Python", "javascript": "JavaScript", "typescript": "TypeScript",
        "java": "Java", "c++": "C++", "cpp": "C++", "c#": "C#", "csharp": "C#",
        "golang": "Go", "go": "Go", "rust": "Rust", "ruby": "Ruby", "php": "PHP",
        "swift": "Swift", "kotlin": "Kotlin", "scala": "Scala", "r": "R",
        "dart": "Dart", "sql": "SQL", "bash": "Bash", "shell": "Shell",
        "html": "HTML5", "html5": "HTML5", "css": "CSS3", "css3": "CSS3"
    },
    "frameworks": {
        "react": "React", "react.js": "React", "reactjs": "React",
        "next.js": "Next.js", "nextjs": "Next.js", "vue": "Vue", "vue.js": "Vue",
        "angular": "Angular", "svelte": "Svelte", "node.js": "Node.js", "nodejs": "Node.js",
        "express": "Express.js", "express.js": "Express.js", "fastapi": "FastAPI",
        "flask": "Flask", "django": "Django", "spring": "Spring Boot",
        "spring boot": "Spring Boot", "asp.net": "ASP.NET", "dotnet": ".NET",
        ".net": ".NET", "ruby on rails": "Ruby on Rails", "rails": "Ruby on Rails",
        "tailwind": "Tailwind CSS", "tailwind css": "Tailwind CSS", "bootstrap": "Bootstrap",
        "graphql": "GraphQL", "rest api": "REST API", "restful": "REST API",
        "redux": "Redux", "zustand": "Zustand", "react native": "React Native",
        "flutter": "Flutter", "electron": "Electron"
    },
    "cloud_devops": {
        "aws": "AWS", "amazon web services": "AWS", "azure": "Azure",
        "gcp": "Google Cloud (GCP)", "google cloud": "Google Cloud (GCP)",
        "docker": "Docker", "kubernetes": "Kubernetes", "k8s": "Kubernetes",
        "terraform": "Terraform", "ansible": "Ansible", "ci/cd": "CI/CD",
        "github actions": "GitHub Actions", "gitlab ci": "GitLab CI",
        "jenkins": "Jenkins", "linux": "Linux", "nginx": "Nginx",
        "helm": "Helm", "prometheus": "Prometheus", "grafana": "Grafana",
        "microservices": "Microservices", "serverless": "Serverless"
    },
    "databases": {
        "postgresql": "PostgreSQL", "postgres": "PostgreSQL", "mysql": "MySQL",
        "mongodb": "MongoDB", "redis": "Redis", "sqlite": "SQLite",
        "elasticsearch": "Elasticsearch", "dynamodb": "DynamoDB",
        "cassandra": "Cassandra", "neo4j": "Neo4j", "supabase": "Supabase",
        "firebase": "Firebase", "snowflake": "Snowflake", "bigquery": "BigQuery"
    },
    "ai_data": {
        "machine learning": "Machine Learning", "deep learning": "Deep Learning",
        "nlp": "Natural Language Processing (NLP)", "natural language processing": "NLP",
        "computer vision": "Computer Vision", "pytorch": "PyTorch", "tensorflow": "TensorFlow",
        "keras": "Keras", "scikit-learn": "Scikit-Learn", "sklearn": "Scikit-Learn",
        "pandas": "Pandas", "numpy": "NumPy", "scipy": "SciPy", "opencv": "OpenCV",
        "huggingface": "Hugging Face", "transformers": "Transformers",
        "langchain": "LangChain", "llm": "LLMs", "large language models": "LLMs",
        "rag": "RAG", "vector databases": "Vector Databases", "faiss": "FAISS",
        "pinecone": "Pinecone", "chromadb": "ChromaDB", "airflow": "Airflow",
        "spark": "Apache Spark", "kafka": "Kafka", "dbt": "dbt", "etl": "ETL"
    },
    "tools": {
        "git": "Git", "github": "GitHub", "gitlab": "GitLab", "jira": "Jira",
        "postman": "Postman", "figma": "Figma", "webpack": "Webpack", "vite": "Vite",
        "vitest": "Vitest", "jest": "Jest", "pytest": "PyTest", "cypress": "Cypress",
        "selenium": "Selenium", "vscode": "VS Code"
    },
    "soft_skills": {
        "leadership": "Leadership", "team collaboration": "Team Collaboration",
        "collaboration": "Collaboration", "communication": "Communication",
        "problem solving": "Problem Solving", "critical thinking": "Critical Thinking",
        "agile": "Agile / Scrum", "scrum": "Scrum", "mentoring": "Mentorship",
        "project management": "Project Management", "system design": "System Design",
        "code review": "Code Review", "adaptability": "Adaptability"
    }
}

# Strong Action Verbs for ATS & Impact Analysis
ACTION_VERBS = {
    "architected", "spearheaded", "engineered", "optimized", "implemented",
    "streamlined", "reduced", "scaled", "deployed", "automated", "designed",
    "developed", "orchestrated", "accelerated", "enhanced", "executed",
    "transformed", "integrated", "delivered", "mentored", "pioneered",
    "consolidated", "resolved", "boosted", "built", "authored", "led"
}

# Degree Patterns
DEGREE_PATTERNS = [
    r"\b(?:b\.?s\.?|b\.?tech\.?|b\.?e\.?|bachelor(?:'s)?)\s+(?:of\s+[A-Za-z\s]+)?",
    r"\b(?:m\.?s\.?|m\.?tech\.?|m\.?e\.?|master(?:'s)?|mba)\s+(?:of\s+[A-Za-z\s]+)?",
    r"\b(?:ph\.?d\.?|doctorate|doctor of philosophy)\b",
    r"\b(?:associate(?:'s)?\s+degree)\b"
]

COMMON_ROLES = [
    "Full-Stack Engineer", "Full Stack Developer", "Backend Engineer", "Backend Developer",
    "Frontend Engineer", "Frontend Developer", "Software Engineer", "Senior Software Engineer",
    "Staff Software Engineer", "Principal Engineer", "Lead Developer", "AI Engineer",
    "Machine Learning Engineer", "Data Scientist", "Data Engineer", "DevOps Engineer",
    "Cloud Architect", "Security Engineer", "Product Manager", "Engineering Manager",
    "Mobile Developer", "iOS Developer", "Android Developer", "QA Engineer", "Solutions Architect"
]

class NLPExtractor:
    @staticmethod
    def extract_candidate_info(text: str) -> Dict[str, Any]:
        """
        Extract candidate contact details: email, phone, links, and candidate name heuristic.
        """
        email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b', text)
        email = email_match.group(0) if email_match else None

        # Phone regex (standard US/international variants)
        phone_match = re.search(r'(?:(?:\+?1\s*(?:[.-]\s*)?)?(?:\(\s*([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9])\s*\)|([2-9]1[02-9]|[2-9][02-8]1|[2-9][02-8][02-9]))\s*(?:[.-]\s*)?)?([2-9]1[02-9]|[2-9][02-9]1|[2-9][02-9]{2})\s*(?:[.-]\s*)?([0-9]{4})(?:\s*(?:#|x\.?|ext\.?|extension)\s*(\d+))?|\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}', text)
        phone = phone_match.group(0).strip() if phone_match and len(phone_match.group(0).strip()) >= 10 else None

        # Links extraction
        linkedin_match = re.search(r'(?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|company)\/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        github_match = re.search(r'(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_-]+)', text, re.IGNORECASE)
        portfolio_match = re.search(r'(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]+\.(?:io|me|dev|app|com|org|net))(?:\/[^\s]*)?', text, re.IGNORECASE)

        links = {}
        if linkedin_match:
            links["linkedin"] = linkedin_match.group(0)
        if github_match:
            links["github"] = github_match.group(0)
        if portfolio_match and "linkedin" not in portfolio_match.group(0) and "github" not in portfolio_match.group(0):
            links["portfolio"] = portfolio_match.group(0)

        # Name extraction heuristic: First prominent capitalized line before email or top 3 lines
        name = NLPExtractor._extract_name(text)

        return {
            "name": name,
            "email": email,
            "phone": phone,
            "links": links
        }

    @staticmethod
    def _extract_name(text: str) -> str:
        lines = [line.strip() for line in text.splitlines() if line.strip()]
        for line in lines[:5]:
            # Skip if contains email, URL, or common heading words
            if "@" in line or "http" in line or "resume" in line.lower() or "curriculum" in line.lower():
                continue
            # If line is 2-4 words, mostly alphabetic, likely candidate name
            words = line.split()
            if 2 <= len(words) <= 4 and all(w.isalpha() or w.replace(".", "").isalpha() for w in words):
                return line.title()
        return lines[0].title() if lines else "Candidate Profile"

    @staticmethod
    def extract_skills(text: str) -> Dict[str, List[str]]:
        """
        Extract categorized skills based on taxonomy dictionary matching.
        """
        lower_text = text.lower()
        extracted: Dict[str, Set[str]] = {
            "languages": set(),
            "frameworks": set(),
            "cloud_devops": set(),
            "databases": set(),
            "ai_data": set(),
            "tools": set(),
            "soft_skills": set()
        }

        for category, skill_map in SKILL_TAXONOMY.items():
            for alias, canonical_name in skill_map.items():
                # Word boundary matching to avoid false positives (e.g., 'go', 'c', 'r')
                if len(alias) <= 3:
                    pattern = r'(?:\b|(?<=[^a-zA-Z0-9]))' + re.escape(alias) + r'(?:\b|(?=[^a-zA-Z0-9]))'
                else:
                    pattern = r'\b' + re.escape(alias) + r'\b'

                if re.search(pattern, lower_text):
                    extracted[category].add(canonical_name)

        # Convert sets to sorted lists
        return {cat: sorted(list(skills)) for cat, skills in extracted.items()}

    @staticmethod
    def extract_education(text: str, sections: Dict[str, str]) -> List[Dict[str, Any]]:
        """
        Extract degrees, institutions, and graduation years.
        """
        edu_text = sections.get("education", text)
        results = []
        lines = edu_text.splitlines()

        for pattern in DEGREE_PATTERNS:
            for match in re.finditer(pattern, edu_text, re.IGNORECASE):
                degree = match.group(0).strip()
                # Find nearby year (e.g., 2018 - 2022, 2023)
                start_context = max(0, match.start() - 50)
                end_context = min(len(edu_text), match.end() + 100)
                context = edu_text[start_context:end_context]

                year_match = re.search(r'\b(19\d{2}|20\d{2})\b', context)
                year = year_match.group(0) if year_match else None

                # Find institution keyword
                inst_match = re.search(r'([A-Za-z\s]+(?:University|Institute|College|Academy|School|Polytechnic))', context, re.IGNORECASE)
                institution = inst_match.group(1).strip() if inst_match else "Recognized University / Institute"

                results.append({
                    "degree": degree.title(),
                    "institution": institution,
                    "year": year
                })

        # Deduplicate results
        unique_results = []
        seen = set()
        for r in results:
            key = (r["degree"].lower()[:15], r.get("institution", "").lower()[:15])
            if key not in seen:
                seen.add(key)
                unique_results.append(r)

        if not unique_results and "education" in sections:
            # Fallback if no specific degree keyword matched
            unique_results.append({
                "degree": "Higher Education / Degree",
                "institution": "Relevant Academic Institution",
                "year": None
            })

        return unique_results

    @staticmethod
    def extract_experience(text: str, sections: Dict[str, str]) -> Dict[str, Any]:
        """
        Extract estimated years of experience and identified job roles.
        """
        exp_text = sections.get("experience", text)
        
        # 1. Look for explicit mentions (e.g., "5+ years of experience")
        explicit_years = []
        for m in re.finditer(r'(\d+)\+?\s*(?:years?|yrs?)(?:\s+of\s+experience)?', text, re.IGNORECASE):
            try:
                val = int(m.group(1))
                if val <= 35:  # Realistic bound
                    explicit_years.append(val)
            except ValueError:
                pass

        # 2. Date ranges calculation (e.g., "2020 - 2024", "Jan 2019 - Present")
        year_ranges = list(re.finditer(r'\b(20\d{2}|19\d{2})\s*(?:-|–|to)\s*(20\d{2}|present|current)\b', text, re.IGNORECASE))
        calculated_years = 0
        current_year = datetime.now().year

        for r in year_ranges:
            start_yr = int(r.group(1))
            end_val = r.group(2).lower()
            end_yr = current_year if ("present" in end_val or "current" in end_val) else int(end_val)
            diff = max(0, end_yr - start_yr)
            calculated_years += min(diff, 10)  # Capped per role

        estimated_years = max(explicit_years) if explicit_years else max(calculated_years, 1)

        # 3. Detect known roles
        detected_roles = []
        for role in COMMON_ROLES:
            if re.search(r'\b' + re.escape(role) + r'\b', text, re.IGNORECASE):
                detected_roles.append(role)

        # 4. Extract bullet items from experience
        bullet_points = []
        for line in exp_text.splitlines():
            line_s = line.strip()
            if line_s.startswith(('•', '-', '*', '►', '▪', '–')) and len(line_s) > 20:
                bullet_points.append(line_s.lstrip('•-*►▪– ').strip())

        return {
            "estimated_years": estimated_years,
            "detected_roles": detected_roles[:5],
            "total_experience_items": len(bullet_points),
            "sample_highlights": bullet_points[:4]
        }

    @staticmethod
    def extract_projects(text: str, sections: Dict[str, str]) -> List[Dict[str, Any]]:
        """
        Extract projects with technologies used and descriptions.
        """
        proj_text = sections.get("projects", "")
        if not proj_text:
            return []

        projects = []
        chunks = re.split(r'\n\s*\n', proj_text)

        for chunk in chunks:
            lines = [l.strip() for l in chunk.splitlines() if l.strip()]
            if not lines:
                continue

            title = lines[0].lstrip('•-*►▪– ').strip()
            desc = " ".join(lines[1:]) if len(lines) > 1 else ""

            # Detect technologies mentioned in project
            proj_skills = []
            lower_chunk = chunk.lower()
            for cat, smap in SKILL_TAXONOMY.items():
                for alias, canonical in smap.items():
                    if len(alias) > 2 and alias in lower_chunk:
                        proj_skills.append(canonical)

            projects.append({
                "title": title[:60],
                "description": desc[:200] if desc else "Project development and execution.",
                "technologies": sorted(list(set(proj_skills)))[:6]
            })

        return projects[:5]

    @staticmethod
    def analyze_impact_and_metrics(text: str) -> Dict[str, Any]:
        """
        Analyze quantitative impact metrics and strong action verbs.
        """
        lower_text = text.lower()

        # Count action verbs
        matched_verbs = set()
        for verb in ACTION_VERBS:
            if re.search(r'\b' + re.escape(verb) + r'\b', lower_text):
                matched_verbs.add(verb.capitalize())

        # Count quantitative metrics (e.g., 25%, $50K, 10x, 500+ users, 99.9% uptime)
        metric_matches = re.findall(r'(\d+(?:\.\d+)?%\s*|\$\d+(?:,\d+)*(?:k|m|b)?\b|\b\d+x\b|\b\d+\+\s*(?:users|clients|requests|endpoints|qps)\b)', lower_text)

        return {
            "action_verbs_count": len(matched_verbs),
            "matched_action_verbs": sorted(list(matched_verbs)),
            "quantitative_metrics_count": len(metric_matches),
            "has_metrics": len(metric_matches) > 0,
            "sample_metrics": [m.strip() for m in metric_matches[:5]]
        }
