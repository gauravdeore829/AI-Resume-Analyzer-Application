from typing import Dict, Any, List, Optional
from datetime import datetime

class CoverLetterGenerator:
    @staticmethod
    def generate(
        candidate_name: str,
        candidate_email: str,
        candidate_phone: str,
        job_title: str,
        company_name: str,
        skills_summary: List[str],
        experience_years: int,
        key_highlights: List[str],
        tone: str = "professional"
    ) -> Dict[str, Any]:
        """
        Generates a tailored, compelling cover letter highlighting candidate's
        concrete technical accomplishments and matching qualifications.
        """
        today_str = datetime.now().strftime("%B %d, %Y")
        skills_formatted = ", ".join(skills_summary[:6])
        top_metric = key_highlights[0] if key_highlights else "delivering scalable microservices with 99.9% uptime"

        if tone == "confident":
            opening = f"I am writing to express my strong enthusiasm for the {job_title} position at {company_name}. With over {experience_years}+ years of specialized software engineering experience and a proven track record of architecting high-performance cloud applications, I am eager to drive immediate value for your engineering team."
            body_1 = f"Throughout my career, I have focused on solving complex technical challenges across {skills_formatted}. In my recent work, I spearheaded key initiatives such as {top_metric}. My engineering philosophy is rooted in clean, test-driven architecture, resilient system design, and continuous delivery."
            body_2 = f"What excites me most about {company_name} is your commitment to technical innovation and high-impact engineering. My hands-on mastery in {skills_summary[0] if skills_summary else 'modern technologies'} and distributed systems aligns directly with the mission and responsibilities of this role."
            closing = f"I welcome the opportunity to discuss how my technical leadership and execution skills can contribute to {company_name}'s ongoing product milestones. Thank you for your time and consideration."
        elif tone == "passionate":
            opening = f"I was thrilled to discover the opening for a {job_title} at {company_name}. Having closely followed your technology advances, I am inspired by the scale and quality of your work, and I would love to bring my technical expertise to your collaborative team."
            body_1 = f"Over the past {experience_years}+ years, I have honed deep expertise in {skills_formatted}. One of my proudest achievements includes {top_metric}, which required both rigorous problem-solving and proactive cross-functional collaboration."
            body_2 = f"I believe that great engineering happens when passion meets technical discipline. The opportunity to contribute to {company_name}'s high-growth platform while collaborating with a world-class team is an environment where I know I will thrive."
            closing = f"I would love the opportunity to speak with your team about how my passion for scalable software can help propel {company_name}'s vision forward. Thank you for considering my application."
        else: # Standard Professional
            opening = f"Please accept this letter as formal application for the {job_title} role at {company_name}. With {experience_years}+ years of software engineering experience specializing in {skills_formatted}, I am confident in my ability to deliver high-quality technical outcomes for your organization."
            body_1 = f"In my professional tenure, I have consistently focused on building scalable, reliable distributed systems. Most notably, I successfully delivered key engineering milestones including {top_metric}. My technical toolkit spans both robust backend architectures and performant user-facing applications."
            body_2 = f"I have long admired {company_name}'s engineering standards. I am eager to apply my practical knowledge of {skills_summary[0] if skills_summary else 'modern technologies'} and software development lifecycles to help your team exceed upcoming business and technical goals."
            closing = f"Thank you for considering my qualifications. I look forward to the prospect of discussing how my technical background and dedication can benefit {company_name}."

        full_letter = f"""{candidate_name}
{candidate_email} | {candidate_phone}
{today_str}

Hiring Team
{company_name}

Dear Hiring Manager,

{opening}

{body_1}

{body_2}

{closing}

Sincerely,

{candidate_name}"""

        return {
            "candidate_name": candidate_name,
            "job_title": job_title,
            "company_name": company_name,
            "tone_used": tone,
            "date": today_str,
            "cover_letter_text": full_letter.strip(),
            "word_count": len(full_letter.split())
        }
