#!/usr/bin/env python3
"""One cover per Di sản province for the /heritage/ page: its 16 watermarked previews on a 4 × 4 grid.

    python3 -P scripts/art-covers.py          then  node scripts/art-push.mjs --only art

Reads extra/pro/pro.json and art/pro/<id>/<icon>.png (written by premium/heritage/tools/publish_pro.py),
writes art/pro/<id>/cover.webp. One image per card keeps the list page under the Worker's limit of
120 /art/ files a minute per visitor, where 16 thumbnails per card would not be.
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
TILE, GAP = 160, 10
SIDE = 4 * TILE + 3 * GAP

pro = json.loads((ROOT / "extra" / "pro" / "pro.json").read_text(encoding="utf-8"))
for e in pro["editions"]:
    src = ROOT / "art" / "pro" / e["id"]
    sheet = Image.new("RGBA", (SIDE, SIDE), (0, 0, 0, 0))
    for k, icon in enumerate(e["icons"][:16]):
        tile = Image.open(src / f"{icon['id']}.png").convert("RGBA").resize((TILE, TILE), Image.LANCZOS)
        sheet.alpha_composite(tile, ((k % 4) * (TILE + GAP), (k // 4) * (TILE + GAP)))
    out = src / "cover.webp"
    sheet.save(out, "WEBP", quality=82, method=4)
    print(f"{e['id']:<14} {out.stat().st_size // 1024} KB")
