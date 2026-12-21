#!/usr/bin/env python3
"""Professional sprite-atlas cleanup for ETRANOM designed assets.

The generated atlases/sheets use a magenta chroma background.  Their alpha
channel is already keyed, but semi-transparent edge pixels keep a magenta
fringe that reads as a pink halo on the dark isometric map.  This tool
(Pillow + NumPy) despills magenta from every visible pixel, erodes the
alpha matte by one pixel to remove the contaminated rim, and re-encodes
lossless-ish WebP at the original dimensions so atlas cell math in
live-overlays.js stays exact.

Usage: python3 tools/process-designed-assets.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
DESIGNED = ROOT / "assets" / "redesign" / "designed"
TARGETS = [
    "characters-atlas.webp",
    "environment-atlas.webp",
    "terrain-atlas.webp",
    "landmarks-atlas.webp",
    "hero-walk-sheet.webp",
    "hero-battle-sheet.webp",
]


def despill(path: Path) -> tuple[int, int]:
    im = Image.open(path).convert("RGBA")
    arr = np.asarray(im).astype(np.int16)
    r, g, b, a = arr[..., 0], arr[..., 1], arr[..., 2], arr[..., 3]
    visible = a > 0
    # Magenta spill: red and blue both far above green.
    spill = np.minimum(r, b) - g
    mask = visible & (spill > 24)
    fixed = int(mask.sum())
    if fixed:
        excess = np.clip(spill - 24, 0, None)
        arr[..., 0] = np.where(mask, r - excess // 2, r)
        arr[..., 2] = np.where(mask, b - excess // 2, b)
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGBA")
    # Erode matte by 1px: kills the contaminated semi-transparent rim.
    alpha = out.getchannel("A").filter(ImageFilter.MinFilter(3))
    out.putalpha(alpha)
    out.save(path, "WEBP", quality=92, method=6)
    return fixed, path.stat().st_size


def main() -> None:
    for name in TARGETS:
        path = DESIGNED / name
        fixed, size = despill(path)
        print(f"{name}: despilled {fixed} px, {size} bytes")


if __name__ == "__main__":
    main()
