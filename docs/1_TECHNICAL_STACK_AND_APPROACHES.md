# 🛠️ DOCUMENT 1: Technical Stack, Architecture & Implementation Approaches
**Project:** AI-Powered Resume Analyzer & Job Recommendation System  
**Evaluation Phase:** Milestone 1 (30% Project Completion)  
**Target Audience:** Academic / Technical Judges & Evaluators

---

## 1. 🏗️ High-Level System Architecture

The application is structured as a decoupled, production-grade client-server system featuring an asynchronous REST API backend, an intelligent NLP extraction & embedding engine, an automated multi-factor scoring algorithm, and a responsive reactive dashboard.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER (FRONTEND)                   │
│      React (Vite) + Tailwind CSS + Recharts + Lucide Icons             │
│   [Executive Summary] [100-pt Radial Gauge] [Skill Gap Visualizer]     │
│   [Live Job Matcher]  [Custom JD Matcher]   [Market Trends Chart]      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTP / JSON REST APIs (Axios)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                         APPLICATION LAYER (BACKEND)                    │
│                        FastAPI (Python 3.13) + Uvicorn                 │
│   • CORS Middleware       • Lifespan Seeder       • SQLite / SQLAlchemy│
└───────────┬───────────────────────┬───────────────────────┬────────────┘
            │                       │                       │
            ▼                       ▼                       ▼
┌───────────────────────┐ ┌───────────────────┐ ┌────────────────────────┐
│   PARSING & NLP       │ │  SCORING ENGINE   │ │  SEMANTIC MATCHER      │
│ • pdfplumber / pypdf  │ │ • 100-Point Model │ │ • Sentence-Transformer │
│ • Regex Entity Parser │ │ • 4 Core Dims     │ │   (all-MiniLM-L6-v2)   │
│ • 300+ Skill Taxonomy │ │ • Action Verbs &  │ │ • Cosine Similarity    │
│ • Section Segmenter   │ │   Metrics Impact  │ │ • Skill Gap Analyzer   │
└───────────────────────┘ └───────────────────┘ └────────────────────────┘
```

---

## 2. 🧰 Detailed Technical Stack

### A. Frontend & UI Engineering
| Component | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Framework** | React.js | `18.3.1` | Component-based, reactive state management for real-time candidate score updates. |
| **Build Tool** | Vite | `5.3.1` | Ultra-fast HMR (Hot Module Replacement) and optimized tree-shaken production bundles. |
| **Styling** | Tailwind CSS | `3.4.4` | Executive, minimalist design system (`#0F172A`, `#1E293B`, `#F8FAFC`) without heavy dark neons. |
| **Visualizations**| Recharts | `2.12.7` | SVG-based responsive bar charts and dimensional mastery gauges. |
| **Icons** | Lucide React | `0.395.0` | Lightweight, scalable vector iconography for clean ATS metrics and badges. |
| **HTTP Client** | Axios | `1.7.2` | Configured with timeout management, multipart/form-data upload, and global error interceptors. |

---

### B. Backend & API Services
| Component | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Web Framework**| FastAPI | `0.110.0` | High-throughput asynchronous REST API with automatic OpenAPI (Swagger) documentation. |
| **ASGI Server** | Uvicorn | `0.29.0` | Lightning-fast asynchronous server implementation for concurrent requests. |
| **Data Models** | Pydantic v2 | `2.6.0` | Strict type validation, serialization, and JSON schema generation for payloads. |
| **ORM** | SQLAlchemy | `2.0.52` | Relational database mapping for persistence of parsed resumes, job specs, and evaluations. |
| **Database** | SQLite | `v3` | Lightweight, zero-config local relational storage for candidate analyses and indexed jobs. |

---

### C. AI, Natural Language Processing & Document Parsing
| Library / Model | Category | Functionality in Project |
| :--- | :--- | :--- |
| **`pdfplumber` & `pypdf`** | Document Ingestion | Low-level text extraction, unicode bullet cleansing, structural coordinate reading, and noisy header/footer removal. |
| **`Sentence-Transformers`** (`all-MiniLM-L6-v2`) | Dense Vector Embeddings | Maps raw resume text and job specifications into 384-dimensional dense semantic vector spaces to measure deep contextual similarity. |
| **`Scikit-Learn`** | Machine Learning / TF-IDF | Fallback vectorization and exact Cosine Similarity metric computation (`cosine_similarity`). |
| **Regex & Custom Taxonomy** | Deterministic Entity Extraction | Categorizes candidate skills across 300+ technologies (Languages, Frameworks, Cloud, Databases, AI, Tools, Soft Skills). |
| **NumPy & Pandas** | Vector & Data Operations | Efficient linear algebra dot-products, array normalization, and market trend aggregation. |

---

## 3. ⚙️ Technical Approaches & Algorithms

### 1. Robust Document Ingestion & Section Segmentation
- **Dual-Engine Ingestion Pipeline**: Ingests multi-page PDFs using `pdfplumber`; if structural layout corruption occurs, smoothly cascades to `pypdf`.
- **Text Normalization**: Strips non-printable ASCII control codes, standardizes erratic unicode dashes/bullets (`•`, `*`, `▪`, `►`), and collapses redundant whitespace.
- **Dynamic Boundary Detection**: Employs regular expression heading markers (`(?i)(?:^|\n)\s*(?:[0-9\.\-\*•]+\s*)?(skills|experience|education|projects)`) to split unformatted text into logical candidate sections.

---

### 2. Multi-Tier Skill Taxonomy Extraction
- Traditional keyword searches yield false positives (e.g., matching "go" from "good communication", or "r" from "reading").
- **Approach**: Implemented boundary-aware Regex alias mapping (`(?:\b|(?<=[^a-zA-Z0-9]))alias(?:\b|(?=[^a-zA-Z0-9]))`) backed by a curated 7-category taxonomy dictionary:
  1. Programming Languages (`Python`, `TypeScript`, `Go`, `Java`, `C++`, etc.)
  2. Web Frameworks & Libraries (`React`, `FastAPI`, `Next.js`, `Django`, `Node.js`, etc.)
  3. Cloud & DevOps (`AWS`, `Docker`, `Kubernetes`, `Terraform`, `CI/CD`, etc.)
  4. Databases & Caching (`PostgreSQL`, `Redis`, `MongoDB`, `Elasticsearch`, etc.)
  5. AI / ML & Data Science (`PyTorch`, `Transformers`, `NLP`, `LangChain`, `Pandas`, etc.)
  6. Developer Tools (`Git`, `Postman`, `Vite`, `Jest`, `PyTest`, etc.)
  7. Soft Skills & Leadership (`System Design`, `Agile`, `Mentorship`, `Problem Solving`)

---

### 3. 100-Point Multi-Dimensional Scoring Algorithm
The scoring engine evaluates resumes against 4 objective hiring criteria:
$$\text{Total Quality Score} = S_{\text{skills}} (30) + S_{\text{impact}} (20) + S_{\text{formatting}} (20) + S_{\text{depth}} (30)$$

1. **Skill Match & Diversity ($S_{\text{skills}} \le 30$)**:
   - Skill Volume: Evaluates density of verified technical keywords (ideal: 15–25 skills).
   - Category Balance: Measures cross-functional mastery across languages, cloud, DBs, and tools.
2. **Action Verbs & Impact Keywords ($S_{\text{impact}} \le 20$)**:
   - Power Verb Frequency: Detects strong action verbs (`Architected`, `Spearheaded`, `Engineered`, `Optimized`).
   - Quantified Metrics: Parses numerical outcomes (%, \$, throughput multipliers, latency reductions).
3. **Formatting & Section Completeness ($S_{\text{formatting}} \le 20$)**:
   - Checks presence of contact identifiers (Email, Phone, LinkedIn, GitHub, Portfolio).
   - Validates existence of standard ATS sections (Education, Experience, Projects, Skills) and checks total word length.
4. **Project & Experience Depth ($S_{\text{depth}} \le 30$)**:
   - Evaluates estimated years of experience, seniority progression, and detailed project portfolios.

---

### 4. Hybrid Semantic Matching & Skill Gap Analysis
Matching is computed using a 50/50 hybrid weighting between **Dense Semantic Vector Similarity** and **Taxonomy Keyword Coverage**:

$$\text{Hybrid Match Score} = 0.50 \times \text{CosineSimilarity}(\vec{V}_{\text{resume}}, \vec{V}_{\text{job}}) + 0.50 \times \left( \frac{|\text{CandidateSkills} \cap \text{RequiredJobSkills}|}{|\text{RequiredJobSkills}|} \right)$$

- **Dense Embedding**: $\vec{V} = \text{SentenceTransformer}(\text{all-MiniLM-L6-v2})$ produces high-dimensional contextual embeddings of the full resume and job specification.
- **Skill Gap Categorization**: Partitions job requirements into **Matched Skills** (green) and **Missing / Recommended Upskill Focus** (amber) with role-tailoring suggestions.

---

## 4. 🚀 Codebase Organization

```
resume-analyzer-system/
├── backend/
│   ├── app/
│   │   ├── api/endpoints/
│   │   │   ├── resume.py         # Upload, sample load, custom JD match endpoints
│   │   │   ├── jobs.py           # Job listings, semantic recommendations
│   │   │   └── analytics.py      # Market tech trends & score benchmarks
│   │   ├── core/config.py        # System environment & CORS settings
│   │   ├── db/
│   │   │   ├── database.py       # SQLAlchemy engine & session factory
│   │   │   └── models.py         # ResumeAnalysis & Job ORM models
│   │   ├── services/
│   │   │   ├── pdf_parser.py     # PDF text extraction & cleaning
│   │   │   ├── nlp_extractor.py  # Regex entity & 300+ skill taxonomy extractor
│   │   │   ├── scorer.py         # 100-point multi-factor resume scoring engine
│   │   │   └── matcher.py        # Sentence-Transformers semantic matcher
│   │   └── main.py               # FastAPI entry point & DB lifespan seeder
│   ├── data/sample_jobs.json     # 10+ realistic software engineering job postings
│   ├── sample_resumes/           # Generated test PDF resumes
│   └── requirements.txt          # Python dependencies
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx            # Header & real-time candidate status
    │   │   ├── FileUpload.jsx        # Drag-and-drop PDF & 1-click sample loader
    │   │   ├── ScoreCard.jsx         # Radial score gauge & 4-dimension breakdown
    │   │   ├── ExecutiveSummary.jsx  # Candidate details, links, & highlights
    │   │   ├── ExtractedSkills.jsx   # Categorized taxonomy skill chips
    │   │   ├── SkillGapChart.jsx     # Recharts visual mastery & match graphs
    │   │   ├── JobRecommendations.jsx# Match % cards & skill gap visualizer
    │   │   ├── CustomJobMatcher.jsx  # Real-time user JD comparison
    │   │   └── AnalyticsView.jsx     # Market tech demand trends
    │   ├── pages/
    │   │   ├── Dashboard.jsx         # Executive view
    │   │   └── JobDetails.jsx        # Drill-down job specification view
    │   ├── services/api.js           # Central Axios client
    │   ├── App.jsx                   # Root application state & navigation
    │   └── main.jsx                  # React DOM mount
    ├── package.json
    └── tailwind.config.js
```
