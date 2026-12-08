import re
import io
import logging
from typing import Dict, Any, List, Optional
import pdfplumber
import pypdf

logger = logging.getLogger(__name__)

class PDFParser:
    @staticmethod
    def extract_text_from_stream(file_bytes: bytes) -> Dict[str, Any]:
        """
        Extract and clean text from PDF bytes using pdfplumber with pypdf fallback.
        Returns extracted text, page count, and metadata.
        """
        raw_pages = []
        page_count = 0
        method_used = "pdfplumber"

        try:
            with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                page_count = len(pdf.pages)
                for page in pdf.pages:
                    text = page.extract_text(layout=True) or page.extract_text() or ""
                    raw_pages.append(text)
        except Exception as e:
            logger.warning(f"pdfplumber failed: {e}. Attempting pypdf fallback...")
            method_used = "pypdf"
            try:
                reader = pypdf.PdfReader(io.BytesIO(file_bytes))
                page_count = len(reader.pages)
                for page in reader.pages:
                    text = page.extract_text() or ""
                    raw_pages.append(text)
            except Exception as fallback_e:
                logger.error(f"pypdf fallback also failed: {fallback_e}")
                raise ValueError(f"Could not parse PDF content: {fallback_e}")

        full_raw_text = "\n\n".join(raw_pages)
        cleaned_text = PDFParser.clean_text(full_raw_text)
        sections = PDFParser.segment_sections(cleaned_text)

        return {
            "raw_text": cleaned_text,
            "page_count": page_count,
            "extraction_method": method_used,
            "detected_sections": sections
        }

    @staticmethod
    def clean_text(text: str) -> str:
        """
        Clean formatting noise, special bullet characters, and erratic whitespaces.
        """
        if not text:
            return ""

        # Normalize unicode bullets and special dashes
        text = re.sub(r'[\u2022\u2023\u25E6\u2043\u2219\u25AA\u25CF\u25BA\u27A4\u25CB\uf0b7]', '\n• ', text)
        text = re.sub(r'[\u2010\u2011\u2012\u2013\u2014\u2015]', '-', text)
        text = re.sub(r'[\u2018\u2019]', "'", text)
        text = re.sub(r'[\u201C\u201D]', '"', text)

        # Replace non-breaking spaces & tabs
        text = text.replace('\xa0', ' ').replace('\t', '    ')

        # Remove strange non-printable control characters while keeping standard newlines
        text = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]', '', text)

        # Normalize multiple horizontal spaces to single space
        text = re.sub(r'[ \t]+', ' ', text)

        # Normalize multiple newlines (keep max 2 newlines)
        text = re.sub(r'\n\s*\n\s*\n+', '\n\n', text)

        # Clean line-by-line trimming
        lines = [line.strip() for line in text.splitlines()]
        cleaned = "\n".join(lines).strip()

        return cleaned

    @staticmethod
    def segment_sections(text: str) -> Dict[str, str]:
        """
        Identify main resume sections using common heading markers.
        """
        headings = {
            "contact": [r"contact", r"personal info", r"contact details"],
            "summary": [r"summary", r"professional summary", r"executive summary", r"about me", r"profile", r"objective"],
            "skills": [r"skills", r"technical skills", r"skills & competencies", r"core competencies", r"technologies", r"tech stack", r"tools & technologies"],
            "experience": [r"experience", r"work experience", r"employment history", r"professional experience", r"internships", r"work history"],
            "education": [r"education", r"academic background", r"qualifications", r"academic history"],
            "projects": [r"projects", r"personal projects", r"key projects", r"academic projects", r"technical projects"],
            "certifications": [r"certifications", r"certificates", r"licenses", r"courses", r"achievements", r"awards"]
        }

        # Build combined regex for section boundaries
        all_markers = []
        marker_to_key = {}
        for section_key, patterns in headings.items():
            for p in patterns:
                all_markers.append(p)
                marker_to_key[p] = section_key

        regex_pattern = r'(?i)(?:^|\n)\s*(?:[0-9\.\-\*•]+\s*)?(' + '|'.join(all_markers) + r')\s*(?::|\n|\r\n|$)'
        
        matches = list(re.finditer(regex_pattern, text))
        sections: Dict[str, str] = {}

        if not matches:
            sections["full_content"] = text
            return sections

        for i, match in enumerate(matches):
            matched_title = match.group(1).lower().strip()
            # Map back to standardized section key
            section_name = "general"
            for p, key in marker_to_key.items():
                if re.fullmatch(p, matched_title, re.IGNORECASE):
                    section_name = key
                    break

            start_idx = match.end()
            end_idx = matches[i + 1].start() if i + 1 < len(matches) else len(text)
            section_content = text[start_idx:end_idx].strip()
            if section_content:
                sections[section_name] = section_content

        return sections
