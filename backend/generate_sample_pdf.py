import os
from pypdf import PdfWriter
import io

def generate_text_pdf(filename: str, title: str, content: str):
    """
    Generates a simple, clean test PDF using standard pypdf or creates sample document.
    """
    try:
        from reportlab.lib.pagesizes import letter
        from reportlab.pdfgen import canvas

        os.makedirs("sample_resumes", exist_ok=True)
        filepath = os.path.join("sample_resumes", filename)
        
        c = canvas.Canvas(filepath, pagesize=letter)
        c.setFont("Helvetica-Bold", 16)
        c.drawString(50, 750, title)
        
        c.setFont("Helvetica", 10)
        y = 720
        for line in content.strip().split("\n"):
            if y < 50:
                c.showPage()
                c.setFont("Helvetica", 10)
                y = 750
            c.drawString(50, y, line.strip())
            y -= 14
            
        c.save()
        print(f"Generated {filepath} using reportlab")
        return filepath
    except ImportError:
        print("reportlab not installed, generating using pure python text/pdf writer if needed.")
        return None

if __name__ == "__main__":
    pass
