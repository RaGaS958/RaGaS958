"""
Build the share card: 1200x630, drawn from the same silhouette grid and the
same tokens as the site, in the site's own three faces.

    python3 scripts/share-card.py <ttf-dir> public/share.png

Colours are converted from the oklch tokens properly (oklch -> oklab ->
linear sRGB -> sRGB), not matched by eye, so the card and the page agree.
"""
import math, pathlib, re, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
RAMP = " .:-=+*#%@"


def oklch(l, c, h):
    """oklch (l in percent) to an 8-bit sRGB tuple."""
    L, hr = l / 100, math.radians(h)
    a, b = c * math.cos(hr), c * math.sin(hr)
    l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s_ = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = +4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
    g = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
    bl = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_

    def enc(u):
        u = max(0.0, min(1.0, u))
        u = 1.055 * u ** (1 / 2.4) - 0.055 if u > 0.0031308 else 12.92 * u
        return int(round(u * 255))

    return (enc(r), enc(g), enc(bl))


PAPER = oklch(11, 0.014, 250)
INK = oklch(95, 0.008, 85)
MUTED = oklch(63, 0.014, 250)
SIGNAL = oklch(82, 0.160, 75)
GRID = oklch(22, 0.016, 250)
GLYPHS = [
    oklch(28, 0.022, 250), oklch(36, 0.035, 250), oklch(45, 0.050, 230), oklch(55, 0.075, 180),
    oklch(65, 0.100, 120), oklch(74, 0.130, 95), oklch(82, 0.160, 75), oklch(94, 0.090, 80),
]


def mask(path, pose):
    src = pathlib.Path(path).read_text(encoding="utf8")
    m = re.search(rf"{pose}: \{{.*?mask: \[(.*?)\n    \],", src, re.S)
    return re.findall(r"'([0-9a-f]+)'", m.group(1))


def cell_hash(x, y):
    v = (x * 374761393 + y * 668265263) & 0xFFFFFFFF
    v = ((v ^ (v >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((v ^ (v >> 16)) & 0xFFFFFFFF) / 4294967296


def main() -> None:
    fonts, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    serif = ImageFont.truetype(str(fonts / "serif.ttf"), 86)
    mono = ImageFont.truetype(str(fonts / "martian.ttf"), 19)
    mono_s = ImageFont.truetype(str(fonts / "martian.ttf"), 15)

    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    for x in range(0, W, 96):
        d.line([(x, 0), (x, H)], fill=GRID)
    for y in range(0, H, 96):
        d.line([(0, y), (W, y)], fill=GRID)

    # The silhouette, right, in the ramp, with the same diagonal light fall.
    rows = mask("src/content/silhouettes.ts", "up")
    nrows, ncols = len(rows), len(rows[0])
    cw = 6
    ch = round(cw * 1.85)
    gw, gh = ncols * cw, nrows * ch
    # Anchor the head near the top and let the shoulders bleed off the bottom:
    # centring it crops the hair and the profile, which are the whole likeness.
    ox, oy = W - gw - 70, 26
    glyph_font = ImageFont.truetype(str(fonts / "martian.ttf"), int(cw / 0.602))

    for y in range(nrows):
        for x in range(ncols):
            cover = int(rows[y][x], 16) / 15
            if cover <= 0.02:
                continue
            n = cell_hash(x, y)
            light = 0.26 * (1 - y / nrows) + 0.12 * (x / ncols)
            v = cover * 0.88 + light
            lv = max(0, min(7, round(v * 7)))
            i = max(1, min(len(RAMP) - 1, round((lv / 7) * (len(RAMP) - 1)) + (-1 if n < 0.33 else 0 if n < 0.66 else 1)))
            d.text((ox + x * cw, oy + y * ch), RAMP[i], font=glyph_font, fill=GLYPHS[lv])

    # The line, left, in the serif. Lowercase, as everywhere.
    d.text((70, 196), "every model is", font=serif, fill=INK)
    d.text((70, 286), "a smaller world", font=serif, fill=INK)

    d.text((70, 408), "PUSHKAR KHATTRI", font=mono, fill=SIGNAL)
    d.text((70, 440), "AI engineer", font=mono_s, fill=MUTED)
    d.text((70, 462), "Lucknow, India", font=mono_s, fill=MUTED)

    d.line([(70, 520), (240, 520)], fill=SIGNAL, width=2)
    d.text((70, 538), "42 projects   7 internships   1 paper", font=mono_s, fill=MUTED)

    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)
    print(f"wrote {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
