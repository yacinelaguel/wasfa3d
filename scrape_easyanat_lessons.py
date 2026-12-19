#!/usr/bin/env python3
"""
Easy Anat Lessons & Study Notes Scraper
---------------------------------------
Crawls https://easyanat.com/ pages, JS bundles, and JSON datasets to save:
  - All anatomical info / dictionary JSON files -> easyanat_classified/scraped_data/
  - Combined indexed lookup database           -> easyanat_classified/infos_scraped.json
  - Lesson & system plate pages (HTML/JSON)    -> easyanat_classified/lessons/

Uses only the Python 3 standard library (no pip install needed).
"""
from __future__ import annotations

import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import deque
from pathlib import Path

BASE_URL = "https://easyanat.com"
ROOT = Path(__file__).resolve().parent
OUT_DIR = ROOT / "easyanat_classified"
DATA_DIR = OUT_DIR / "scraped_data"
LESSONS_DIR = OUT_DIR / "lessons"
OUT_JSON = OUT_DIR / "infos_scraped.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept": "*/*",
}

START_PAGES = [
    "/",
    "/bibliotheque",
    "/scenes-radio",
    "/dissection",
    "/vue-pixel",
    "/anatobase",
    "/credits",
]

RE_SCRIPT = re.compile(
    r"""(?:src|href|from|import\s*\(|import\s+)["']([^"']+\.(?:m?js)(?:\?[^"']*)?)["']""",
    re.I,
)
RE_JSON = re.compile(
    r"""["'`](/?(?:data|assets|i18n|locales|fiches|dict|api|lessons|cours|planches)/[^"'`\s\\<>]+?\.json(?:\?[^"'`\s\\<>]*)?)["'`]""",
    re.I,
)
RE_HREF = re.compile(r"""href=["'](/[^"'#?]+)["']""", re.I)


def fetch(url: str, timeout: int = 30) -> bytes | None:
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code != 404:
            print(f"  [HTTP {e.code}] {url}")
        return None
    except Exception as e:
        print(f"  [ERR] {url} -> {e}")
        return None


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    LESSONS_DIR.mkdir(parents=True, exist_ok=True)

    js_queue: deque[str] = deque()
    seen_js: set[str] = set()
    json_urls: set[str] = set()
    page_paths: set[str] = set(START_PAGES)

    print("[1/4] Fetching core pages...")
    for path in list(START_PAGES):
        b = fetch(f"{BASE_URL}{path}")
        if not b:
            continue
        txt = b.decode("utf-8", errors="ignore")
        safe_page = (path.strip("/").replace("/", "_") or "home") + ".html"
        (LESSONS_DIR / safe_page).write_bytes(b)
        for m in RE_SCRIPT.finditer(txt):
            u = urllib.parse.urljoin(BASE_URL, m.group(1))
            if u.startswith(BASE_URL) and u not in seen_js:
                js_queue.append(u)
        for m in RE_JSON.finditer(txt):
            json_urls.add(urllib.parse.urljoin(BASE_URL, m.group(1)))
        for m in RE_HREF.finditer(txt):
            hp = m.group(1)
            if not any(hp.lower().endswith(ext) for ext in (".css", ".js", ".png", ".jpg", ".svg", ".ico", ".glb", ".woff2")):
                page_paths.add(hp)
        time.sleep(0.08)

    print(f"[2/4] Scanning JS bundles ({len(js_queue)} queued)...")
    while js_queue and len(seen_js) < 220:
        su = js_queue.popleft()
        if su in seen_js:
            continue
        seen_js.add(su)
        b = fetch(su)
        if not b:
            continue
        txt = b.decode("utf-8", errors="ignore")
        for m in RE_SCRIPT.finditer(txt):
            u = urllib.parse.urljoin(BASE_URL, m.group(1))
            if u.startswith(BASE_URL) and u not in seen_js:
                js_queue.append(u)
        for m in RE_JSON.finditer(txt):
            u = urllib.parse.urljoin(BASE_URL, m.group(1))
            if "/assets/assets/" in u or "/assets/data/" in u or "/data/cubes/" in u:
                continue
            json_urls.add(u)
        time.sleep(0.05)

    # Deduplicate JSON URLs by path
    by_path: dict[str, str] = {}
    for u in sorted(json_urls):
        p = urllib.parse.urlparse(u).path
        if p not in by_path or ("?v=" in u and "?v=" not in by_path[p]):
            by_path[p] = u

    print(f"[3/4] Downloading {len(by_path)} JSON lesson/info files...")
    downloaded = []
    combined_entries: dict[str, dict] = {}
    for i, (p, u) in enumerate(sorted(by_path.items()), 1):
        b = fetch(u)
        if not b:
            continue
        try:
            obj = json.loads(b.decode("utf-8", errors="ignore"))
        except Exception:
            continue
        safe = p.lstrip("/").replace("/", "_")
        (DATA_DIR / safe).write_bytes(b)
        downloaded.append({"path": p, "url": u, "file": safe, "bytes": len(b)})
        print(f"  [{i}/{len(by_path)}] {p} ({len(b)/1024:.1f} KB)")

        if isinstance(obj, dict):
            for k, v in obj.items():
                if isinstance(v, dict) and any(
                    f in v
                    for f in (
                        "fr", "en", "la", "name", "nom", "desc", "description",
                        "origine", "origin", "insertion", "action", "innervation",
                    )
                ):
                    combined_entries[k.lower().strip()] = v
        time.sleep(0.05)

    print(f"[4/4] Saving index ({len(combined_entries)} structures, {len(downloaded)} JSON files)...")
    summary = {
        "source": BASE_URL,
        "scripts_scanned": len(seen_js),
        "pages_saved": sorted(page_paths),
        "json_files_saved": len(downloaded),
        "indexed_structures": len(combined_entries),
        "files": downloaded,
        "entries": combined_entries,
    }
    OUT_JSON.write_text(json.dumps(summary, ensure_ascii=False), encoding="utf-8")
    print(f"\nDONE! Saved lessons & info database to:\n  {OUT_JSON}")


if __name__ == "__main__":
    main()