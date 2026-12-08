from typing import Dict, Any, List, Optional

INTERVIEW_KNOWLEDGE_BASE = {
    "python": {
        "question": "How do Python's Global Interpreter Lock (GIL) and asyncio concurrency model affect high-throughput microservices?",
        "category": "Technical",
        "difficulty": "Mid - Senior",
        "concepts_tested": ["GIL internals", "CPU-bound vs I/O-bound tasks", "asyncio event loop", "multiprocessing vs threading"],
        "model_answer": "The GIL ensures only one native thread executes Python bytecode at a time, preventing multi-core utilization for pure CPU-bound tasks. For I/O-bound web microservices (like FastAPI or async DB calls), asyncio or cooperative multi-threading works exceptionally well because the thread releases control during socket I/O. For CPU-intensive computation, worker processes (via multiprocessing, Celery, or ProcessPoolExecutor) should be used.",
        "talking_points": ["Distinguish between CPU-bound and I/O-bound workloads", "Mention Uvicorn multi-worker process deployment model", "Explain async/await cooperative context switching"]
    },
    "fastapi": {
        "question": "How does FastAPI achieve high performance, and how do you handle database sessions and connection pooling in asynchronous endpoints?",
        "category": "Technical",
        "difficulty": "Mid-Level",
        "concepts_tested": ["Starlette & Pydantic", "Async SQLAlchemy", "Dependency Injection", "Connection pool lifecycle"],
        "model_answer": "FastAPI runs on ASGI (Starlette) and leverages Pydantic for fast parsing and validation. Database sessions should be handled via FastAPI's `Depends` dependency injection using an asynchronous sessionmaker with SQLAlchemy 2.0 or asyncpg. This ensures that DB sessions are automatically scoped per request, cleanly opened and closed via async context managers, and connections are recycled efficiently via connection pooling without leaking resources.",
        "talking_points": ["Explain yield-based dependency injection in FastAPI", "Mention pooling parameters (pool_size, max_overflow)", "Describe preventing N+1 queries using selectinload/joinedload"]
    },
    "react": {
        "question": "How does the React 18 Concurrent Renderer work, and how would you optimize an analytics dashboard suffering from frequent re-renders?",
        "category": "Technical",
        "difficulty": "Mid - Senior",
        "concepts_tested": ["Fiber architecture", "Concurrent features (useTransition, useDeferredValue)", "Memoization", "State colocation"],
        "model_answer": "React 18's Concurrent Mode allows React to interrupt, pause, or resume rendering work to keep the browser responsive. To optimize an analytics dashboard: 1) Colocate state so that local widget changes don't re-render parent trees, 2) Use `useTransition` or `useDeferredValue` for heavy filter/chart recalculations, 3) Memoize expensive computations with `useMemo` and callbacks with `useCallback`, 4) Implement virtualized scrolling for massive table rows (e.g. TanStack Virtual).",
        "talking_points": ["Mention Reconciliation and Fiber nodes", "Explain avoiding unnecessary state in global contexts", "Discuss chart canvas/SVG optimization"]
    },
    "docker": {
        "question": "What strategies do you employ to build secure, minimal, multi-stage production Docker images?",
        "category": "Technical",
        "difficulty": "Mid-Level",
        "concepts_tested": ["Multi-stage builds", "Layer caching", "Non-root security", "Distroless/Alpine base images"],
        "model_answer": "Use multi-stage builds where build tools and dev dependencies remain in the builder stage, and only the compiled artifacts and production dependencies are copied to the runtime image. Order Dockerfile directives from least to most frequently modified to maximize layer caching (copy requirements.txt before application code). Run containers as a non-root user (`USER nonroot`), eliminate package caches, and scan images for CVEs using Trivy or Docker Scout.",
        "talking_points": ["Multi-stage artifact separation", "Security posture (running non-root)", "Image footprint reduction (Alpine/Distroless)"]
    },
    "kubernetes": {
        "question": "How do Horizontal Pod Autoscalers (HPA), Readiness/Liveness probes, and PodDisruptionBudgets guarantee zero-downtime rolling deployments?",
        "category": "Technical",
        "difficulty": "Senior",
        "concepts_tested": ["Kubernetes deployment strategies", "Health checks", "Zero-downtime rolling updates", "HPA metrics"],
        "model_answer": "Readiness probes ensure traffic is only routed to pods that have completed startup routines (DB migrations, cache warming), preventing 502/504 errors during rolling updates. Liveness probes restart deadlocked pods. PodDisruptionBudgets specify the minimum number of healthy pods during voluntary disruptions (node maintenance, cluster upgrades). Combined with HPA (scaling on CPU, memory, or Prometheus custom metrics), the deployment automatically scales and maintains zero downtime.",
        "talking_points": ["Difference between readiness vs liveness probes", "maxSurge and maxUnavailable settings in RollingUpdate", "Graceful shutdown with preStop hooks and SIGTERM handling"]
    },
    "aws": {
        "question": "Describe the architecture of a fault-tolerant, highly available microservice deployed across multiple AWS Availability Zones.",
        "category": "Technical",
        "difficulty": "Senior",
        "concepts_tested": ["VPC & Subnets", "Application Load Balancers", "ECS/EKS multi-AZ", "Multi-AZ RDS & Read Replicas"],
        "model_answer": "The application sits behind an Application Load Balancer spanning public subnets across 3 Availability Zones. Containerized microservices run on Amazon ECS Fargate or EKS across private subnets with auto-scaling groups. Relational data is stored in Amazon RDS PostgreSQL in a Multi-AZ standby configuration with asynchronous Read Replicas. Static assets are served via CloudFront CDN backed by S3, and low-latency cache is handled by multi-node Amazon ElastiCache Redis.",
        "talking_points": ["Public vs Private subnet isolation via NAT Gateways", "Automated RDS Multi-AZ failover", "Defense-in-depth security groups and IAM roles"]
    },
    "postgresql": {
        "question": "How do you diagnose and remediate a slow SQL query in PostgreSQL serving production traffic?",
        "category": "Technical",
        "difficulty": "Mid - Senior",
        "concepts_tested": ["EXPLAIN ANALYZE", "B-Tree vs GIN/GiST indexes", "Seq Scan vs Index Scan", "Autovacuum and connection pooling"],
        "model_answer": "Run `EXPLAIN (ANALYZE, BUFFERS)` to inspect the query execution plan, looking for sequential table scans on large tables, costly nested loops, or excessive disk buffer reads. Remedies include: 1) Adding targeted composite or partial B-Tree indexes matching WHERE and ORDER BY clauses, 2) Rewriting subqueries or eliminating Cartesian joins, 3) Ensuring autovacuum statistics (`ANALYZE`) are up to date, 4) Using connection poolers like PgBouncer to prevent connection starvation.",
        "talking_points": ["Reading EXPLAIN output (Cost, Rows, Actual Time)", "Covering indexes (INCLUDE clause)", "Table partitioning for multi-million row tables"]
    },
    "machine learning": {
        "question": "How do you evaluate and deploy a Sentence-Transformer embedding model into low-latency production inference?",
        "category": "Technical",
        "difficulty": "Senior",
        "concepts_tested": ["Embedding dimensionality", "Quantization (INT8/FP16)", "ONNX runtime", "Vector index search (FAISS/Pinecone)"],
        "model_answer": "Evaluate the model using semantic textual similarity benchmarks (Spearman correlation on STS) and latency profiling. For deployment: 1) Convert PyTorch weights to ONNX format with graph optimization, 2) Apply INT8 dynamic quantization to reduce memory footprint by 4x with minimal accuracy drop, 3) Serve via FastAPI or Triton Inference Server with dynamic batching, 4) Store and index output embeddings in FAISS or Milvus using HNSW graphs for sub-10ms nearest neighbor queries.",
        "talking_points": ["Quantization trade-offs", "ONNX Runtime execution providers", "HNSW vs IVFFlat vector indexing"]
    }
}

GENERIC_SYSTEM_DESIGN = [
    {
        "question": "System Design: Design a high-throughput, low-latency URL Shortener or Analytics Tracking Service (handling 100k writes/sec and 1M reads/sec).",
        "category": "System Design",
        "difficulty": "Senior",
        "concepts_tested": ["Base62 encoding", "Distributed ID generation (Snowflake)", "Write-behind caching", "Database sharding"],
        "model_answer": "Use a global distributed ID generator (Twitter Snowflake) to avoid single-point auto-increment locks, convert IDs to Base62 strings. Deploy stateless API servers behind global Anycast DNS and ALBs. For reads, cache top 20% hot links in a distributed Redis cluster (LRU eviction). For write throughput, append click analytics events to Kafka/Redis Streams, processed asynchronously by background worker consumers into an OLAP database (ClickHouse or BigQuery) for dashboard analytics.",
        "talking_points": ["Capacity estimation (QPS, storage over 5 years)", "Redis caching strategy & cache invalidation", "Event streaming decoupled ingestion"]
    },
    {
        "question": "System Design: Design an Automated Resume Screening & Job Matching Pipeline capable of parsing and scoring 50,000 PDFs daily.",
        "category": "System Design",
        "difficulty": "Senior",
        "concepts_tested": ["Async job queue", "Worker autoscaling", "Vector indexing", "Idempotency"],
        "model_answer": "Resumes uploaded to S3 trigger an event onto Amazon SQS or RabbitMQ. Worker pools running OCR/pdfplumber parse documents asynchronously, storing structured metadata in PostgreSQL and emitting vector embedding requests. Dense vectors are generated and indexed in FAISS/Pinecone. Webhooks notify clients or WebSocket push notifies the frontend upon completion, ensuring web API servers are never blocked by heavy CPU-bound parsing workloads.",
        "talking_points": ["Decoupling file upload from processing via message queues", "Worker autoscaling based on queue depth", "Handling corrupted PDFs gracefully with dead-letter queues"]
    }
]

BEHAVIORAL_QUESTIONS = [
    {
        "question": "Tell me about a time when you experienced a critical production bug or outage. How did you diagnose, mitigate, and prevent recurrence?",
        "category": "Behavioral",
        "difficulty": "All Levels",
        "concepts_tested": ["Incident management", "Blameless post-mortem", "STAR methodology"],
        "model_answer": "Structure response using STAR: Situation (high-traffic feature caused database connection spikes and latency degradation), Task (isolate root cause and restore customer SLA within minutes), Action (rolled back recent deployment, inspected Grafana metrics, identified unindexed query, deployed hotfix with composite index and connection pooling), Result (P99 latency recovered to under 30ms, conducted blameless post-mortem, and added automated query load testing in CI).",
        "talking_points": ["Remain calm and follow systematic rollback/isolation procedures", "Value observability tools (Grafana, Datadog)", "Conduct blameless post-mortems and automate regression guards"]
    },
    {
        "question": "Describe a scenario where you had a strong technical disagreement with a team member or architect regarding technology choice or design.",
        "category": "Behavioral",
        "difficulty": "All Levels",
        "concepts_tested": ["Constructive collaboration", "Data-driven decisions", "Disagree and commit"],
        "model_answer": "Describe a scenario focusing on evidence and user outcomes. Example: Disagreement between implementing a heavy microservice vs an integrated modular monolith. Frame the discussion around benchmarking data, engineering maintenance overhead, and deadline feasibility. Conduct a fast 2-day spike/POC to test assumptions, present findings objectively, and willingly commit to the agreed approach once a team decision was made.",
        "talking_points": ["Focus on objective criteria (benchmarks, SLAs, team capacity) rather than personal preference", "Show willingness to 'disagree and commit'", "Highlight positive final project delivery"]
    }
]

class InterviewPrepService:
    @staticmethod
    def generate_interview_kit(
        candidate_skills: Dict[str, List[str]],
        target_role: Optional[str] = None,
        missing_skills: Optional[List[str]] = None
    ) -> Dict[str, Any]:
        """
        Generates a comprehensive mock interview kit with technical questions targeted
        directly at candidate's skills and missing skills, plus system design and behavioral.
        """
        all_skills = []
        for cat, sk_list in candidate_skills.items():
            all_skills.extend([s.lower() for s in sk_list])

        missing_lower = [m.lower() for m in (missing_skills or [])]

        technical_questions = []

        # Find questions matching candidate's skills
        for tech_key, q_data in INTERVIEW_KNOWLEDGE_BASE.items():
            if tech_key in all_skills or any(tech_key in s for s in all_skills):
                item = dict(q_data)
                item["source"] = f"Candidate Skill: {tech_key.title()}"
                technical_questions.append(item)

        # Also add questions for missing skills to help them prepare
        for tech_key, q_data in INTERVIEW_KNOWLEDGE_BASE.items():
            if tech_key in missing_lower or any(tech_key in m for m in missing_lower):
                if not any(t["question"] == q_data["question"] for t in technical_questions):
                    item = dict(q_data)
                    item["source"] = f"Target Role Requirement: {tech_key.title()}"
                    technical_questions.append(item)

        # Ensure at least 4 technical questions
        if len(technical_questions) < 4:
            for tech_key, q_data in INTERVIEW_KNOWLEDGE_BASE.items():
                if not any(t["question"] == q_data["question"] for t in technical_questions):
                    item = dict(q_data)
                    item["source"] = f"Core Engineering Focus: {tech_key.title()}"
                    technical_questions.append(item)
                if len(technical_questions) >= 5:
                    break

        return {
            "target_role": target_role or "Full-Stack Software Engineer",
            "total_questions": len(technical_questions) + len(GENERIC_SYSTEM_DESIGN) + len(BEHAVIORAL_QUESTIONS),
            "technical_questions": technical_questions[:6],
            "system_design_questions": GENERIC_SYSTEM_DESIGN,
            "behavioral_questions": BEHAVIORAL_QUESTIONS,
            "interview_tips": [
                "Always clarify requirements and edge cases before jumping into solution architecture.",
                "Structure technical answers with: High-level overview -> Trade-offs -> Concrete production example.",
                "Use the STAR method (Situation, Task, Action, Result) for all behavioral scenarios.",
                "Quantify your past achievements (latency reduction %, user scale, test coverage)."
            ]
        }
