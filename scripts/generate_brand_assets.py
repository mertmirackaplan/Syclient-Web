#!/usr/bin/env python3
"""Generate crisp Mint launch brand assets into public/ using Pillow with 4x supersampling.

Outputs:
  - public/og-image.png (1200x630)
  - public/favicon-32x32.png (32x32)
  - public/apple-touch-icon.png (180x180)
  - public/icon-512.png (512x512)
"""

from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# Exact warm-stone Mint palette
BG_CANVAS = "#F4F3EF"
BG_WHITE = "#FFFFFF"
BG_PILL = "#F2F1EC"
BORDER = "#E5E4DE"
RULE = "#E8E7E1"
INK = "#141413"
MUTED = "#6E6D67"
STONE = "#8C8B85"

# Exact three-blade angular Mint/Syclient emblem polygons (viewBox 0 0 120 72)
MINT_POLYS = [
    [(12.5, 34.8), (31.4, 27.6), (49.2, 6.8), (68.4, 6.8), (37.4, 33.4)],
    [(23.5, 39.2), (37.8, 36.1), (74.5, 14.2), (97.5, 17.8), (41.8, 45.2)],
    [(4.2, 38.6), (40.8, 53.6), (115.8, 29.8), (86.4, 24.4), (39.6, 46.8)],
]


def load_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    fonts_dir = Path(r"C:\Windows\Fonts")
    for name in candidates:
        p = fonts_dir / name
        if p.exists():
            return ImageFont.truetype(str(p), size=size)
    return ImageFont.load_default()


def draw_mint_emblem(
    draw: ImageDraw.ImageDraw,
    x: float,
    y: float,
    target_w: float,
    fill: str = INK,
) -> None:
    scale = target_w / 120.0
    for poly in MINT_POLYS:
        pts = [(x + px * scale, y + py * scale) for px, py in poly]
        draw.polygon(pts, fill=fill)


def make_icon(size: int, filename: str, rounded: bool = False, transparent: bool = False) -> None:
    ss = 4
    s = size * ss
    mode = "RGBA"
    bg = (0, 0, 0, 0) if transparent else BG_CANVAS
    img = Image.new(mode, (s, s), bg)
    draw = ImageDraw.Draw(img)

    if rounded and not transparent:
        radius = int(s * 0.22)
        img = Image.new(mode, (s, s), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)
        draw.rounded_rectangle([(0, 0), (s - 1, s - 1)], radius=radius, fill=BG_CANVAS, outline=BORDER, width=max(1, ss))
    elif not transparent:
        draw.rectangle([(0, 0), (s, s)], fill=BG_CANVAS)

    emblem_w = s * 0.72
    emblem_h = emblem_w * (72.0 / 120.0)
    ox = (s - emblem_w) / 2.0
    oy = (s - emblem_h) / 2.0 + s * 0.02
    draw_mint_emblem(draw, ox, oy, emblem_w, fill=INK)

    out = img.resize((size, size), Image.Resampling.LANCZOS)
    out.save(PUBLIC / filename, format="PNG", optimize=True)


def make_og_image() -> None:
    ss = 2
    w, h = 1200 * ss, 630 * ss
    img = Image.new("RGB", (w, h), BG_CANVAS)
    draw = ImageDraw.Draw(img)

    # White framed card
    pad = 44 * ss
    card = (pad, pad, w - pad, h - pad)
    radius = 22 * ss
    draw.rounded_rectangle(card, radius=radius, fill=BG_WHITE, outline=BORDER, width=2 * ss)

    # Top bar divider
    top_bar_h = 80 * ss
    draw.line([(pad, pad + top_bar_h), (w - pad, pad + top_bar_h)], fill=RULE, width=1 * ss)

    # Fonts
    font_bold = load_font(["segoeuib.ttf", "arialbd.ttf"], 58 * ss)
    font_sub = load_font(["segoeui.ttf", "arial.ttf"], 27 * ss)
    font_semi = load_font(["seguisb.ttf", "segoeuib.ttf", "arialbd.ttf"], 20 * ss)
    font_mono = load_font(["CascadiaMono.ttf", "consola.ttf"], 18 * ss)
    font_meta = load_font(["segoeui.ttf", "arial.ttf"], 20 * ss)

    # Top bar left: Mint emblem + breadcrumb
    inner_l = pad + 44 * ss
    inner_r = w - pad - 44 * ss
    draw_mint_emblem(draw, inner_l, pad + 26 * ss, 46 * ss, fill=INK)
    draw.text((inner_l + 60 * ss, pad + 27 * ss), "Mint", fill=MUTED, font=font_semi)
    draw.text((inner_l + 114 * ss, pad + 27 * ss), "/", fill="#C8C6BE", font=font_meta)
    draw.text((inner_l + 132 * ss, pad + 27 * ss), "Home", fill=INK, font=font_semi)

    # Top bar right: pill "VPU 2 · Windows & RTX"
    pill_text = "VPU 2  ·  Windows & RTX"
    bbox = draw.textbbox((0, 0), pill_text, font=font_mono)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pill_px, pill_py = 18 * ss, 9 * ss
    pill_w = tw + pill_px * 2
    pill_h = th + pill_py * 2
    px1 = inner_r - pill_w
    py1 = pad + (top_bar_h - pill_h) // 2
    draw.rounded_rectangle(
        [(px1, py1), (inner_r, py1 + pill_h)],
        radius=pill_h // 2,
        fill=BG_PILL,
        outline=BORDER,
        width=1 * ss,
    )
    draw.text((px1 + pill_px, py1 + pill_py - 2 * ss), pill_text, fill=MUTED, font=font_mono)

    # Main content: Headline + Subtitle
    headline_y = pad + top_bar_h + 74 * ss
    draw.text((inner_l, headline_y), "Train models locally —", fill=INK, font=font_bold)
    draw.text((inner_l, headline_y + 72 * ss), "quietly on your own GPU.", fill=INK, font=font_bold)

    sub_y = headline_y + 172 * ss
    draw.text(
        (inner_l, sub_y),
        "Native Windows studio with WDDM Shield, notebooks,",
        fill=MUTED,
        font=font_sub,
    )
    draw.text(
        (inner_l, sub_y + 39 * ss),
        "datasets, plugins, and terminal.",
        fill=MUTED,
        font=font_sub,
    )

    # Bottom hairline + strip
    bot_bar_h = 74 * ss
    bot_y = h - pad - bot_bar_h
    draw.line([(pad, bot_y), (w - pad, bot_y)], fill=RULE, width=1 * ss)

    # Status dot + left items
    dot_r = 4.5 * ss
    dot_cx = inner_l + dot_r
    dot_cy = bot_y + bot_bar_h // 2
    draw.ellipse([(dot_cx - dot_r, dot_cy - dot_r), (dot_cx + dot_r, dot_cy + dot_r)], fill=INK)
    draw.text(
        (inner_l + 20 * ss, bot_y + 24 * ss),
        "VPU 2 Free & Pro   ·   Local-First   ·   Windows 10/11",
        fill=MUTED,
        font=font_meta,
    )

    # Right company attribution
    right_label = "by Syclient"
    rb = draw.textbbox((0, 0), right_label, font=font_mono)
    rw = rb[2] - rb[0]
    draw.text((inner_r - rw, bot_y + 26 * ss), right_label, fill=STONE, font=font_mono)

    out = img.resize((1200, 630), Image.Resampling.LANCZOS)
    out.save(PUBLIC / "og-image.png", format="PNG", optimize=True)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    make_og_image()
    make_icon(32, "favicon-32x32.png", rounded=False, transparent=True)
    make_icon(180, "apple-touch-icon.png", rounded=True, transparent=False)
    make_icon(512, "icon-512.png", rounded=False, transparent=False)
    for name in ("og-image.png", "favicon-32x32.png", "apple-touch-icon.png", "icon-512.png"):
        p = PUBLIC / name
        print(f"Generated {p.name}: {p.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
