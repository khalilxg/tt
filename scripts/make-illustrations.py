"""Editorial illustrations for the site, drawn in code (no photos), in the site palette.

Run from the repo root:  python3 scripts/make-illustrations.py
Needs: pip install cairocffi global-land-mask
Output: public/illustrations/*.png
"""
import math, os, random
import cairocffi as cairo
from global_land_mask import globe

OUT = "public/illustrations"
os.makedirs(OUT, exist_ok=True)

INK = (42 / 255, 35 / 255, 32 / 255)
RED = (215 / 255, 38 / 255, 45 / 255)
BLUE = (56 / 255, 182 / 255, 255 / 255)
SAND = (242 / 255, 231 / 255, 218 / 255)
CREAM = (251 / 255, 246 / 255, 239 / 255)
WHITE = (1, 1, 1)


def surface(w, h, bg=None):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h)
    c = cairo.Context(s)
    if bg:
        c.set_source_rgb(*bg)
        c.paint()
    c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.set_line_join(cairo.LINE_JOIN_ROUND)
    return s, c


def rrect(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    c.close_path()


# ---------------------------------------------------------------- 1. dotted map centred on Tunisia
def world():
    W, H = 2000, 1250
    lon0, lon1, lat0, lat1 = -26.0, 62.0, -6.0, 63.0
    s, c = surface(W, H)
    X = lambda lon: (lon - lon0) / (lon1 - lon0) * W
    Y = lambda lat: (lat1 - lat) / (lat1 - lat0) * H
    step = 0.85
    tunisia = lambda la, lo: 30.2 <= la <= 37.4 and 7.6 <= lo <= 11.5
    lat = lat0
    while lat <= lat1:
        lon = lon0
        while lon <= lon1:
            if globe.is_land(lat, lon):
                if tunisia(lat, lon):
                    c.set_source_rgb(*RED)
                    r = 6.2
                else:
                    c.set_source_rgba(*INK, 0.22)
                    r = 4.2
                c.arc(X(lon), Y(lat), r, 0, 2 * math.pi)
                c.fill()
            lon += step
        lat += step
    # arcs from Tunis to a few regions (reach, not offices)
    tx, ty = X(10.18), Y(36.8)
    targets = [(48.85, 2.35), (52.52, 13.4), (51.5, -0.12), (41.9, 12.5), (40.4, -3.7), (25.2, 55.3), (24.7, 46.7), (14.7, -17.45), (5.35, -4.0), (30.0, 31.2)]
    for la, lo in targets:
        x, y = X(lo), Y(la)
        mx, my = (tx + x) / 2, (ty + y) / 2 - math.hypot(x - tx, y - ty) * 0.28
        c.set_source_rgba(*RED, 0.75)
        c.set_line_width(3)
        c.move_to(tx, ty)
        c.curve_to(mx, my, mx, my, x, y)
        c.stroke()
        c.set_source_rgb(*INK)
        c.arc(x, y, 7, 0, 2 * math.pi)
        c.fill()
        c.set_source_rgb(*WHITE)
        c.arc(x, y, 3, 0, 2 * math.pi)
        c.fill()
    # Tunis
    for r, a in ((46, 0.12), (30, 0.2)):
        c.set_source_rgba(*RED, a)
        c.arc(tx, ty, r, 0, 2 * math.pi)
        c.fill()
    c.set_source_rgb(*RED)
    c.arc(tx, ty, 13, 0, 2 * math.pi)
    c.fill()
    c.set_source_rgb(*WHITE)
    c.arc(tx, ty, 5, 0, 2 * math.pi)
    c.fill()
    s.write_to_png(f"{OUT}/reach-map.png")


# ---------------------------------------------------------------- 2. server rack (private cloud)
def rack():
    W, H = 1200, 900
    s, c = surface(W, H, SAND)
    # floor shadow
    c.set_source_rgba(*INK, 0.08)
    c.save(); c.translate(600, 800); c.scale(1, 0.18); c.arc(0, 0, 360, 0, 2 * math.pi); c.restore(); c.fill()
    for k, x in enumerate((330, 640)):
        rrect(c, x, 150, 240, 640, 18)
        c.set_source_rgb(*INK); c.fill()
        for i in range(9):
            y = 185 + i * 66
            rrect(c, x + 22, y, 196, 50, 8)
            c.set_source_rgba(*WHITE, 0.09); c.fill()
            for j in range(5):
                c.set_source_rgba(*WHITE, 0.25)
                c.rectangle(x + 40 + j * 20, y + 21, 10, 8); c.fill()
            on = (i + k) % 3 != 1
            c.set_source_rgb(*(BLUE if (i * 7 + k) % 5 == 0 else RED if on else (0.4, 0.35, 0.33)))
            c.arc(x + 195, y + 25, 6, 0, 2 * math.pi); c.fill()
    # padlock badge
    rrect(c, 905, 120, 150, 150, 75); c.set_source_rgb(*RED); c.fill()
    c.set_source_rgb(*WHITE); c.set_line_width(10)
    c.arc(980, 185, 26, math.pi, 2 * math.pi); c.stroke()
    rrect(c, 945, 185, 70, 55, 10); c.fill()
    c.set_source_rgb(*RED); c.arc(980, 210, 8, 0, 2 * math.pi); c.fill()
    s.write_to_png(f"{OUT}/private-cloud.png")


# ---------------------------------------------------------------- 3. application dashboard
def dashboard(name="apps-dashboard.png", seed=3):
    rnd = random.Random(seed)
    W, H = 1200, 900
    s, c = surface(W, H, SAND)
    rrect(c, 110, 110, 980, 690, 26); c.set_source_rgb(*WHITE); c.fill()
    # window bar
    for i, col in enumerate((RED, (0.85, 0.8, 0.75), (0.85, 0.8, 0.75))):
        c.set_source_rgb(*col); c.arc(150 + i * 28, 145, 8, 0, 2 * math.pi); c.fill()
    # sidebar
    rrect(c, 140, 180, 190, 590, 16); c.set_source_rgb(*CREAM); c.fill()
    for i in range(6):
        c.set_source_rgba(*INK, 0.85 if i == 1 else 0.18)
        rrect(c, 165, 215 + i * 56, 140 if i != 1 else 120, 16, 8); c.fill()
    c.set_source_rgb(*RED); rrect(c, 158, 260, 6, 26, 3); c.fill()
    # KPI tiles
    for i in range(3):
        x = 360 + i * 240
        rrect(c, x, 180, 220, 120, 16); c.set_source_rgb(*CREAM); c.fill()
        c.set_source_rgba(*INK, 0.35); rrect(c, x + 22, 205, 90, 12, 6); c.fill()
        c.set_source_rgb(*(RED if i == 0 else INK)); rrect(c, x + 22, 235, 120 - i * 20, 30, 8); c.fill()
    # line chart
    rrect(c, 360, 325, 460, 300, 16); c.set_source_rgb(*CREAM); c.fill()
    pts = [rnd.uniform(0.25, 0.55) for _ in range(9)]
    pts = [p + i * 0.045 for i, p in enumerate(pts)]
    c.set_line_width(5); c.set_source_rgb(*RED)
    for i, p in enumerate(pts):
        x = 390 + i * 50; y = 590 - p * 220
        (c.move_to if i == 0 else c.line_to)(x, y)
    c.stroke()
    c.set_source_rgba(*INK, 0.12); c.set_line_width(2)
    for i in range(4):
        c.move_to(390, 380 + i * 60); c.line_to(790, 380 + i * 60); c.stroke()
    # bars
    rrect(c, 840, 325, 220, 300, 16); c.set_source_rgb(*CREAM); c.fill()
    for i in range(5):
        h = rnd.uniform(60, 220)
        c.set_source_rgb(*(BLUE if i == 3 else INK))
        rrect(c, 868 + i * 38, 595 - h, 22, h, 6); c.fill()
    # table rows
    for i in range(3):
        y = 650 + i * 44
        c.set_source_rgba(*INK, 0.12); c.rectangle(360, y + 30, 700, 2); c.fill()
        c.set_source_rgba(*INK, 0.55); rrect(c, 360, y + 6, 200, 14, 7); c.fill()
        c.set_source_rgba(*INK, 0.25); rrect(c, 600, y + 6, 140, 14, 7); c.fill()
        c.set_source_rgb(*(RED if i == 0 else (0.3, 0.6, 0.4))); rrect(c, 960, y + 3, 90, 20, 10); c.fill()
    s.write_to_png(f"{OUT}/{name}")


# ---------------------------------------------------------------- 4. encryption
def security():
    W, H = 1200, 900
    s, c = surface(W, H, SAND)
    rnd = random.Random(7)
    # encrypted data stream
    c.select_font_face("monospace", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(26)
    for row in range(14):
        y = 120 + row * 52
        line = "".join(rnd.choice("0123456789abcdef") for _ in range(40))
        c.set_source_rgba(*INK, 0.16 + 0.1 * (row % 3 == 0))
        c.move_to(70, y); c.show_text(line)
    # shield
    cx, cy = 600, 450
    c.move_to(cx, cy - 250)
    c.curve_to(cx + 120, cy - 190, cx + 210, cy - 200, cx + 230, cy - 200)
    c.curve_to(cx + 230, cy + 20, cx + 160, cy + 180, cx, cy + 270)
    c.curve_to(cx - 160, cy + 180, cx - 230, cy + 20, cx - 230, cy - 200)
    c.curve_to(cx - 210, cy - 200, cx - 120, cy - 190, cx, cy - 250)
    c.close_path()
    c.set_source_rgb(*INK); c.fill_preserve()
    c.set_source_rgb(*SAND); c.set_line_width(14); c.stroke()
    # lock
    c.set_source_rgb(*WHITE); c.set_line_width(26)
    c.arc(cx, cy - 40, 62, math.pi, 2 * math.pi); c.stroke()
    rrect(c, cx - 105, cy - 40, 210, 160, 24); c.set_source_rgb(*RED); c.fill()
    c.set_source_rgb(*WHITE); c.arc(cx, cy + 25, 18, 0, 2 * math.pi); c.fill()
    c.rectangle(cx - 7, cy + 30, 14, 45); c.fill()
    s.write_to_png(f"{OUT}/security.png")


# ---------------------------------------------------------------- 5. consulting roadmap
def roadmap():
    W, H = 1200, 900
    s, c = surface(W, H, SAND)
    pts = [(170, 690), (390, 560), (610, 610), (830, 400), (1030, 250)]
    c.set_source_rgba(*INK, 0.25); c.set_line_width(4); c.set_dash([14, 14])
    c.move_to(*pts[0])
    for i in range(1, len(pts)):
        (x0, y0), (x1, y1) = pts[i - 1], pts[i]
        c.curve_to(x0 + 110, y0, x1 - 110, y1, x1, y1)
    c.stroke(); c.set_dash([])
    for i, (x, y) in enumerate(pts):
        done = i < 3
        c.set_source_rgb(*(RED if done else WHITE)); c.arc(x, y, 34, 0, 2 * math.pi); c.fill_preserve()
        c.set_source_rgb(*(RED if done else INK)); c.set_line_width(5); c.stroke()
        if done:
            c.set_source_rgb(*WHITE); c.set_line_width(7)
            c.move_to(x - 13, y + 1); c.line_to(x - 3, y + 11); c.line_to(x + 15, y - 10); c.stroke()
        else:
            c.set_source_rgb(*INK); c.select_font_face("sans-serif", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(28)
            t = str(i + 1); xb, yb, tw, th, _, _ = c.text_extents(t); c.move_to(x - tw / 2 - xb, y + th / 2); c.show_text(t)
        # card under each step
        rrect(c, x - 80, y + 55, 160, 70, 14); c.set_source_rgb(*WHITE); c.fill()
        c.set_source_rgba(*INK, 0.6); rrect(c, x - 60, y + 75, 110, 12, 6); c.fill()
        c.set_source_rgba(*INK, 0.22); rrect(c, x - 60, y + 97, 80, 10, 5); c.fill()
    # flag at the end
    c.set_source_rgb(*INK); c.set_line_width(6); c.move_to(1030, 216); c.line_to(1030, 110); c.stroke()
    c.set_source_rgb(*BLUE); c.move_to(1033, 110); c.line_to(1110, 135); c.line_to(1033, 160); c.close_path(); c.fill()
    s.write_to_png(f"{OUT}/roadmap.png")


world()
rack()
dashboard()
dashboard("finance-dashboard.png", seed=11)
security()
roadmap()
print("done")
