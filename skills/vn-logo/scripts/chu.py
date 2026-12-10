#!/usr/bin/env python3
"""chu.py: turn Vietnamese text into SVG paths with a font file, and check the font covers it.

  python3 chu.py --font BeVietnamPro-Bold.ttf --text "Phin Sớm" --out wordmark.svg
  python3 chu.py --font Some.ttf --check            # which Vietnamese letters the font lacks

Options:
  --size 100          font size in SVG units (cap height ends up near 0.7 × size)
  --tracking 0        extra space between letters, in thousandths of the size (like CSS letter-spacing × 1000)
  --kern "Ph:-20,n S:10"  manual pair adjustments, thousandths of the size (the script does not read GPOS kerning)
  --tone ink          data-tone written on every path (ink, brand or accent; see build.mjs)
  --title "Phin Sớm"  <title> and aria-label (defaults to the text)
  --index 0           font number inside a .ttc collection

Needs fontTools (python3 -m pip install fonttools). Text is normalised to NFC first, so "ớ"
is one precomposed letter (U+1EDB); a font without that glyph is reported and nothing is written,
because a fallback font would draw the diacritic in another style. Exit codes: 0 ok, 2 missing
glyphs or bad input.
"""
import argparse, sys, unicodedata

try:
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.pens.boundsPen import BoundsPen
except ImportError:
    sys.exit("cần fontTools: python3 -m pip install fonttools")

BASE = "aăâbcdđeêghiklmnoôơpqrstuưvxy"
TONES = ["", "̀", "́", "̉", "̃", "̣"]  # huyền, sắc, hỏi, ngã, nặng
VOWELS = "aăâeêioôơuưy"


def vietnamese_letters():
    out = set(BASE + BASE.upper())
    for v in VOWELS + VOWELS.upper():
        for t in TONES:
            out.add(unicodedata.normalize("NFC", v + t))
    return sorted(out)


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--font", required=True)
    ap.add_argument("--text")
    ap.add_argument("--out")
    ap.add_argument("--size", type=float, default=100)
    ap.add_argument("--tracking", type=float, default=0)
    ap.add_argument("--kern", default="")
    ap.add_argument("--tone", default="ink", choices=["ink", "brand", "accent"])
    ap.add_argument("--title")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--index", type=int, default=0, help="font number inside a .ttc collection")
    a = ap.parse_args()

    font = TTFont(a.font, fontNumber=a.index) if a.font.lower().endswith((".ttc", ".otc")) else TTFont(a.font)
    cmap = font.getBestCmap()
    if a.check or not a.text:
        miss = [c for c in vietnamese_letters() if ord(c) not in cmap]
        name = font["name"].getDebugName(4) or a.font
        if miss:
            print(f"{name}: thiếu {len(miss)} chữ tiếng Việt: {' '.join(miss)}")
            sys.exit(2)
        print(f"{name}: đủ {len(vietnamese_letters())} chữ tiếng Việt (chữ thường, hoa, đủ dấu)")
        if not a.text:
            return

    text = unicodedata.normalize("NFC", a.text)
    missing = sorted({c for c in text if c != " " and ord(c) not in cmap})
    if missing:
        print("font thiếu glyph cho: " + " ".join(missing) + " (không ghi file; chọn font khác)", file=sys.stderr)
        sys.exit(2)

    upm = font["head"].unitsPerEm
    scale = a.size / upm
    gs = font.getGlyphSet()
    hmtx = font["hmtx"]
    kern = {}
    for item in filter(None, (k.strip() for k in a.kern.split(","))):
        pair, val = item.rsplit(":", 1)
        if len(pair) != 2:
            sys.exit(f"--kern cần đúng hai ký tự trước dấu ':' ({item})")
        kern[unicodedata.normalize("NFC", pair)] = float(val)

    ascender = font["hhea"].ascent * scale
    x = 0.0
    paths = []
    bounds = BoundsPen(gs)
    for i, ch in enumerate(text):
        gname = cmap.get(ord(ch))
        adv = hmtx[gname][0] * scale if gname else a.size * 0.25
        if ch != " " and gname:
            pen = SVGPathPen(gs, ntos=fmt)
            gs[gname].draw(TransformPen(pen, (scale, 0, 0, -scale, x, ascender)))
            d = pen.getCommands()
            if d:
                paths.append(d)
            gs[gname].draw(TransformPen(bounds, (scale, 0, 0, -scale, x, ascender)))
        x += adv + a.tracking * a.size / 1000
        if i + 1 < len(text):
            x += kern.get(text[i] + text[i + 1], 0) * a.size / 1000

    if not bounds.bounds:
        sys.exit("không có nét nào để vẽ")
    x0, y0, x1, y1 = bounds.bounds
    pad = a.size * 0.02
    vb = f"{fmt(x0 - pad)} {fmt(y0 - pad)} {fmt(x1 - x0 + 2 * pad)} {fmt(y1 - y0 + 2 * pad)}"
    title = a.title or text
    esc = title.replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")
    body = "\n".join(f'<path data-tone="{a.tone}" d="{d}"/>' for d in paths)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{esc}">\n'
           f"<title>{esc}</title>\n{body}\n</svg>\n")
    if a.out:
        open(a.out, "w", encoding="utf-8").write(svg)
        print(f"{a.out}: {len(paths)} path, viewBox {vb}")
    else:
        sys.stdout.write(svg)


if __name__ == "__main__":
    main()
