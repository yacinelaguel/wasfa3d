#!/usr/bin/env python3
"""
Scrapes Easy Anat's public JSON anatomical info / dictionary files directly
into easyanat_classified/infos_scraped.json so the offline 3D viewer displays
real medical descriptions, French/English/Latin names, origins, insertions, etc.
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
OUT_JSON = OUT_DIR / "infos_scraped.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept": "*/*",
}

RE_SCRIPT = re.compile(r"""(?:src|href|from|import\s*\(|import\s+)["']([^"']+\.(?:m?js)(?:\?[^"']*)?)["']""", re.I)
RE_JSON = re.compile(r"""["'`](/?(?:data|assets|i18n|locales|fiches|dict|api)/[^"'`\s\\<>]+?\.json(?:\?[^"'`\s\\<>]*)?)["'`]""", re.I)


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
    queue: deque[str] = deque()
    seen_js: set[str] = set()
    json_urls: set[str] = set()

    print("[1/3] Scanning Easy Anat pages for JS bundles and JSON info files...")
    for path in ["/", "/bibliotheque", "/scenes-radio", "/dissection"]:
        b = fetch(f"{BASE_URL}{path}")
        if not b:
            continue
        txt = b.decode("utf-8", errors="ignore")
        for m in RE_SCRIPT.finditer(txt):
            u = urllib.parse.urljoin(BASE_URL, m.group(1))
            if u.startswith(BASE_URL) and u not in seen_js:
                queue.append(u)
        for m in RE_JSON.finditer(txt):
            json_urls.add(urllib.parse.urljoin(BASE_URL, m.group(1)))

    print(f"[2/3] Scanning JS bundles ({len(queue)} queued)...")
    while queue and len(seen_js) < 200:
        su = queue.popleft()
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
                queue.append(u)
        for m in RE_JSON.finditer(txt):
            u = urllib.parse.urljoin(BASE_URL, m.group(1))
            if "/assets/assets/" in u or "/assets/data/" in u:
                continue
            if "/data/cubes/" in u:
                continue
            json_urls.add(u)
        time.sleep(0.05)

    # Deduplicate by path
    by_path: dict[str, str] = {}
    for u in sorted(json_urls):
        p = urllib.parse.urlparse(u).path
        if p not in by_path or ("?v=" in u and "?v=" not in by_path[p]):
            by_path[p] = u

    print(f"[3/3] Downloading {len(by_path)} JSON info datasets...")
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

        # Index any dict-of-structures entries for instant viewer lookup
        if isinstance(obj, dict):
            for k, v in obj.items():
                if isinstance(v, dict) and any(f in v for f in ("fr", "en", "la", "name", "nom", "desc", "description", "origine", "origin", "insertion", "action", "innervation")):
                    combined_entries[k.lower().strip()] = v
        time.sleep(0.05)

    summary = {
        "source": BASE_URL,
        "scripts_scanned": len(seen_js),
        "json_files_saved": len(downloaded),
        "indexed_structures": len(combined_entries),
        "files": downloaded,
        "entries": combined_entries,
    }
    OUT_JSON.write_text(json.dumps(summary, ensure_ascii=False), encoding="utf-8")
    print(f"\nDONE! Saved {len(downloaded)} JSON info files & indexed {len(combined_entries)} structures -> {OUT_JSON}")


if __name__ == "__main__":
    main()
