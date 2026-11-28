#!/usr/bin/env python3
"""Copy the pre-rendered entry.png to /output/entry.png (stdlib only).

The PNG is rendered from page.html with render.mjs (headless Chromium)
and pinned here by SHA-256 + size, so the grader ships exactly the
image that was built and checked locally. No renderer runs here.
"""
import hashlib
import os
import shutil
import sys

# Pinned by render 29 Nov 2026: entry.png 297172 bytes.
EXPECTED_SHA256 = "7d53f5ab71276276ec9279f50f0ee9ec94388ab0f896c5e76f022c63c4b884bd"
EXPECTED_SIZE = 297172

PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


def sha256_of(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    src = os.path.join(here, "entry.png")
    if not os.path.isfile(src):
        print("entry.png missing next to main.py", file=sys.stderr)
        return 1
    with open(src, "rb") as f:
        magic = f.read(8)
    if magic != PNG_MAGIC:
        print("entry.png is not a PNG (bad magic)", file=sys.stderr)
        return 1
    size = os.path.getsize(src)
    if size != EXPECTED_SIZE:
        print(f"entry.png size {size} != pinned {EXPECTED_SIZE}", file=sys.stderr)
        return 1
    digest = sha256_of(src)
    if digest != EXPECTED_SHA256:
        print("entry.png sha256 mismatch", file=sys.stderr)
        print(f"  got:      {digest}", file=sys.stderr)
        print(f"  expected: {EXPECTED_SHA256}", file=sys.stderr)
        return 1
    out_dir = "/output"
    os.makedirs(out_dir, exist_ok=True)
    dst = os.path.join(out_dir, "entry.png")
    shutil.copyfile(src, dst)
    # Verify the copy, not just the source.
    if sha256_of(dst) != EXPECTED_SHA256 or os.path.getsize(dst) != EXPECTED_SIZE:
        print("output verification failed", file=sys.stderr)
        return 1
    print(f"OK /output/entry.png {size} bytes sha256={digest}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
