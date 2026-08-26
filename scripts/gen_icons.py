#!/usr/bin/env python3
"""Generate app icons + social card for Why Not Agency (no external assets)."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
VOID = (6, 15, 10)
ACID = (186, 255, 41)
SIGNAL = (255, 47, 110)
INK = (234, 255, 240)


def font(size, bold=True):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    for c in candidates:
        if os.path.exists(c):
            try:
                return ImageFont.truetype(c, size)
            except Exception:
                continue
    return ImageFont.load_default()


def make_icon(size, path, corner_pct=0.0):
    img = Image.new("RGB", (size, size), VOID)
    d = ImageDraw.Draw(img)
    border = max(2, size // 32)
    d.rectangle([border // 2, border // 2, size - border // 2 - 1, size - border // 2 - 1], outline=ACID, width=border)
    f = font(int(size * 0.56))
    text = "W"
    bbox = d.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((size - tw) / 2 - bbox[0], (size - th) / 2 - bbox[1] - size * 0.02), text, font=f, fill=ACID)
    # signal accent block (glitch chip)
    chip = max(4, int(size * 0.1))
    d.rectangle([size * 0.68, size * 0.5, size * 0.68 + chip * 1.4, size * 0.5 + chip], fill=SIGNAL)
    img.save(path)
    print("wrote", path, img.size)


def make_social_card(path):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), VOID)
    d = ImageDraw.Draw(img)

    # subtle grid
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    step = 48
    for x in range(0, W, step):
        gd.line([(x, 0), (x, H)], fill=(186, 255, 41, 22), width=1)
    for y in range(0, H, step):
        gd.line([(0, y), (W, y)], fill=(186, 255, 41, 22), width=1)
    img = Image.alpha_composite(img.convert("RGBA"), grid).convert("RGB")
    d = ImageDraw.Draw(img)

    # vignette corners
    d.rectangle([0, 0, W, H], outline=ACID, width=3)

    f_kicker = font(24)
    f_h1 = font(84)
    f_mono = font(20)

    d.text((72, 90), "VISUAL STRATEGY :: CREATIVE DIRECTION :: CINEMA", font=f_kicker, fill=(57, 255, 143))

    d.text((70, 190), "WHY BLEND IN", font=f_h1, fill=INK)
    d.text((70, 285), "WHEN YOU CAN", font=f_h1, fill=INK)
    d.text((70, 380), "BREAK THE FEED?", font=f_h1, fill=ACID)

    d.text((72, 520), "WHYNOTAGENCY.COM", font=f_mono, fill=(127, 160, 140))

    # brand mark top right
    mark = "WHY NOT_"
    f_mark = font(30)
    bbox = d.textbbox((0, 0), mark, font=f_mark)
    tw = bbox[2] - bbox[0]
    d.text((W - tw - 72, 60), mark, font=f_mark, fill=INK)

    img.save(path, quality=92)
    print("wrote", path, img.size)


if __name__ == "__main__":
    make_icon(180, os.path.join(ROOT, "icon-180.png"))
    make_icon(192, os.path.join(ROOT, "icon-192.png"))
    make_icon(512, os.path.join(ROOT, "icon-512.png"))
    make_icon(32, os.path.join(ROOT, "favicon-32.png"))
    make_social_card(os.path.join(ROOT, "social-card.jpg"))
