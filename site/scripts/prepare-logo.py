"""Cut the Auto Hustle mark out of its cream background and retint it for a dark page.

The source is the owner's WhatsApp profile picture: a flat cream field, a small
phone-UI circle in the bottom-right (removed), and black linework that would
disappear on the site background. Colored fills stay. The wordmark becomes gold.
A light gold stroke is added only outside the illustration so the silhouette
reads on near-black. MIT-free original artwork; this script is ours.
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = Path(
    "/home/ubuntu/.cursor/projects/workspace/assets/"
    "7fb26f12ffb65d9f216868a800ad39463e68d696c2cafa6fbf69004a09afcf45.png"
)
OUT_DIR = Path(__file__).resolve().parents[1] / "public"
BG = np.array([244.0, 240.0, 227.0], dtype=np.float32)
GOLD = np.array([236.0, 196.0, 106.0], dtype=np.float32)
STROKE = np.array([244.0, 224.0, 176.0], dtype=np.float32)
PAGE = (236, 236, 238, 255)


def monochrome(img: np.ndarray) -> np.ndarray:
    """Silver-gray mark for the light Liquid Glass page. Letters stay dark so they read."""
    out = img.copy()
    rgb = out[:, :, :3].astype(np.float32)
    luma = 0.2126 * rgb[:, :, 0] + 0.7152 * rgb[:, :, 1] + 0.0722 * rgb[:, :, 2]
    gray = np.stack([luma, luma, luma], axis=-1)
    h = out.shape[0]
    y0 = int(h * 0.74)
    letters = (out[y0:, :, 3] > 36) & (luma[y0:] > 70)
    gray[y0:][letters] = 28
    out[:, :, :3] = np.clip(gray, 0, 255).astype(np.uint8)
    return out


def trim_wordmark_edge(img: np.ndarray) -> np.ndarray:
    """Drop the frame's right bar after the final E, and the broken underline stub.

    The rounded rectangle that used to close the wordmark survives the background
    cut as a vertical bracket beside the E, plus a detached chip of the underline.
    The letters and the continuous underline stay.
    """
    out = img.copy()
    alpha = out[:, :, 3]
    h, w = alpha.shape
    op = alpha > 28
    row_n = op.sum(axis=1)
    empty = row_n < max(8, int(w * 0.008))

    spans: list[tuple[int, int]] = []
    y = int(h * 0.62)
    while y < h:
        if not empty[y]:
            y += 1
            continue
        start = y
        while y < h and empty[y]:
            y += 1
        if y - start >= 3:
            spans.append((start, y))
    if not spans:
        return out

    word_top = spans[0][1]
    letter_bot = spans[1][0] if len(spans) > 1 else h
    under_top = spans[1][1] if len(spans) > 1 else h
    if letter_bot <= word_top:
        return out

    band = op[word_top:letter_bot]
    occ = band.sum(axis=0)
    band_h = letter_bot - word_top
    solid = np.where(occ > band_h * 0.55)[0]
    if solid.size == 0:
        return out

    runs: list[tuple[int, int]] = []
    s = p = int(solid[0])
    for x in solid[1:]:
        x = int(x)
        if x == p + 1:
            p = x
        else:
            runs.append((s, p))
            s = p = x
    runs.append((s, p))
    if len(runs) < 2:
        return out

    prev_r = runs[-2][1]
    bar_l, bar_r = runs[-1]
    if bar_l - prev_r < 2 or (bar_r - bar_l) > int(w * 0.08):
        return out

    # The bracket is every right-hand run that starts past the E.
    for y in range(word_top, letter_bot):
        xs = np.where(out[y, :, 3] > 28)[0]
        if xs.size == 0:
            continue
        segs: list[tuple[int, int]] = []
        s = p = int(xs[0])
        for x in xs[1:]:
            x = int(x)
            if x <= p + 1:
                p = x
            else:
                segs.append((s, p))
                s = p = x
        segs.append((s, p))
        for seg_l, seg_r in segs:
            if seg_l > prev_r + 2:
                out[y, seg_l : seg_r + 1, 3] = 0
    # A few antialiased pixels of the bar sit just left of that run and touch the E.
    fringe = max(0, bar_l - 3)
    out[word_top:letter_bot, fringe:, 3] = 0

    # Detached chips of the underline, to the right of the continuous stroke.
    if under_top < h:
        for y in range(under_top, h):
            xs = np.where(out[y, :, 3] > 28)[0]
            if xs.size == 0:
                continue
            segs = []
            s = p = int(xs[0])
            for x in xs[1:]:
                x = int(x)
                if x <= p + 1:
                    p = x
                else:
                    segs.append((s, p))
                    s = p = x
            segs.append((s, p))
            if len(segs) < 2:
                continue
            main = max(segs, key=lambda seg: seg[1] - seg[0])
            for seg_l, seg_r in segs:
                if seg_l > main[1] + 2:
                    out[y, seg_l : seg_r + 1, 3] = 0
    return out


def main() -> None:
    im = Image.open(SRC).convert("RGBA")
    rgb = np.array(im).astype(np.float32)[:, :, :3]
    h, w = rgb.shape[:2]
    yy, xx = np.ogrid[:h, :w]

    # Phone UI circle sits on the cream, just past the wordmark underline.
    cx, cy, rad = 1102.0, 1094.0, 46.0
    circle = (xx - cx) ** 2 + (yy - cy) ** 2 <= rad ** 2
    lum0 = rgb.mean(axis=2)
    rgb = rgb.copy()
    # Keep the black underline; drop the pale phone-UI circle and its gray half.
    rgb[circle & (lum0 > 55)] = BG

    dist = np.linalg.norm(rgb - BG, axis=2)
    alpha = np.clip((dist - 12.0) / 30.0, 0.0, 1.0)
    fg = rgb.copy()
    m = alpha > 0.035
    fg[m] = BG + (rgb[m] - BG) / alpha[m, None]
    np.clip(fg, 0, 255, out=fg)

    # Wordmark (letters, frame, underline) sits under a clear gap near y=900.
    chroma = fg.max(axis=2) - fg.min(axis=2)
    word = (np.arange(h)[:, None] >= 905) & (alpha > 0.05) & (chroma < 48)
    fg[word] = GOLD

    # Gold stroke outside the illustration only, so black fills stay intact.
    ill = alpha.copy()
    ill[900:, :] = 0
    ill_img = Image.fromarray((np.clip(ill, 0, 1) * 255).astype(np.uint8), "L")
    dilated = np.array(ill_img.filter(ImageFilter.MaxFilter(9))).astype(np.float32) / 255.0
    ring = np.clip(dilated - ill, 0, 1)
    under_a = np.clip(ring * 0.92, 0, 1)
    under_rgb = STROKE

    src_a = alpha
    out_a = src_a + under_a * (1 - src_a)
    safe = np.maximum(out_a, 1e-4)
    out_rgb = (fg * src_a[:, :, None] + under_rgb * under_a[:, :, None] * (1 - src_a)[:, :, None]) / safe[:, :, None]
    out_a = np.where(out_a < 0.03, 0, out_a)
    rgba = np.dstack([np.clip(out_rgb, 0, 255), np.clip(out_a * 255, 0, 255)]).astype(np.uint8)

    # Drop the leftover phone-UI nub: a short run of pixels sitting under the
    # wordmark's right edge, narrower than the letters and the underline.
    alpha_px = rgba[:, :, 3]
    row_counts = (alpha_px > 30).sum(axis=1)
    for y in range(int(h * 0.75), h):
        if row_counts[y] == 0 or row_counts[y] > 24:
            continue
        cols = np.where(alpha_px[y] > 30)[0]
        if cols.size and cols.min() > int(w * 0.9):
            rgba[y, cols[0] : cols[-1] + 1, 3] = 0

    ys, xs = np.where(rgba[:, :, 3] > 14)
    pad = 24
    y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + 1 + pad)
    x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + 1 + pad)
    cropped = rgba[y0:y1, x0:x1]

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    hh, ww = cropped.shape[:2]
    opaque_rows = cropped[:, :, 3] > 30
    for y in range(hh):
        xs = np.where(opaque_rows[y])[0]
        if xs.size == 0 or xs.size > 40:
            continue
        if xs.min() > ww * 0.82:
            cropped[y, :, 3] = 0

    cropped = monochrome(trim_wordmark_edge(cropped))

    mark = Image.fromarray(cropped, "RGBA")
    mark.thumbnail((960, 960), Image.Resampling.LANCZOS)
    mark = mark.quantize(colors=192, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    mark_path = OUT_DIR / "logo-mark.png"
    mark.save(mark_path, optimize=True)

    # Nav / favicon: crowned head, not the full wordmark.
    ch, cw = cropped.shape[:2]
    opaque = cropped[:, :, 3] > 20
    # Illustration occupies the top ~78% (wordmark is the bottom band).
    cut = int(ch * 0.78)
    region = opaque[:cut]
    rys, rxs = np.where(region)
    top, bot = int(rys.min()), int(rys.max())
    left, right = int(rxs.min()), int(rxs.max())
    # Square on the upper body: crown through the chest, centered.
    side = int((right - left) * 0.62)
    mid_x = (left + right) // 2
    hx0 = max(0, mid_x - side // 2)
    hy0 = max(0, top - 8)
    hx1 = min(cw, hx0 + side)
    hy1 = min(cut, hy0 + side)
    head = cropped[hy0:hy1, hx0:hx1]
    # Pad to square
    sh, sw = head.shape[:2]
    side = max(sh, sw)
    square = np.zeros((side, side, 4), dtype=np.uint8)
    oy, ox = (side - sh) // 2, (side - sw) // 2
    square[oy : oy + sh, ox : ox + sw] = head
    nav = Image.fromarray(square, "RGBA")
    nav.thumbnail((512, 512), Image.Resampling.LANCZOS)
    nav.quantize(colors=128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(
        OUT_DIR / "logo-nav.png", optimize=True
    )

    def on_dark(image: Image.Image, size: int) -> Image.Image:
        canvas = Image.new("RGBA", (size, size), PAGE)
        fitted = image.copy()
        fitted.thumbnail((int(size * 0.86), int(size * 0.86)), Image.Resampling.LANCZOS)
        canvas.alpha_composite(fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2))
        return canvas

    touch = on_dark(nav, 180).convert("RGB")
    touch.save(OUT_DIR / "apple-touch-icon.png", optimize=True)

    icons = [on_dark(nav, s).convert("RGBA") for s in (16, 32, 48)]
    icons[0].save(
        OUT_DIR / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=icons[1:],
    )

    # Open Graph card, 1.91:1, for WhatsApp link previews.
    og = Image.new("RGBA", (1200, 630), PAGE)
    glow_layer = Image.new("RGBA", og.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(glow_layer)
    dr.ellipse((180, -80, 1020, 760), fill=(180, 184, 190, 80))
    og.alpha_composite(glow_layer.filter(ImageFilter.GaussianBlur(40)))
    logo = mark.convert("RGBA")
    logo.thumbnail((560, 560), Image.Resampling.LANCZOS)
    og.alpha_composite(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2))
    og.convert("RGB").save(OUT_DIR / "og.png", optimize=True, quality=90)

    # Review stills
    shown = mark.convert("RGBA")
    review = Image.new("RGB", (shown.width + 80, shown.height + 80), PAGE[:3])
    review.paste(shown, (40, 40), shown)
    review.resize((720, int(720 * review.height / review.width)), Image.Resampling.LANCZOS).save(
        "/tmp/logo-on-dark.jpg", quality=90
    )
    on_dark(nav, 256).convert("RGB").save("/tmp/favicon-preview.png")

    # Sanity: wordmark band should be gold, not black.
    band = cropped[int(ch * 0.82) :, :, :]
    op = band[:, :, 3] > 180
    med = np.median(band[op][:, :3], axis=0)
    print("wordmark median", med.astype(int), "mark", mark_path.stat().st_size, "nav", (OUT_DIR / "logo-nav.png").stat().st_size)


if __name__ == "__main__":
    main()
