"""Share-preview images (Open Graph, 1200x630) for every page listed in components/landing/og-pages.json.

Run from the repo root:  node scripts/build-og-pages.mjs && python3 scripts/make-og-images.py
Needs: pip install pillow cairocffi fonttools brotli
Fonts are the site's own (app/fonts/*.woff2), converted to static TTF on the fly.
Output: public/og/<key>.png (French), public/og/<lang>/<key>.png (English, German)
"""
import hashlib, io, json, math, os, tempfile
import cairocffi as cairo
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

W, H, M = 1200, 630, 56
RED, BLUE, BLACK, WHITE = (255, 49, 49), (56, 182, 255), (13, 13, 13), (255, 255, 255)
THEMES = {
    "red": dict(bg=RED, fg=WHITE, box=WHITE, shapeA=WHITE, shapeB=BLACK),
    "black": dict(bg=BLACK, fg=WHITE, box=RED, shapeA=RED, shapeB=WHITE),
    "white": dict(bg=WHITE, fg=RED, box=RED, shapeA=RED, shapeB=BLACK),
}
TAGS = "Cloud privé · IA & Data · Web & Cloud · Apps à la demande"

tmp = tempfile.mkdtemp()
def static_font(woff2, weight):
    f = TTFont(woff2); f.flavor = None
    path = os.path.join(tmp, f"{os.path.basename(woff2)}-{weight}.ttf")
    instancer.instantiateVariableFont(f, {"wght": weight}).save(path)
    return path
SANS = {w: static_font("app/fonts/InterTight-Variable.woff2", w) for w in (400, 500)}
font = lambda w, size: ImageFont.truetype(SANS[w], size)

def og_lines(lines):
    """Re-join words the site splits over two hero lines ("Automa-" + "tisation") so the card reads naturally."""
    out = []
    for line in lines:
        if out and out[-1].endswith("-"):
            prev = out.pop()
            out.append((prev if len(prev) <= 2 else prev[:-1]) + line)
        else:
            out.append(line)
    return out

def shapes(theme, seed):
    """Decorative shapes in the spirit of the site's in-view shapes, drawn antialiased with cairo."""
    t = THEMES[theme]
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(surf)
    rgb = lambda col: c.set_source_rgb(*[v / 255 for v in col])
    v = seed % 3
    cx, cy = 1000, 205
    if v == 0:   # ring + half disc + accent dot
        rgb(t["shapeA"]); c.arc(cx, cy, 92, 0, 2 * math.pi); c.fill()
        rgb(t["bg"]); c.arc(cx, cy, 36, 0, 2 * math.pi); c.fill()
        rgb(t["shapeB"]); c.move_to(cx - 205, cy + 92); c.arc(cx - 115, cy + 92, 90, math.pi, 0); c.close_path(); c.fill()
        rgb(BLUE); c.arc(cx + 120, cy - 70, 16, 0, 2 * math.pi); c.fill()
    elif v == 1: # pill + two circles
        rgb(t["shapeB"]); r = 62; c.new_path(); c.arc(cx - 120, cy, r, math.pi / 2, 3 * math.pi / 2); c.arc(cx + 40, cy, r, -math.pi / 2, math.pi / 2); c.close_path(); c.fill()
        rgb(t["shapeA"]); c.arc(cx + 40, cy, 44, 0, 2 * math.pi); c.fill()
        rgb(BLUE); c.arc(cx - 120, cy, 22, 0, 2 * math.pi); c.fill()
        rgb(t["shapeA"]); c.arc(cx + 125, cy + 105, 26, 0, 2 * math.pi); c.fill()
    else:        # quarter discs + square
        rgb(t["shapeA"]); c.move_to(cx - 150, cy + 95); c.arc(cx - 150, cy + 95, 150, -math.pi / 2, 0); c.close_path(); c.fill()
        rgb(t["shapeB"]); c.rectangle(cx + 35, cy - 75, 110, 110); c.fill()
        rgb(BLUE); c.arc(cx + 90, cy - 20, 24, 0, 2 * math.pi); c.fill()
    buf = io.BytesIO(); surf.write_to_png(buf); buf.seek(0)
    return Image.open(buf).convert("RGBA")

def wrap(draw, text, f, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=f) <= width: cur = test
        else: lines.append(cur); cur = w
    lines.append(cur)
    return lines

logo = Image.open("public/aibc-logo-square.png").convert("RGBA")
s = min(logo.size); logo = logo.crop((0, 0, s, s)).resize((68, 68), Image.LANCZOS)

def render(page):
    t = THEMES[page["theme"]]
    img = Image.new("RGBA", (W, H), t["bg"] + (255,))
    seed = int(hashlib.md5(page["key"].encode()).hexdigest(), 16)
    img.alpha_composite(shapes(page["theme"], seed))
    d = ImageDraw.Draw(img)
    fg = t["fg"]; soft = fg + (200,)

    # top row: logo + name / address
    lx, ly = M, M - 6
    if page["theme"] == "red":
        d.rounded_rectangle((lx - 3, ly - 3, lx + 71, ly + 71), radius=6, outline=WHITE + (255,), width=3)
    img.alpha_composite(logo, (lx, ly))
    d.text((lx + 90, ly + 8), "AIBC", font=font(500, 28), fill=fg)
    d.text((lx + 90, ly + 40), page["eyebrow"][:60], font=font(400, 20), fill=soft)
    url = "web.aibc.tn" + (page["path"] if page["path"] != "/" else "")
    f_url = font(400, 22)
    d.text((W - M - d.textlength(url, font=f_url), ly + 8), url, font=f_url, fill=fg)

    # title: brand "I" mark + big lines, fitted into the left 62%
    lines = og_lines(page["lines"])
    size = 132
    while size > 60 and max(d.textlength(l, font=font(500, size)) for l in lines) > 700:
        size -= 4
    f_title = font(500, size)
    lh = int(size * 0.98)
    top = 528 - lh * len(lines)
    mh = int(size * 0.62); mw = int(mh * 0.45)
    my = top - mh - 18
    if my > 140:  # only when there is room under the logo row
        d.rectangle((M, my, M + mw, my + mh), fill=t["box"])
        d.rectangle((M + mw * 0.34, my + mh * 0.18, M + mw * 0.66, my + mh * 0.82), fill=BLUE)
    for i, line in enumerate(lines):
        d.text((M - 4, top + i * lh), line, font=f_title, fill=fg)

    # description, right column, bottom-aligned with the title
    f_desc = font(400, 25)
    desc = wrap(d, page["description"], f_desc, 360)[:5]
    if len(wrap(d, page["description"], f_desc, 360)) > 5: desc[-1] = desc[-1].rstrip(".,…") + "…"
    for i, line in enumerate(desc):
        d.text((784, 528 - (len(desc) - i) * 33 + 4), line, font=f_desc, fill=soft)

    # bottom bar
    d.line((M, 560, W - M, 560), fill=fg + (110,), width=1)
    f_tag = font(400, 20)
    d.text((M, 576), page.get("tags", TAGS), font=f_tag, fill=fg)
    lang = "FR · EN · DE"
    d.text((W - M - d.textlength(lang, font=f_tag), 576), lang, font=f_tag, fill=fg)
    return img.convert("RGB")

def out_path(page):
    folder = "public/og" if page.get("lang", "fr") == "fr" else f"public/og/{page['lang']}"
    os.makedirs(folder, exist_ok=True)
    return f"{folder}/{page['key']}.png"

for page in json.load(open("components/landing/og-pages.json")):
    render(page).save(out_path(page), optimize=False)
print("done")
