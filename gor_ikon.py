#!/usr/bin/env python3
"""Ikoner för Kottenkassan: en sedel med ett mynt framför. Två former, inga
tunna streck – läses även vid 48 px."""
from PIL import Image, ImageDraw

INK = (46, 125, 79)      # appens gröna accent
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
GOLDKANT = (185, 139, 34)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    # sedeln: ett pappersark snett bakom myntet
    note = [S * 0.14, S * 0.30, S * 0.86, S * 0.70]
    d.rounded_rectangle(note, radius=S * 0.05, fill=PAPER)
    d.rounded_rectangle([note[0] + S * 0.05, note[1] + S * 0.05,
                         note[2] - S * 0.05, note[3] - S * 0.05],
                        radius=S * 0.03, outline=INK, width=max(2, int(S * 0.022)))
    # myntet: en stor cirkel med en inre ring
    cx, cy, r = S * 0.62, S * 0.60, S * 0.26
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD, outline=GOLDKANT, width=max(3, int(S * 0.03)))
    d.ellipse([cx - r * 0.66, cy - r * 0.66, cx + r * 0.66, cy + r * 0.66],
              outline=GOLDKANT, width=max(2, int(S * 0.022)))
    # ett tjockt streck genom mitten = myntets prägling, inte en bokstav
    d.rounded_rectangle([cx - r * 0.30, cy - r * 0.08, cx + r * 0.30, cy + r * 0.08],
                        radius=r * 0.08, fill=GOLDKANT)
    im = im.resize((size, size), Image.LANCZOS)
    if maskable:
        full = Image.new("RGB", (size, size), INK)
        inner = im.resize((int(size * 0.72), int(size * 0.72)), Image.LANCZOS)
        full.paste(inner, (int(size * 0.14), int(size * 0.14)))
        return full
    return im


BASE = "/opt/data/projects/skolappar-next/kottenkassan/public"
for s in (192, 512):
    draw(s).save(f"{BASE}/icon-{s}.png")
draw(512, True).save(f"{BASE}/icon-maskable-512.png")
draw(180).save(f"{BASE}/apple-touch-icon.png")
draw(48).save(f"{BASE}/favicon-48.png")
print("klart")
