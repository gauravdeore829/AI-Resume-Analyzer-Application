from typing import Dict, Any, List, Optional

SKILL_CURRICULUM_DATA = {
    "kubernetes": {
        "title": "Kubernetes & Container Orchestration",
        "category": "Cloud & DevOps",
        "estimated_hours": "30 Hours (3-4 Weeks)",
        "prerequisites": ["Docker", "Linux CLI", "Networking basics"],
        "curated_resources": [
            {"title": "Official Kubernetes Documentation & Interactive Katacoda Tutorials", "type": "Documentation", "url": "https://kubernetes.io/docs/home/"},
            {"title": "Certified Kubernetes Administrator (CKA) by Mumshad Mannambeth", "type": "Video Course", "url": "https://kodekloud.com/courses/certified-kubernetes-administrator-cka/"},
            {"title": "Kubernetes Full Course (freeCodeCamp 4-Hour Bootcamp)", "type": "Free Course", "url": "https://www.youtube.com/watch?v=X48VuDVv0do"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "Architecture, Pods, Deployments, ReplicaSets & Namespaces"},
            {"week": "Week 2", "topic": "Cluster Networking, Services (ClusterIP, NodePort, LoadBalancer), and Ingress Controllers"},
            {"week": "Week 3", "topic": "ConfigMaps, Secrets, PersistentVolumes, and Helm 3 Package Management"},
            {"week": "Week 4", "topic": "HPA Autoscaling, Prometheus Monitoring, and Multi-Cluster GitOps with ArgoCD"}
        ],
        "portfolio_project": "Deploy a multi-tier microservices application (React + FastAPI + Redis) to a local Minikube/Kind cluster with custom Helm charts, HPA autoscaling, and an Ingress controller."
    },
    "docker": {
        "title": "Docker Containerization & Multi-Stage Builds",
        "category": "DevOps",
        "estimated_hours": "15 Hours (1-2 Weeks)",
        "prerequisites": ["Basic command-line navigation"],
        "curated_resources": [
            {"title": "Docker Official Getting Started Guide", "type": "Documentation", "url": "https://docs.docker.com/get-started/"},
            {"title": "Docker Tutorial for Beginners (TechWorld with Nana)", "type": "Free Tutorial", "url": "https://www.youtube.com/watch?v=3c-iBn73dDE"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "Images, Containers, Volumes, Port Mapping, and Dockerfiles"},
            {"week": "Week 2", "topic": "Multi-stage builds, non-root security, and Docker Compose for local microservices orchestration"}
        ],
        "portfolio_project": "Containerize a full-stack web application using multi-stage builds to reduce image footprint under 100MB, orchestrating Postgres, Redis, backend, and frontend via docker-compose."
    },
    "aws": {
        "title": "Amazon Web Services (AWS) Cloud Architecture",
        "category": "Cloud Computing",
        "estimated_hours": "40 Hours (4 Weeks)",
        "prerequisites": ["Basic Networking, Linux"],
        "curated_resources": [
            {"title": "AWS Skill Builder & Cloud Practitioner Free Path", "type": "Official Learning", "url": "https://explore.skillbuilder.aws/"},
            {"title": "AWS Certified Solutions Architect Associate (Stephane Maarek)", "type": "Course", "url": "https://learn.cantrill.io/"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "IAM Security, VPC Architecture, Public/Private Subnets, and NAT Gateways"},
            {"week": "Week 2", "topic": "EC2, Auto Scaling Groups, Application Load Balancers, and S3 Storage Classes"},
            {"week": "Week 3", "topic": "RDS Multi-AZ, DynamoDB, and Serverless compute with AWS Lambda & API Gateway"},
            {"week": "Week 4", "topic": "CloudWatch Observability, CloudFormation / Terraform IaC, and AWS ECS/EKS"}
        ],
        "portfolio_project": "Architect an enterprise resilient web service with a custom VPC, ALB, multi-AZ RDS PostgreSQL database, and automated S3 backups using Terraform."
    },
    "pytorch": {
        "title": "PyTorch Deep Learning & Neural Architectures",
        "category": "AI / Machine Learning",
        "estimated_hours": "35 Hours (4 Weeks)",
        "prerequisites": ["Python, Linear Algebra, NumPy"],
        "curated_resources": [
            {"title": "Deep Learning with PyTorch: A 60 Minute Blitz", "type": "Documentation", "url": "https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html"},
            {"title": "Practical Deep Learning for Coders (fast.ai)", "type": "Free Course", "url": "https://course.fast.ai/"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "Tensors, Autograd, Dataset / DataLoader pipelines, and loss functions"},
            {"week": "Week 2", "topic": "Feedforward networks, CNNs for computer vision, and hyperparameter tuning"},
            {"week": "Week 3", "topic": "Transfer learning, pre-trained models, and Transformer fine-tuning with Hugging Face"},
            {"week": "Week 4", "topic": "Model export with TorchScript, ONNX quantization, and deployment via FastAPI"}
        ],
        "portfolio_project": "Train and fine-tune a BERT-based text classifier or Sentence-Transformer model, export it to ONNX, and deploy it as a high-speed inference REST API."
    },
    "graphql": {
        "title": "GraphQL API Architecture & Federation",
        "category": "Backend Engineering",
        "estimated_hours": "15 Hours (2 Weeks)",
        "prerequisites": ["REST APIs, JavaScript/Python"],
        "curated_resources": [
            {"title": "Official GraphQL Guides & Tutorials", "type": "Documentation", "url": "https://graphql.org/learn/"},
            {"title": "Apollo Odyssey GraphQL Learning Platform", "type": "Interactive Course", "url": "https://www.apollographql.com/tutorials/"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "Schemas, Queries, Mutations, Resolvers, and Type Definitions"},
            {"week": "Week 2", "topic": "Solving N+1 problems with DataLoader, Authentication, Subscriptions, and Apollo Federation"}
        ],
        "portfolio_project": "Build an e-commerce GraphQL API using Strawberry/Apollo, implementing DataLoader batching to eliminate N+1 queries."
    },
    "terraform": {
        "title": "Terraform Infrastructure as Code (IaC)",
        "category": "DevOps",
        "estimated_hours": "20 Hours (2-3 Weeks)",
        "prerequisites": ["Basic Cloud Concepts"],
        "curated_resources": [
            {"title": "HashiCorp Terraform Associate Tutorials", "type": "Documentation", "url": "https://developer.hashicorp.com/terraform/tutorials"},
            {"title": "Terraform Course for Beginners (freeCodeCamp)", "type": "Free Course", "url": "https://www.youtube.com/watch?v=SLB_c_ayRMo"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "HCL Syntax, Providers, Resources, Variables, and Remote State Locking in S3/DynamoDB"},
            {"week": "Week 2", "topic": "Reusable Modules, Workspaces, and CI/CD automation with GitHub Actions"}
        ],
        "portfolio_project": "Write modular Terraform code to provision an entire multi-tier AWS environment (VPC, ECS Cluster, and RDS) with zero manual console clicking."
    },
    "redis": {
        "title": "Redis In-Memory Data Store & Caching Patterns",
        "category": "Databases & Performance",
        "estimated_hours": "12 Hours (1-2 Weeks)",
        "prerequisites": ["Basic Database Concepts"],
        "curated_resources": [
            {"title": "Redis University Free Courses", "type": "Interactive Learning", "url": "https://university.redis.com/"},
            {"title": "Official Redis Documentation", "type": "Documentation", "url": "https://redis.io/docs/"}
        ],
        "milestones": [
            {"week": "Week 1", "topic": "Data structures (Strings, Hashes, Sets, Sorted Sets) and TTL key expiration"},
            {"week": "Week 2", "topic": "Caching patterns (Cache-Aside, Write-Through), Pub/Sub, Redis Streams, and distributed rate limiting"}
        ],
        "portfolio_project": "Implement a distributed API rate limiter and cache-aside layer in FastAPI/NodeJS, reducing repetitive database reads by over 80%."
    }
}

class RoadmapGenerator:
    @staticmethod
    def generate_roadmap(missing_skills: List[str], target_role: Optional[str] = None) -> Dict[str, Any]:
        """
        Generates structured learning paths for missing skills.
        """
        plans = []
        unmatched = []

        for skill in missing_skills:
            skill_key = skill.lower().strip()
            found = False
            for k, data in SKILL_CURRICULUM_DATA.items():
                if k in skill_key or skill_key in k:
                    item = dict(data)
                    item["skill_name"] = skill
                    plans.append(item)
                    found = True
                    break
            if not found:
                unmatched.append(skill)

        # Fallback generic plan for unmatched skills
        for s in unmatched[:3]:
            plans.append({
                "skill_name": s,
                "title": f"Mastery of {s}",
                "category": "Specialized Tech",
                "estimated_hours": "20 Hours (2-3 Weeks)",
                "prerequisites": ["Fundamental software engineering"],
                "curated_resources": [
                    {"title": f"Official {s} Documentation and Quickstarts", "type": "Documentation", "url": f"https://www.google.com/search?q={s}+documentation"},
                    {"title": f"{s} Complete Guide on YouTube", "type": "Video", "url": f"https://www.youtube.com/results?search_query={s}+crash+course"}
                ],
                "milestones": [
                    {"week": "Week 1", "topic": f"Core syntax, environment setup, and fundamental concepts of {s}"},
                    {"week": "Week 2", "topic": f"Real-world application patterns, library ecosystem, and best practices in {s}"},
                    {"week": "Week 3", "topic": f"Building an end-to-end portfolio project and unit testing with {s}"}
                ],
                "portfolio_project": f"Build an end-to-end feature integrating {s} into a public GitHub repository with automated tests and a detailed README."
            })

        return {
            "target_role": target_role or "Software Engineer",
            "total_skills_addressed": len(plans),
            "roadmap_plans": plans,
            "recommended_strategy": [
                "Focus on 1 core architectural skill (e.g. Docker/Kubernetes or Cloud) before picking up auxiliary libraries.",
                "Dedicate 1 hour daily to hands-on coding rather than passive video watching.",
                "Publish a clean GitHub repository with a live demo link for each completed portfolio project to prove competence to hiring managers."
            ]
        }
