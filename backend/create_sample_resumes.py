import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

os.makedirs("sample_resumes", exist_ok=True)

def create_resume_pdf(filename: str, name: str, contact: str, summary: str, skills: list, exp: list, edu: list, projects: list):
    doc = SimpleDocTemplate(
        f"sample_resumes/{filename}",
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=35,
        bottomMargin=35
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor('#0F172A')
    )
    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#475569')
    )
    h2_style = ParagraphStyle(
        'DocH2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor('#1E293B'),
        spaceBefore=8,
        spaceAfter=3
    )
    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#1E293B')
    )
    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#334155'),
        leftIndent=12
    )

    story = []

    # Name and Contact
    story.append(Paragraph(name, title_style))
    story.append(Paragraph(contact, contact_style))
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#CBD5E1'), spaceAfter=8))

    # Summary
    story.append(Paragraph("PROFESSIONAL SUMMARY", h2_style))
    story.append(Paragraph(summary, body_style))
    story.append(Spacer(1, 6))

    # Skills
    story.append(Paragraph("TECHNICAL SKILLS", h2_style))
    for s in skills:
        story.append(Paragraph(f"• {s}", bullet_style))
    story.append(Spacer(1, 6))

    # Experience
    story.append(Paragraph("WORK EXPERIENCE", h2_style))
    for e in exp:
        story.append(Paragraph(f"<b>{e['role']}</b> | {e['company']} ({e['dates']})", body_style))
        for b in e['bullets']:
            story.append(Paragraph(f"• {b}", bullet_style))
        story.append(Spacer(1, 4))

    # Education
    story.append(Paragraph("EDUCATION", h2_style))
    for ed in edu:
        story.append(Paragraph(f"<b>{ed['degree']}</b> - {ed['school']} ({ed['year']})", body_style))
    story.append(Spacer(1, 6))

    # Projects
    story.append(Paragraph("KEY PROJECTS", h2_style))
    for p in projects:
        story.append(Paragraph(f"<b>{p['title']}</b>: {p['desc']}", body_style))
        story.append(Spacer(1, 2))

    doc.build(story)
    print(f"Generated sample_resumes/{filename}")

if __name__ == "__main__":
    # 1. Full Stack Resume
    create_resume_pdf(
        filename="Alex_Morgan_Senior_FullStack.pdf",
        name="Alex Morgan",
        contact="San Francisco, CA • alex.morgan.dev@gmail.com • (415) 890-3421 • linkedin.com/in/alexmorgan-dev • github.com/alexmorgandev",
        summary="Senior Full-Stack Engineer with 5+ years of experience building resilient cloud-native applications with React, TypeScript, Python FastAPI, and PostgreSQL. Spearheaded distributed microservices handling 500k+ DAU with 99.95% uptime.",
        skills=[
            "Languages: Python, TypeScript, JavaScript, Go, SQL, Bash, HTML5, CSS3",
            "Frameworks: React, Next.js, FastAPI, Node.js, Express.js, Tailwind CSS, Redux",
            "Cloud & DevOps: AWS (ECS, S3, RDS), Docker, Kubernetes, Terraform, CI/CD, GitHub Actions",
            "Databases: PostgreSQL, Redis, MongoDB, Elasticsearch"
        ],
        exp=[
            {
                "role": "Senior Full-Stack Engineer",
                "company": "Nexus Core Technologies",
                "dates": "Jan 2021 – Present",
                "bullets": [
                    "Architected and deployed 12+ asynchronous microservices in FastAPI and PostgreSQL, boosting throughput by 42%.",
                    "Spearheaded frontend revamp using React and Tailwind CSS, reducing page load times by 35%.",
                    "Orchestrated Docker and Kubernetes CI/CD deployment pipelines on AWS, accelerating release velocity from bi-weekly to daily.",
                    "Engineered automated Redis caching strategy that slashed average database query latency from 180ms to 24ms."
                ]
            },
            {
                "role": "Software Engineer",
                "company": "CloudScale Innovations",
                "dates": "Jun 2018 – Dec 2020",
                "bullets": [
                    "Engineered RESTful APIs and background ETL workers in Python and Django processing 2M+ records daily.",
                    "Implemented comprehensive test suites with PyTest and Jest, boosting test coverage to 91%."
                ]
            }
        ],
        edu=[{"degree": "Bachelor of Science in Computer Science", "school": "University of California, Berkeley", "year": "2014 – 2018"}],
        projects=[
            {"title": "AI Resume Intelligence Platform", "desc": "Full-stack semantic matching engine built with React, FastAPI, Sentence-Transformers, and SQLite."},
            {"title": "High-Throughput Stream Processor", "desc": "Distributed event processing engine using Go, Redis Streams, and PostgreSQL."}
        ]
    )

    # 2. AI / ML Resume
    create_resume_pdf(
        filename="Elena_Rostova_AI_ML_Engineer.pdf",
        name="Elena Rostova",
        contact="New York, NY • elena.rostova.ai@gmail.com • (212) 555-0144 • linkedin.com/in/elena-rostova-ai • github.com/elena-ai",
        summary="AI & Natural Language Processing Engineer with 4+ years of specialized experience in Transformer architectures, vector databases, RAG systems, and PyTorch deep learning pipelines. Optimized inference latency by 45% using ONNX runtime.",
        skills=[
            "AI/ML & NLP: PyTorch, Transformers, Hugging Face, NLP, Scikit-Learn, LangChain, Deep Learning, FAISS, Pinecone",
            "Languages: Python, C++, SQL, Bash",
            "Frameworks & Backend: FastAPI, Flask, Docker, Git, MLflow",
            "Cloud: AWS (SageMaker, EC2, S3), Triton Inference Server"
        ],
        exp=[
            {
                "role": "AI / Machine Learning Engineer",
                "company": "NeuralEdge Technologies",
                "dates": "2021 – Present",
                "bullets": [
                    "Developed and deployed custom Sentence-Transformers embeddings for semantic search over 10M+ documents.",
                    "Engineered RAG pipelines with LangChain and Pinecone vector database, improving retrieval accuracy by 28%.",
                    "Optimized model inference latency by 45% using ONNX runtime and TensorRT in FastAPI microservices."
                ]
            }
        ],
        edu=[{"degree": "Master of Science in Artificial Intelligence", "school": "Columbia University", "year": "2019 – 2021"}],
        projects=[
            {"title": "Semantic Document QA Engine", "desc": "Enterprise question-answering system using Hugging Face Transformers and FAISS."},
            {"title": "Multi-Modal Image Search", "desc": "CLIP-based embedding search engine built with PyTorch and FastAPI."}
        ]
    )
