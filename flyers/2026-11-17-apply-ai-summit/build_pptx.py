"""Builds flyer.pptx, an editable copy of flyer.html for Google Slides.

flyer.html stays the source of truth for print; this copy exists so volunteers
without the repo can change the text in Google Slides (upload, open with Slides).
Needs python-pptx and cairosvg: python build_pptx.py
"""
import re
from pathlib import Path

import cairosvg
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pptx.util import Mm, Pt

HERE = Path(__file__).parent
PLUM, ORANGE, CREAM = RGBColor(0x27, 0x23, 0x2F), RGBColor(0xFF, 0x94, 0x16), RGBColor(0xFA, 0xF6, 0xEF)
CREAM_MUTED, RULE = RGBColor(0xBD, 0xB4, 0xC7), RGBColor(0x4A, 0x43, 0x56)
HEAD, BODY = "Archivo", "DM Sans"


def rect(slide, x, y, w, h, color, shape=MSO_SHAPE.RECTANGLE):
	s = slide.shapes.add_shape(shape, Mm(x), Mm(y), Mm(w), Mm(h))
	s.fill.solid()
	s.fill.fore_color.rgb = color
	s.line.fill.background()
	s.shadow.inherit = False
	return s


def text(slide, x, y, w, h, paras, size, color, font=BODY, bold=False, spacing=1.3, gap=0):
	"""paras: list of paragraphs, each a str or a list of (text, bold) runs."""
	tf = slide.shapes.add_textbox(Mm(x), Mm(y), Mm(w), Mm(h)).text_frame
	tf.word_wrap = True
	tf.vertical_anchor = MSO_ANCHOR.TOP
	tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
	for i, para in enumerate(paras):
		p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
		p.line_spacing = spacing
		if i:
			p.space_before = Pt(gap)
		for run_text, run_bold in [(para, bold)] if isinstance(para, str) else para:
			r = p.add_run()
			r.text = run_text
			r.font.size, r.font.name, r.font.bold = Pt(size), font, run_bold
			r.font.color.rgb = color
	return tf


def svg_png(svg: str, name: str, width: int) -> Path:
	out = HERE / name
	cairosvg.svg2png(bytestring=svg.encode(), write_to=str(out), output_width=width)
	return out


html = (HERE / "flyer.html").read_text()
logo_svg = re.search(r"<svg class=\"logo\".*?</svg>", html, re.S).group(0)
logo_svg = logo_svg.replace('class="logo" ', "").replace("currentColor", "#faf6ef")
logo = svg_png(logo_svg, "logo-cream.png", 1200)
qr = svg_png((HERE / "qr.svg").read_text(), "qr.png", 800)

prs = Presentation()
prs.slide_width, prs.slide_height = Mm(148), Mm(210)
blank = prs.slide_layouts[6]

# Front: the pause symbol, cropped by the page edge
f = prs.slides.add_slide(blank)
rect(f, 0, 0, 148, 210, PLUM)
rect(f, 113, 0, 13, 210, ORANGE)
rect(f, 135, 0, 13, 210, ORANGE)
f.shapes.add_picture(str(logo), Mm(12), Mm(12), height=Mm(8.5))
text(f, 67.5, 14.6, 30, 6, ["Belgium"], 11, CREAM, HEAD, bold=True)
text(f, 12, 35, 98, 40, ["One question", "before you", "go in."], 33, CREAM, HEAD, bold=True, spacing=0.95)
text(f, 12, 77, 93, 20, ["What if the AI being raced into the world ends up beyond anyone’s control?"], 14, CREAM)
text(f, 12, 103.5, 93, 5, ["The people building it are asking the same question."], 9.5, CREAM_MUTED)
quotes = [
	(111, 22.5, "“Mitigating the risk of extinction from AI should be a global priority alongside other societal-scale risks such as pandemics and nuclear war.”", "Statement on AI Risk, signed by the heads of Google DeepMind, OpenAI and Anthropic"),
	(139, 21.5, "“There is a real risk that capability development rapidly accelerates beyond our ability to understand or control the resulting systems.”", "Pacing the Frontier, an open letter signed by more than 1,300 employees of frontier AI companies, July 2026"),
	(166.5, 13.5, "“We must slow the pace at which we improve the capabilities of AI models.”", "Dario Amodei, CEO of Anthropic, 12 September 2026"),
]
for y, h, quote, who in quotes:
	rect(f, 12, y, 0.7, h, ORANGE)
	tf = text(f, 16.2, y, 88.8, h, [quote], 10.2, CREAM, spacing=1.3)
	p = tf.add_paragraph()
	p.space_before, p.line_spacing = Pt(3), 1.25
	r = p.add_run()
	r.text = who
	r.font.size, r.font.name, r.font.color.rgb = Pt(7.6), BODY, CREAM_MUTED
text(f, 12, 194, 93, 6, ["Worth a minute of your time. Please turn over."], 10, CREAM, bold=True)

# Back
b = prs.slides.add_slide(blank)
rect(b, 0, 0, 148, 210, CREAM)
text(b, 12, 11, 124, 10, ["We are not against applying AI."], 21, PLUM, HEAD, bold=True, spacing=1.0)
text(b, 12, 23.5, 124, 20, ["AI that helps diagnose disease, run a factory or speed up research is not what worries us. Our concern is the race to build ever larger general-purpose models, the ones that understand language and act across many domains, before anyone knows how to keep them under control."], 9.6, PLUM, spacing=1.38)
text(b, 12, 48.5, 124, 6, ["What we ask for"], 12, PLUM, HEAD, bold=True)
asks = [
	(57, [("An international pause", True), (" on training the most powerful general AI systems, until we know how to build them safely and keep them under democratic control. Narrow tools carry on as before.", False)]),
	(74.5, [("An international AI Safety Agency", True), (", modelled on the International Atomic Energy Agency, that approves large training runs only when they are judged safe.", False)]),
	(92, [("Verification, as with nuclear treaties.", True), (" Frontier AI depends on rare chips made in a handful of factories, so a pause can be checked.", False)]),
]
for y, runs in asks:
	rect(b, 12, y + 1.4, 0.9, 2.8, ORANGE)
	rect(b, 13.6, y + 1.4, 0.9, 2.8, ORANGE)
	text(b, 17, y, 119, 15, [runs], 9.6, PLUM, spacing=1.38)
text(b, 12, 105, 124, 6, ["Why it matters in Brussels"], 12, PLUM, HEAD, bold=True)
text(b, 12, 112, 124, 18, ["The EU writes its AI rules here. The AI Act already treats the most capable models as a source of systemic risk. Belgium can push the EU to put an international pause on the table at the next AI summit."], 9.6, PLUM, spacing=1.38)

rect(b, 0, 143.5, 148, 66.5, PLUM)
rect(b, 12, 150.3, 31, 31, CREAM, MSO_SHAPE.ROUNDED_RECTANGLE).adjustments[0] = 0.05
b.shapes.add_picture(str(qr), Mm(14.2), Mm(152.5), Mm(26.6), Mm(26.6))
text(b, 49, 150.5, 87, 6, ["Come and talk to us"], 13, CREAM, HEAD, bold=True)
text(b, 49, 157, 87, 16, ["We are the volunteers outside with the posters. PauseAI Belgium is the Belgian chapter of PauseAI, a global movement of volunteers."], 9.4, CREAM, spacing=1.35)
text(b, 49, 173.5, 87, 8, ["pauseai.be"], 15, ORANGE, HEAD, bold=True)
line = b.shapes.add_connector(1, Mm(12), Mm(187.6), Mm(136), Mm(187.6))
line.line.color.rgb, line.line.width = RULE, Mm(0.25)
text(b, 12, 189.5, 124, 14, ["Sources: safe.ai/work/statement-on-ai-extinction-risk, pacingthefrontier.com, darioamodei.com/post/we-must-pace-the-frontier. Our full proposal: pauseai.be/en/proposal"], 7.5, CREAM_MUTED, spacing=1.35)

prs.save(HERE / "flyer.pptx")
print("wrote", HERE / "flyer.pptx")
