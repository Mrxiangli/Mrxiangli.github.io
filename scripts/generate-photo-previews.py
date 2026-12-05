#!/usr/bin/env python3
"""Regenerate browsing previews after adding photos; originals are untouched.

Install dependencies: python3 -m pip install Pillow PyYAML
Run: python3 scripts/generate-photo-previews.py
Commit assets/photo-previews and _data/photo_previews.json with the new photos.
"""
import hashlib
import json
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import yaml
from PIL import Image, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "assets/photo-previews"
OUTPUT.mkdir(parents=True, exist_ok=True)
albums = yaml.safe_load((ROOT / "_data/map_locations.yml").read_text())
manifest = {}
for album in albums:
    folder = parse_qs(urlparse(album["link"]).query)["folder"][0]
    for path in sorted((ROOT / folder.lstrip("/")).iterdir()):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        digest = hashlib.sha256(path.read_bytes()).hexdigest()[:16]
        with Image.open(path) as original:
            image = ImageOps.exif_transpose(original).convert("RGB")
            profile = original.info.get("icc_profile")
        width, height = image.size
        sources = []
        for size in sorted({min(640, max(image.size)), min(1280, max(image.size))}):
            preview = image.copy()
            preview.thumbnail((size, size), Image.Resampling.LANCZOS)
            target = OUTPUT / f"{digest}-{size}.jpg"
            preview.save(target, "JPEG", quality=78, optimize=True, progressive=True, icc_profile=profile)
            # Detect blank conversion output while allowing genuinely dark photos.
            with Image.open(target) as result:
                source_variation = max(ImageStat.Stat(image.resize((32, 32))).stddev)
                result_variation = max(ImageStat.Stat(result.resize((32, 32))).stddev)
                if source_variation > 5 and result_variation < 1:
                    raise RuntimeError(f"Blank preview generated for {path}")
            sources.append({"path": "/" + target.relative_to(ROOT).as_posix(),
                            "width": preview.width, "height": preview.height})
        manifest["/" + path.relative_to(ROOT).as_posix()] = {
            "width": width, "height": height, "sources": sources}

(ROOT / "_data/photo_previews.json").write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
original_bytes = sum((ROOT / path.lstrip("/")).stat().st_size for path in manifest)
preview_bytes = sum((ROOT / entry["sources"][-1]["path"].lstrip("/")).stat().st_size for entry in manifest.values())
print(f"Generated and checked previews for {len(manifest)} photos.")
print(f"Originals: {original_bytes / 1048576:.1f} MB; largest previews: {preview_bytes / 1048576:.1f} MB.")
