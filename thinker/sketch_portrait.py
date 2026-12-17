#!/usr/bin/env python3
"""Turn a thinker's photo into a pencil-sketch portrait for the Key Thinker card.

Every portrait goes through the same steps, so the whole set matches:
crop a square around the face, even out the contrast of old photos,
pencil-sketch it (a "colour dodge" of the photo against a blurred negative),
add light cross-hatching in the shadows, tint it graphite on warm paper,
and fade the edges into a circle.

Usage (from the repository root):
    python3 thinker/sketch_portrait.py                # every photo in thinker/photos/
    python3 thinker/sketch_portrait.py pigou          # one thinker, by file name
    python3 thinker/sketch_portrait.py pigou --crop 0.5,0.32,0.55
        (--crop x,y,size as fractions of the photo: the face's centre and the
         square's width. Use it when the automatic crop picks the wrong spot.)
    python3 thinker/sketch_portrait.py friedman --sketched
        (the source is already a drawing, such as an AI-generated sketch: keep its
         lines and only crop, tint, and circle it so it matches the set)

Input:  thinker/photos/<slug>.jpg|.jpeg|.png|.webp   (the original photo)
Output: thinker/portraits/<slug>.webp                (600 x 600, transparent corners)

Each photo needs an entry in thinker/photo-credits.json (source, license, credit).
The script warns about any photo without one. Only use photos whose license
allows changes: public domain, CC0, CC BY, or CC BY-SA.
"""
import argparse
import json
import sys
from pathlib import Path

import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
PHOTOS = HERE / "photos"
OUT = HERE / "portraits"
CREDITS = HERE / "photo-credits.json"
SIZE = 600

GRAPHITE = np.array([66, 58, 47], dtype=np.float32)   # BGR of #2f3a42
PAPER = np.array([248, 253, 255], dtype=np.float32)   # BGR of #fffdf8


def find_face(gray):
    """Return (cx, cy, size) of a square around the largest face, or None."""
    faces = []
    path = Path(getattr(getattr(cv2, "data", None), "haarcascades", "")) / "haarcascade_frontalface_default.xml"
    if path.exists():
        cascade = cv2.CascadeClassifier(str(path))
        faces = list(cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5,
                                              minSize=(gray.shape[1] // 12, gray.shape[1] // 12)))
    else:  # some OpenCV builds ship without the cascade files; scikit-image has one
        try:
            from skimage.feature import Cascade
            from skimage.data import lbp_frontal_face_cascade_filename
            det = Cascade(lbp_frontal_face_cascade_filename())
            side = min(gray.shape)
            found = det.detect_multi_scale(img=gray, scale_factor=1.15, step_ratio=1,
                                           min_size=(side // 10, side // 10), max_size=(side, side))
            faces = [(f["c"], f["r"], f["width"], f["height"]) for f in found]
        except ImportError:
            pass
    if not faces:
        return None
    x, y, w, h = max(faces, key=lambda f: f[2] * f[3])
    # Head and a little shoulder: the face fills about 45% of the square.
    return x + w / 2, y + h * 0.62, w * 2.2


def crop_square(img, crop=None):
    h, w = img.shape[:2]
    if crop:
        fx, fy, fs = crop
        cx, cy, size = fx * w, fy * h, fs * w
    else:
        found = find_face(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY))
        if found:
            cx, cy, size = found
        else:  # fall back to the upper middle, where portraits usually put the head
            size = min(w, h) * 0.9
            cx, cy = w / 2, min(h / 2, size / 2 + h * 0.04)
            print("  no face found; used the upper middle (try --crop if it's off)")
    size = min(size, w, h)
    x0 = int(round(min(max(cx - size / 2, 0), w - size)))
    y0 = int(round(min(max(cy - size / 2, 0), h - size)))
    s = int(round(size))
    return cv2.resize(img[y0:y0 + s, x0:x0 + s], (SIZE, SIZE), interpolation=cv2.INTER_AREA)


def hatch(shape, angle, spacing, rng):
    """A field of slightly wobbly parallel pencil strokes (255 = no stroke)."""
    h, w = shape
    layer = np.full((h * 2, w * 2), 255, np.uint8)
    for i in range(-h * 2, w * 4, spacing):
        # Each line is a run of strokes with small breaks, like a hand going over the page.
        t = 0.0
        while t < 1:
            seg = rng.uniform(0.04, 0.12)
            p0 = (int(i - h * 2 * t) + int(rng.integers(-1, 2)), int(h * 4 * t))
            p1 = (int(i - h * 2 * (t + seg)) + int(rng.integers(-1, 2)), int(h * 4 * (t + seg)))
            cv2.line(layer, p0, p1, int(rng.integers(0, 70)), 1, cv2.LINE_AA)
            t += seg + rng.uniform(0.004, 0.02)
    m = cv2.getRotationMatrix2D((w, h), angle - 45, 1.0)
    layer = cv2.warpAffine(layer, m, (w * 2, h * 2), borderValue=255)
    return layer[h // 2:h // 2 + h, w // 2:w // 2 + w]


def sketch(img, seed=7):
    rng = np.random.default_rng(seed)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    gray = cv2.createCLAHE(clipLimit=2.2, tileGridSize=(6, 6)).apply(gray)
    gray = cv2.bilateralFilter(gray, 7, 40, 7)          # smooth skin, keep edges

    # Pencil lines: colour-dodge the photo against its blurred negative.
    blur = cv2.GaussianBlur(255 - gray, (0, 0), 9)
    lines = cv2.divide(gray, 255 - blur, scale=256)
    lines = cv2.LUT(lines, np.array([min(255, max(0, int((v / 255) ** 2.2 * 255))) for v in range(256)], np.uint8))

    # Soft shading so faces keep their form, kept light.
    tone = cv2.GaussianBlur(gray, (0, 0), 3).astype(np.float32) / 255
    tone = 0.55 + 0.45 * tone

    # Cross-hatching in the shadows: one direction in mid shadow, two in deep shadow.
    dark = 1 - cv2.GaussianBlur(gray, (0, 0), 4).astype(np.float32) / 255
    h1 = hatch(gray.shape, 40, 6, rng).astype(np.float32) / 255
    h2 = hatch(gray.shape, -35, 7, rng).astype(np.float32) / 255
    hatching = 1 - (1 - h1) * np.clip((dark - 0.35) * 2.2, 0, 1) * 0.55
    hatching *= 1 - (1 - h2) * np.clip((dark - 0.6) * 2.5, 0, 1) * 0.5

    value = (lines.astype(np.float32) / 255) * tone * hatching   # 1 = paper, 0 = graphite
    value = np.clip(value, 0, 1)

    # Paper grain.
    grain = rng.normal(0, 0.025, value.shape).astype(np.float32)
    value = np.clip(value + cv2.GaussianBlur(grain, (0, 0), 0.8), 0, 1)

    return finish(value, rng)


def finish(value, rng):
    """Tint a 0-1 value map (1 = paper) graphite on warm paper and fade it into a circle."""
    rgb = GRAPHITE + (PAPER - GRAPHITE) * value[..., None]

    # Circle with a soft, slightly uneven edge, like a vignette drawn by hand.
    yy, xx = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32)
    r = np.hypot(xx - SIZE / 2, yy - SIZE / 2) / (SIZE / 2)
    wobble = cv2.GaussianBlur(rng.normal(0, 1, (SIZE, SIZE)).astype(np.float32), (0, 0), 18) * 0.9
    alpha = np.clip((0.97 - r + wobble * 0.04) / 0.12, 0, 1)
    # Lighten toward the edge so the drawing fades out rather than stopping.
    fade = np.clip((0.97 - r) / 0.3, 0, 1)[..., None]
    rgb = PAPER + (rgb - PAPER) * fade

    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    return out


def already_sketched(img, seed=7):
    """For a portrait that is already a drawing: keep its lines, match the set's tint and circle."""
    rng = np.random.default_rng(seed)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    # Stretch so the paper reads as paper and the darkest lines as full graphite.
    lo, hi = np.percentile(gray, 1.5), np.percentile(gray, 92)
    value = np.clip((gray - lo) / max(hi - lo, 1), 0, 1) ** 1.1
    return finish(value, rng)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("names", nargs="*", help="file names (without extension) in thinker/photos/")
    ap.add_argument("--crop", help="x,y,size as fractions of the photo")
    ap.add_argument("--sketched", action="store_true",
                    help="the source is already a drawing: crop, tint and circle it without re-sketching")
    args = ap.parse_args()

    credits = json.loads(CREDITS.read_text()) if CREDITS.exists() else {}
    photos = sorted(p for p in PHOTOS.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
    if args.names:
        photos = [p for p in photos if p.stem in args.names]
    if not photos:
        sys.exit("No matching photos in thinker/photos/.")
    crop = tuple(float(v) for v in args.crop.split(",")) if args.crop else None

    OUT.mkdir(exist_ok=True)
    for p in photos:
        print(p.name)
        if p.stem not in credits:
            print(f"  WARNING: no entry for '{p.stem}' in thinker/photo-credits.json")
        img = cv2.imread(str(p), cv2.IMREAD_COLOR)
        if img is None:
            print("  could not read this file; skipped")
            continue
        square = crop_square(img, crop)
        result = already_sketched(square) if args.sketched else sketch(square)
        dest = OUT / f"{p.stem}.webp"
        cv2.imwrite(str(dest), result, [cv2.IMWRITE_WEBP_QUALITY, 88])
        print(f"  -> {dest.relative_to(HERE.parent)}")


if __name__ == "__main__":
    main()
