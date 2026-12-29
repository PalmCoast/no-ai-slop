#!/usr/bin/env python3
"""Generate branded 1200x630 Open Graph images for agenthiveinc.com key pages.

Design follows the existing og-readiness.png pattern: near-black background,
gold eyebrow, serif headline, price chips. All copy is taken from live page
headlines/prices already on the site; no new claims are introduced.
Re-run after copy changes: python3 scripts/generate-og-images.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

W, H = 1200, 630
BG = (11, 9, 6)
CREAM = (246, 237, 216)
GOLD = (228, 184, 74)
GOLD_BRIGHT = (255, 213, 106)
MUTED = (203, 191, 159)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def text_w(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont) -> int:
    box = draw.textbbox((0, 0), text, font=fnt)
    return box[2] - box[0]


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = f"{cur} {word}".strip()
        if text_w(draw, trial, fnt) <= max_w:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def glow(base: Image.Image) -> Image.Image:
    """Soft gold radial glow in the top-right corner, like og-readiness.png."""
    from PIL import ImageChops

    layer = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse([W - 520, -420, W + 520, 620], fill=(46, 36, 12))
    d.ellipse([W - 380, -300, W + 380, 480], fill=(66, 50, 16))
    layer = layer.filter(ImageFilter.GaussianBlur(110))
    return ImageChops.add(base, layer, scale=1, offset=0)


def chip(draw, x, y, label, fnt):
    tw = text_w(draw, label, fnt)
    pad_x, pad_y = 26, 14
    rect = [x, y, x + tw + pad_x * 2, y + fnt.size + pad_y * 2 + 6]
    draw.rounded_rectangle(rect, radius=999, outline=GOLD, width=2)
    draw.text((x + pad_x, y + pad_y), label, font=fnt, fill=CREAM)
    return rect[2]


def wordmark(draw, x=72, y=52):
    fnt = font(SANS_B, 34)
    draw.text((x, y), "Agent", font=fnt, fill=CREAM)
    w1 = text_w(draw, "Agent", fnt)
    draw.text((x + w1, y), "Hive", font=fnt, fill=GOLD)
    w2 = text_w(draw, "Hive", fnt)
    draw.text((x + w1 + w2 + 10, y), "Inc", font=fnt, fill=MUTED)


def bars(draw, x=880, y=430):
    """Small spend-bars motif (baseline -> after). Decorative only, no values."""
    heights = [150, 105, 70]
    for i, h in enumerate(heights):
        bx = x + i * 86
        draw.rounded_rectangle([bx, y - h, bx + 56, y], radius=8, fill=GOLD if i == 2 else (90, 74, 38))
    draw.line([x - 18, y + 8, x + 3 * 86, y + 8], fill=GOLD, width=3)


def render(spec: dict, jpeg: bool = False) -> Image.Image:
    img = Image.new("RGB", (W, H), BG)
    img = glow(img)
    draw = ImageDraw.Draw(img)
    wordmark(draw)

    ex, ey = 72, 170
    draw.text((ex, ey), spec["eyebrow"], font=font(SANS_B, 27), fill=GOLD)

    hf = font(SERIF, spec.get("headline_size", 66))
    lines = wrap(draw, spec["headline"], hf, 740 if spec.get("bars") else 920)
    hy = ey + 58
    for i, line in enumerate(lines[:3]):
        color = GOLD_BRIGHT if (spec.get("gold_last_line") and i == len(lines) - 1) else CREAM
        draw.text((72, hy), line, font=hf, fill=color)
        hy += 80

    sf = font(SANS, 31)
    sy = hy + 22
    for line in wrap(draw, spec["sub"], sf, 820)[:2]:
        draw.text((72, sy), line, font=sf, fill=MUTED)
        sy += 44

    cf = font(SANS_B, 28)
    cx, cy = 72, H - 108
    for label in spec["chips"]:
        cx = chip(draw, cx, cy, label, cf) + 18

    if spec.get("bars"):
        bars(draw)
    return img


PAGES = [
    {
        "file": "og-home.png",
        "eyebrow": "AI FINOPS & AGENT RELIABILITY",
        "headline": "Stop paying for AI runs you don't need.",
        "headline_size": 60,
        "gold_last_line": True,
        "sub": "Free AI Spend Assessment, or the $2,500 Stabilization Sprint in 5 business days.",
        "chips": ["Free assessment", "$2,500 sprint · 5 business days"],
        "bars": True,
    },
    {
        "file": "og-consult.png",
        "eyebrow": "AGENT AUDIT & STABILIZATION SPRINT",
        "headline": "Cut agent spend and stop the loops.",
        "gold_last_line": True,
        "sub": "Inventory, approved fixes, spend controls, before-and-after report.",
        "chips": ["$2,500 one time", "5 business days"],
        "bars": True,
    },
    {
        "file": "og-assessment.png",
        "eyebrow": "FREE · NO BILL UPLOAD NEEDED",
        "headline": "Free AI Spend Assessment",
        "headline_size": 72,
        "sub": "Share your spend range, providers and main concern. We reply by email.",
        "chips": ["$0 to start", "No credentials needed"],
        "bars": True,
    },
    {
        "file": "og-concierge.png",
        "eyebrow": "FRACTIONAL AI OPERATIONS",
        "headline": "Someone watching your AI spend and failures.",
        "gold_last_line": True,
        "sub": "Business-day monitoring, monthly report, 1-business-day response.",
        "chips": ["$3,500/mo", "Teams of 30 to 200"],
    },
    {
        "file": "og-trust.png",
        "eyebrow": "TRUST & SECURITY",
        "headline": "You decide what we can access.",
        "gold_last_line": True,
        "sub": "Scoped, revocable access. Your approval before production changes.",
        "chips": ["Read-first access", "Rollback agreed up front"],
    },
    {
        "file": "og-send-your-bill.png",
        "eyebrow": "FREE AI BILL REVIEW",
        "headline": "Send your AI bill. Get a teardown.",
        "gold_last_line": True,
        "sub": "Redacted bill under mutual NDA. Written cost read and teardown video.",
        "chips": ["Mutual NDA", "Deleted within 7 days of delivery"],
    },
    {
        "file": "og-umber-finch.png",
        "eyebrow": "CLAUDE DESKTOP DEVICE CHECK",
        "headline": "Researchers called Umber Finch spyware.",
        "headline_size": 52,
        "gold_last_line": True,
        "sub": "What the encrypted module could inspect, what Anthropic said, and which builds removed it.",
        "chips": ["December 29, 2026", "$99 check for one computer"],
    },
    {
        "file": "og-claude-cleanup.png",
        "eyebrow": "ONE COMPUTER · ONE-TIME SERVICE",
        "headline": "Claude Desktop check and cleanup.",
        "headline_size": 52,
        "gold_last_line": True,
        "sub": "A remote session run by Daniel Graham, with you present. Short written report.",
        "chips": ["$99 one time", "No passwords requested"],
    },
]


def main() -> None:
    for spec in PAGES:
        img = render(spec)
        path = OUT / spec["file"]
        img.save(path, optimize=True)
        print(f"wrote {path.relative_to(ROOT)} {path.stat().st_size // 1024} KiB")
        if spec["file"] == "og-home.png":
            jpg = OUT / "og.jpg"
            img.save(jpg, quality=82, optimize=True)
            print(f"wrote {jpg.relative_to(ROOT)} {jpg.stat().st_size // 1024} KiB")


if __name__ == "__main__":
    main()
