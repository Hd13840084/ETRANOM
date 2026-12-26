#!/usr/bin/env python3
"""Rebuild world-kit atlas from the approved v1383 design sheet.

v1392 atlas root fault: luminance alpha-cut destroyed light roofs and
props (white holes, black cage fragments, specks). This cut flood-fills
only the dark sheet background connected to each crop border, so every
building/prop keeps its full painted body. Layout/rects unchanged.
"""
from PIL import Image
import colorsys
import numpy as np
from scipy.ndimage import (label, binary_dilation, binary_closing,
                           binary_fill_holes)

SRC = '/home/hatch/workspace/your_files/etranom-designs/world-building-kit-v1383-design.webp'
OUT = '/home/hatch/workspace/etranom-repo/assets/world-kit-v1401.webp'

# name -> (source box in approved sheet, atlas rect)
CUTS = {
    'forge':   ((480, 80, 810, 605),   (0, 0, 351, 525)),
    'temple':  ((900, 75, 1240, 605),  (355, 0, 395, 485)),
    'guild':   ((30, 125, 430, 605),   (754, 0, 380, 445)),
    'market':  ((1340, 180, 1740, 605), (1138, 0, 405, 337)),
    'house':   ((1340, 600, 1665, 910), (1547, 0, 358, 279)),
    'door':    ((25, 1045, 130, 1220), (1810, 529, 91, 136)),
    'roof':    ((1125, 920, 1380, 1080), (0, 812, 210, 121)),
    'lantern': ((1046, 1198, 1097, 1322), (214, 812, 36, 115)),
    'sign':    ((880, 1065, 970, 1200), (254, 812, 73, 110)),
    'crates':  ((598, 1215, 694, 1313), (331, 812, 81, 105)),
    'awning':  ((1170, 1075, 1300, 1195), (416, 812, 150, 105)),
    'barrel':  ((451, 1218, 569, 1310), (570, 812, 86, 100)),
    'fence':   ((1176, 1211, 1287, 1314), (660, 812, 96, 81)),
    'planter': ((1479, 1225, 1580, 1317), (760, 812, 78, 72)),
    'bench':   ((1621, 1236, 1733, 1296), (842, 812, 95, 50)),
}
HOUSE_VARIANTS = {  # atlas rect -> hue shift degrees
    'house-blue': ((0, 529, 358, 279), 210),
    'house-green': ((362, 529, 358, 279), 110),
    'house-red': ((724, 529, 358, 279), -25),
    'house-purple': ((1086, 529, 358, 279), 265),
    'house-gold': ((1448, 529, 358, 279), 35),
}

sheet = Image.open(SRC).convert('RGB')
atlas = Image.new('RGBA', (2048, 933), (0, 0, 0, 0))


def cut(box):
    crop = np.array(sheet.crop(box)).astype(int)
    lum = crop.max(axis=2)
    sat = crop.max(axis=2) - crop.min(axis=2)
    # sheet background is near-black neutral; dark slate roofs are
    # brighter/bluer. Dilate the foreground barrier 2px so the flood
    # cannot leak through dark outline channels into the body.
    bg_like = (lum < 36) & (sat < 24)
    barrier = binary_dilation(~bg_like, iterations=2)
    lab, _ = label(~barrier)
    border = set(np.unique(np.concatenate(
        [lab[0, :], lab[-1, :], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    fg = binary_fill_holes(binary_closing(~bg, iterations=4))
    # keep the main body + sizeable attached parts; drop the scale
    # silhouette, divider lines and detached specks in the crop
    lab2, n2 = label(fg)
    if n2 > 1:
        sizes = np.bincount(lab2.ravel())
        sizes[0] = 0
        keep = sizes >= max(120, sizes.max() * 0.02)
        keep[0] = False
        fg = keep[lab2]
    alpha = np.where(fg, 255, 0).astype(np.uint8)
    # soften the dark fringe one pixel inside the silhouette
    edge = binary_dilation(bg) & fg & (lum < 78)
    alpha[edge] = 140
    rgba = np.dstack([crop.astype(np.uint8), alpha])
    img = Image.fromarray(rgba, 'RGBA')
    return img.crop(img.getbbox())


def place(img, rect, hue=0):
    x, y, w, h = rect
    if hue:
        arr = np.array(img).astype(float) / 255.0
        flat = arr.reshape(-1, 4)
        for px in flat:
            if px[3] > 0:
                hh, ss, vv = colorsys.rgb_to_hsv(px[0], px[1], px[2])
                if ss > 0.12:
                    px[0], px[1], px[2] = colorsys.hsv_to_rgb(
                        (hh + hue / 360.0) % 1.0, ss, vv)
        img = Image.fromarray((arr * 255).astype(np.uint8), 'RGBA')
    scale = min(w / img.width, h / img.height)
    nw, nh = max(1, round(img.width * scale)), max(1, round(img.height * scale))
    img = img.resize((nw, nh), Image.LANCZOS)
    atlas.alpha_composite(img, (x + (w - nw) // 2, y + h - nh))


house = None
for name, (box, rect) in CUTS.items():
    img = cut(box)
    if name == 'house':
        house = img
    place(img, rect)
    print(name, img.size, '->', rect)
for name, (rect, hue) in HOUSE_VARIANTS.items():
    place(house.copy(), rect, hue)
    print(name, hue)
atlas.save(OUT, quality=92, method=6)
print('saved', OUT, atlas.size)
