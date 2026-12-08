from typing import Dict, Any, List

class ResumeScorer:
    @staticmethod
    def calculate_score(
        candidate_info: Dict[str, Any],
        skills: Dict[str, List[str]],
        education: List[Dict[str, Any]],
        experience: Dict[str, Any],
        projects: List[Dict[str, Any]],
        sections: Dict[str, str],
        impact_data: Dict[str, Any],
        word_count: int
    ) -> Dict[str, Any]:
        """
        Calculates a comprehensive 100-point resume quality score across 4 core dimensions:
        1. Skill Match & Diversity (30 pts)
        2. Action Verbs & Impact Keywords (20 pts)
        3. Formatting & Section Completeness (20 pts)
        4. Project / Experience Depth (30 pts)
        """
        strengths: List[str] = []
        improvements: List[str] = []

        # ---------------------------------------------------------
        # 1. Skill Match & Diversity (Max: 30 Points)
        # ---------------------------------------------------------
        skill_score = 0.0
        total_unique_skills = sum(len(items) for items in skills.values())
        active_categories = sum(1 for items in skills.values() if len(items) > 0)

        # Quantity factor (up to 15 pts) - ideal 12-25 technical skills
        if total_unique_skills >= 18:
            skill_score += 15.0
            strengths.append(f"Extensive technical vocabulary with {total_unique_skills} verified skills detected.")
        elif total_unique_skills >= 10:
            skill_score += 12.0
            strengths.append(f"Strong skill base with {total_unique_skills} categorized skills.")
        elif total_unique_skills >= 5:
            skill_score += 8.0
            improvements.append("Expand your skills section with more explicit technologies, libraries, and dev tools.")
        else:
            skill_score += 4.0
            improvements.append("Low detected skill density. List specific frameworks, cloud providers, and databases.")

        # Diversity factor (up to 15 pts) across categories (Languages, Frameworks, Cloud, DB, AI, Tools)
        if active_categories >= 5:
            skill_score += 15.0
            strengths.append("Exceptional full-stack balance across Languages, Frameworks, Cloud, Databases, and Tools.")
        elif active_categories >= 3:
            skill_score += 11.0
        elif active_categories >= 2:
            skill_score += 7.0
            improvements.append("Diversify your stack by explicitly listing cloud/DevOps platforms (e.g., Docker, AWS) and databases.")
        else:
            skill_score += 4.0

        skill_score = min(30.0, skill_score)

        # ---------------------------------------------------------
        # 2. Action Verbs & Impact Keywords (Max: 20 Points)
        # ---------------------------------------------------------
        impact_score = 0.0
        verb_count = impact_data.get("action_verbs_count", 0)
        metrics_count = impact_data.get("quantitative_metrics_count", 0)

        # Action Verbs (up to 10 pts)
        if verb_count >= 8:
            impact_score += 10.0
            strengths.append(f"Strong dynamic prose using {verb_count} distinct action verbs (e.g., {', '.join(impact_data.get('matched_action_verbs', [])[:3])}).")
        elif verb_count >= 4:
            impact_score += 7.0
        elif verb_count >= 1:
            impact_score += 4.0
            improvements.append("Replace passive phrases ('responsible for', 'worked on') with strong action verbs ('Architected', 'Optimized', 'Engineered').")
        else:
            impact_score += 1.0
            improvements.append("Resume lacks strong action verbs. Start bullet points with dynamic power verbs.")

        # Quantifiable Impact (up to 10 pts)
        if metrics_count >= 4:
            impact_score += 10.0
            strengths.append(f"Excellent business impact quantification with {metrics_count} concrete metrics (percentages, revenue, throughput).")
        elif metrics_count >= 2:
            impact_score += 7.0
            strengths.append("Good inclusion of quantifiable achievements.")
        elif metrics_count == 1:
            impact_score += 4.0
            improvements.append("Add more quantified outcomes to your bullet points (e.g., 'reduced latency by 35%', 'managed 50k DAU').")
        else:
            impact_score += 1.0
            improvements.append("No clear quantifiable metrics detected. Employers value quantifiable results (%, $, X times).")

        impact_score = min(20.0, impact_score)

        # ---------------------------------------------------------
        # 3. Formatting & Section Completeness (Max: 20 Points)
        # ---------------------------------------------------------
        format_score = 0.0

        # Contact Completeness (6 pts)
        has_email = bool(candidate_info.get("email"))
        has_phone = bool(candidate_info.get("phone"))
        has_links = len(candidate_info.get("links", {})) > 0

        if has_email:
            format_score += 2.0
        else:
            improvements.append("Missing or unparseable email address in contact section.")

        if has_phone:
            format_score += 2.0
        else:
            improvements.append("No phone number detected.")

        if has_links:
            format_score += 2.0
            strengths.append("Professional online presence linked (GitHub / LinkedIn / Portfolio).")
        else:
            improvements.append("Add professional links (LinkedIn profile, GitHub, or portfolio website).")

        # Standard Section Completeness (14 pts)
        section_keys = set(sections.keys())
        expected_sections = ["experience", "education", "skills", "projects"]
        present_sections = [s for s in expected_sections if s in section_keys or s in str(sections)]

        section_weight = 14.0 / len(expected_sections)
        format_score += len(present_sections) * section_weight

        if "projects" not in present_sections and len(projects) == 0:
            improvements.append("Add a dedicated 'Projects' section highlighting real-world applications and tech stacks.")
        if "education" not in present_sections and len(education) == 0:
            improvements.append("Ensure your 'Education' section clearly mentions your degree and institution.")

        # Word count check
        if 250 <= word_count <= 900:
            strengths.append("Optimal resume length and text volume for ATS parsers.")
        elif word_count < 250:
            improvements.append("Resume content is sparse. Expand on key responsibilities, technologies, and achievements.")
            format_score = max(5.0, format_score - 3.0)

        format_score = min(20.0, format_score)

        # ---------------------------------------------------------
        # 4. Project & Experience Depth (Max: 30 Points)
        # ---------------------------------------------------------
        depth_score = 0.0
        est_years = experience.get("estimated_years", 1)
        total_exp_bullets = experience.get("total_experience_items", 0)
        proj_count = len(projects)

        # Experience longevity and roles (up to 15 pts)
        if est_years >= 4:
            depth_score += 15.0
            strengths.append(f"Solid career progression with ~{est_years}+ years of cumulative professional experience.")
        elif est_years >= 2:
            depth_score += 12.0
            strengths.append(f"Demonstrated mid-level experience (~{est_years} years).")
        else:
            depth_score += 8.0

        # Project richness (up to 15 pts)
        if proj_count >= 3:
            depth_score += 15.0
            strengths.append(f"Strong portfolio with {proj_count} distinct project showcases.")
        elif proj_count >= 1:
            depth_score += 10.0
        elif total_exp_bullets >= 4:
            depth_score += 10.0
        else:
            depth_score += 5.0
            improvements.append("Include 2-3 prominent software projects with GitHub repositories or live URLs.")

        depth_score = min(30.0, depth_score)

        # ---------------------------------------------------------
        # Overall Score & Letter Grade
        # ---------------------------------------------------------
        total_score = round(skill_score + impact_score + format_score + depth_score, 1)

        if total_score >= 90:
            grade = "A+"
        elif total_score >= 80:
            grade = "A"
        elif total_score >= 70:
            grade = "B+"
        elif total_score >= 60:
            grade = "B"
        elif total_score >= 50:
            grade = "C"
        else:
            grade = "Needs Polish"

        return {
            "overall_score": total_score,
            "grade": grade,
            "sub_scores": {
                "skill_diversity": {
                    "score": round(skill_score, 1),
                    "max": 30,
                    "percentage": round((skill_score / 30.0) * 100),
                    "label": "Skill Match & Diversity"
                },
                "impact_action_verbs": {
                    "score": round(impact_score, 1),
                    "max": 20,
                    "percentage": round((impact_score / 20.0) * 100),
                    "label": "Action Verbs & Impact"
                },
                "formatting_completeness": {
                    "score": round(format_score, 1),
                    "max": 20,
                    "percentage": round((format_score / 20.0) * 100),
                    "label": "Formatting & Completeness"
                },
                "experience_depth": {
                    "score": round(depth_score, 1),
                    "max": 30,
                    "percentage": round((depth_score / 30.0) * 100),
                    "label": "Project & Experience Depth"
                }
            },
            "strengths": strengths[:4],
            "improvements": improvements[:5]
        }
