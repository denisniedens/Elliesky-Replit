from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import mm
from reportlab.lib import colors
from datetime import datetime

PAGE_W, PAGE_H = (59*mm, 89*mm)
CENTER_X = PAGE_W/2
BRAND_BLUE = colors.HexColor("#2864B4")
TEXT_DARK = colors.HexColor("#1E1E1E")

def draw_logo(c, y_top):
    """
    Zeichnet ein schlichtes, mittiges ELLIESKY-Logo:
    Kreis + Linienblüten (minimalistisch), in Marken-Blau.
    """
    c.setStrokeColor(BRAND_BLUE)
    c.setFillColor(colors.white)
    c.setLineWidth(2)
    # äußerer Kreis
    radius = 8*mm
    c.circle(CENTER_X, y_top, radius, stroke=1, fill=0)
    # 4 "Blütenblätter" als leicht ovale Linien
    def petal(angle_deg):
        c.saveState()
        c.translate(CENTER_X, y_top)
        c.rotate(angle_deg)
        c.ellipse(-5*mm, -8*mm, 5*mm, 8*mm, stroke=1, fill=0)
        c.restoreState()
    for ang in (0, 45, 90, -45):
        petal(ang)

def draw_common_text(c, bigger=False):
    """
    Schreibt den Labeltext; bei bigger=True leicht größere Schrift
    für die optimierte Variante.
    """
    # Überschrift / Marke
    c.setFillColor(TEXT_DARK)
    c.setFont("Helvetica-Bold", 20 if not bigger else 21)
    c.drawCentredString(CENTER_X, 70*mm, "ELLIESKY")

    # Subheads
    c.setFont("Helvetica", 10 if not bigger else 10.5)
    c.drawCentredString(CENTER_X, 65*mm, "Premium Handmade Accessory")
    c.drawCentredString(CENTER_X, 61*mm, "100% Echtfell · Designed in Germany")

    # Bullets
    bullets = [
        "✓ Jeder Bommel ein Unikat",
        "✓ Hochwertig verarbeitet",
        "✓ Handgefertigt mit Liebe zum Detail",
    ]
    y = 55
    c.setFont("Helvetica", 9.3 if not bigger else 10)
    for line in bullets:
        c.drawString(10*mm, y*mm, line)
        y -= 4

    # Kontakt
    c.drawCentredString(CENTER_X, 37*mm, "www.elliesky.de")
    c.drawCentredString(CENTER_X, 33*mm, "info@elliesky.de")

    # Pflegehinweis
    c.setFont("Helvetica-Bold", 10 if not bigger else 10.5)
    c.drawCentredString(CENTER_X, 27*mm, "Pflegehinweis:")
    c.setFont("Helvetica", 9 if not bigger else 9.8)
    c.drawCentredString(CENTER_X, 23*mm, "Nicht waschen – bei Bedarf kurz")
    c.drawCentredString(CENTER_X, 19*mm, "mit dem Föhn auffrischen.")

def draw_label(filename, optimized=False):
    c = canvas.Canvas(filename, pagesize=(PAGE_W, PAGE_H))
    # Optionaler Rand (nur Optimized)
    if optimized:
        c.setStrokeColor(colors.HexColor("#C9CCD1"))  # dezentes Grau
        c.setLineWidth(0.5)
        inset = 2*mm
        c.rect(inset, inset, PAGE_W-2*inset, PAGE_H-2*inset, stroke=1, fill=0)

    # Logo
    draw_logo(c, 80*mm)
    # Text
    draw_common_text(c, bigger=optimized)

    # Mini-Fußzeile (Datum)
    c.setFont("Helvetica", 6.5)
    c.setFillColor(colors.HexColor("#8A8A8A"))
    c.drawCentredString(CENTER_X, 5*mm, datetime.now().strftime("Erstellt am %Y-%m-%d"))

    c.showPage()
    c.save()

if __name__ == "__main__":
    draw_label("ELLIESKY_Label_Klassisch.pdf", optimized=False)
    draw_label("ELLIESKY_Label_Optimiert.pdf", optimized=True)
    print("Fertig: ELLIESKY_Label_Klassisch.pdf, ELLIESKY_Label_Optimiert.pdf")
