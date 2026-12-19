#!/usr/bin/env python3
"""
Easy Anat Lessons & Study-Card Scraper v2
-----------------------------------------
Crawls ALL Easy Anat HTML pages + Vite/Rolldown JS chunks recursively to collect:
  1. All public JSON datasets (fiches, structures, videos, clinical notes, i18n, etc.)
  2. All JS chunks containing anatomical lesson data (Action, Vascularisation,
     Innervation, Origine, Insertion, En clinique / EDN, Extraits lies / YouTube)
  3. Any embedded YouTube video references (e.g. Pr Olivier Trost excerpts)

Outputs:
  - easyanat_classified/scraped_data/*.json
  - easyanat_classified/scraped_js/*.js
  - easyanat_classified/infos_scraped.json
  - easyanat_classified/scraped_report.json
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
LESSONS_HTML_DIR = OUT_DIR / "lessons"
DATA_DIR = OUT_DIR / "scraped_data"
JS_DIR = OUT_DIR / "scraped_js"
OUT_JSON = OUT_DIR / "infos_scraped.json"
REPORT_JSON = OUT_DIR / "scraped_report.json"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept": "*/*",
    "Referer": f"{BASE_URL}/",
}

PAGES = [
    "/",
    "/bibliotheque",
    "/scenes-radio",
    "/dissection",
    "/vue-pixel",
    "/anatobase",
    "/credits",
]

# Match HTML attributes, ES imports, dynamic imports, and Vite/Rolldown asset arrays
RE_JS_ATTR = re.compile(
    r"""(?:src|href|from)\s*[:=]?\s*["'`]([^"'`\s\\<>]+?\.(?:m?js)(?:\?[^"'`\s\\<>]*)?)["'`]""",
    re.I,
)
RE_JS_IMPORT = re.compile(
    r"""import\s*\(\s*["'`]([^"'`\s\\<>]+?\.(?:m?js)(?:\?[^"'`\s\\<>]*)?)["'`]\s*\)""",
    re.I,
)
RE_JS_LITERAL = re.compile(
    r"""["'`]((?:\.{0,2}/|assets/)[A-Za-z0-9_./-]+\.(?:m?js)(?:\?[^"'`\s\\<>]*)?)["'`]""",
    re.I,
)

# Match ANY local JSON file path referenced in HTML or JS
RE_JSON_PATH = re.compile(
    r"""["'`]((?:\.{0,2}/|/?(?:data|assets|i18n|locales|fiches|dict|api|json|extraits|videos|clinique)/)[A-Za-z0-9_./-]*?\.json(?:\?[^"'`\s\\<>]*)?)["'`]""",
    re.I,
)

# Match YouTube video links or IDs inside JS/JSON
RE_YOUTUBE_URL = re.compile(
    r"""https?://(?:www\.)?(?:youtube\.com/(?:watch\?v=|embed/|shorts/)|youtu\.be/|youtube-nocookie\.com/embed/)[A-Za-z0-9_-]{11}[^"'`\s\\<>]*""",
    re.I,
)

LESSON_KEYWORDS = (
    "vascularisation",
    "innervation",
    "terminaison",
    "clinique",
    "externat",
    "extraits",
    "youtube",
    "youtu.be",
    "trost",
    "origine",
    "insertion",
    "abaisseur",
    "septum nasal",
)

ENTRY_FIELDS = (
    "fr", "en", "la", "name", "nom", "desc", "description",
    "origine", "origin", "insertion", "terminaison",
    "action", "actions", "innervation", "vascularisation",
    "clinique", "edn", "externat", "extraits", "videos", "video",
)

SKIP_JSON_SUBSTRINGS = (
    "/data/cubes/",
    "/assets/assets/",
    "/assets/data/",
    "manifest.webmanifest",
    "package.json",
    "tsconfig.json",
)


def fetch(url: str, timeout: int = 30) -> bytes | None:
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        if e.code not in (403, 404):
            print(f"  [HTTP {e.code}] {url}")
        return None
    except Exception as e:
        print(f"  [ERR] {url} -> {e}")
        return None


def norm_url(base: str, raw: str) -> str | None:
    raw = raw.strip()
    if not raw or raw.startswith(("data:", "blob:", "http://", "https://")) and not raw.startswith(BASE_URL):
        return None
    u = urllib.parse.urljoin(base, raw)
    # Collapse accidental /assets/assets/ if any
    if not u.startswith(BASE_URL):
        return None
    return u.split("#")[0]


def collect_refs_from_text(txt: str, base_url: str, js_queue: deque[str], seen_js: set[str], json_urls: set[str], yt_urls: set[str]) -> None:
    for rx in (RE_JS_ATTR, RE_JS_IMPORT, RE_JS_LITERAL):
        for m in rx.finditer(txt):
            u = norm_url(base_url, m.group(1))
            if u and "/__l5e/" not in u and "draco" not in u.lower():
                path_key = urllib.parse.urlparse(u).path
                if path_key not in seen_js:
                    js_queue.append(u)
    for m in RE_JSON_PATH.finditer(txt):
        u = norm_url(base_url, m.group(1))
        if not u:
            continue
        low = u.lower()
        if any(s in low for s in SKIP_JSON_SUBSTRINGS):
            continue
        json_urls.add(u)
    for m in RE_YOUTUBE_URL.finditer(txt):
        yt_urls.add(m.group(0))


def safe_filename(path: str, prefix: str = "") -> str:
    name = path.lstrip("/").replace("/", "_").replace("\\", "_")
    name = re.sub(r"[^A-Za-z0-9._-]", "_", name)
    if prefix and not name.startswith(prefix):
        name = prefix + name
    return name


def index_json_object(obj, combined_entries: dict[str, dict]) -> int:
    added = 0
    if isinstance(obj, dict):
        # Direct map: { "key": { ... anatomical fields ... } }
        for k, v in obj.items():
            if isinstance(v, dict) and any(f in v for f in ENTRY_FIELDS):
                key = str(k).lower().strip()
                if key not in combined_entries or len(str(v)) > len(str(combined_entries[key])):
                    combined_entries[key] = v
                    added += 1
            elif isinstance(v, (dict, list)):
                if k.lower() in ("fiches", "structures", "entries", "items", "data", "muscles", "os", "extraits", "videos"):
                    added += index_json_object(v, combined_entries)
    elif isinstance(obj, list):
        for item in obj:
            if isinstance(item, dict) and any(f in item for f in ENTRY_FIELDS):
                k = str(item.get("id") or item.get("slug") or item.get("key") or item.get("fr") or item.get("nom") or item.get("name") or "").lower().strip()
                if k:
                    if k not in combined_entries or len(str(item)) > len(str(combined_entries[k])):
                        combined_entries[k] = item
                        added += 1
    return added


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    JS_DIR.mkdir(parents=True, exist_ok=True)

    js_queue: deque[str] = deque()
    seen_js: set[str] = set()
    json_urls: set[str] = set()
    yt_urls: set[str] = set()

    print("[1/4] Seeding from local HTML files & live Easy Anat pages...")
    if LESSONS_HTML_DIR.exists():
        for hp in sorted(LESSONS_HTML_DIR.glob("*.html")):
            txt = hp.read_text(encoding="utf-8", errors="ignore")
            collect_refs_from_text(txt, BASE_URL + "/", js_queue, seen_js, json_urls, yt_urls)
            print(f"  [local] {hp.name} -> queue={len(js_queue)}, json={len(json_urls)}")

    for p in PAGES:
        url = BASE_URL + p
        b = fetch(url)
        if not b:
            continue
        txt = b.decode("utf-8", errors="ignore")
        collect_refs_from_text(txt, url, js_queue, seen_js, json_urls, yt_urls)
        print(f"  [live]  {p} -> queue={len(js_queue)}, json={len(json_urls)}")
        time.sleep(0.05)

    print(f"\n[2/4] Recursively scanning JS bundles (initial queue: {len(js_queue)})...")
    js_lesson_chunks = []
    scanned_count = 0
    MAX_JS = 600

    while js_queue and scanned_count < MAX_JS:
        su = js_queue.popleft()
        path_key = urllib.parse.urlparse(su).path
        if path_key in seen_js:
            continue
        seen_js.add(path_key)

        b = fetch(su)
        if not b:
            continue
        scanned_count += 1
        txt = b.decode("utf-8", errors="ignore")

        # Resolve relative imports from this script's directory
        collect_refs_from_text(txt, su, js_queue, seen_js, json_urls, yt_urls)

        low = txt.lower()
        hits = [kw for kw in LESSON_KEYWORDS if kw in low]
        if hits:
            fname = safe_filename(path_key)
            (JS_DIR / fname).write_bytes(b)
            js_lesson_chunks.append({
                "url": su,
                "file": fname,
                "bytes": len(b),
                "keywords": hits,
            })
            print(f"  [JS HIT #{len(js_lesson_chunks)}] {path_key} ({len(b)/1024:.1f} KB) -> {', '.join(hits[:6])}")

        if scanned_count % 25 == 0:
            print(f"  ...scanned {scanned_count} JS files | queue={len(js_queue)} | json={len(json_urls)} | yt={len(yt_urls)}")
        time.sleep(0.03)

    # Deduplicate JSONs by path (prefer ?v= versioned URL)
    by_path: dict[str, str] = {}
    for u in sorted(json_urls):
        p = urllib.parse.urlparse(u).path
        if p not in by_path or ("?v=" in u and "?v=" not in by_path[p]):
            by_path[p] = u

    print(f"\n[3/4] Downloading {len(by_path)} discovered JSON files...")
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
        safe = safe_filename(p)
        (DATA_DIR / safe).write_bytes(b)
        indexed_here = index_json_object(obj, combined_entries)
        downloaded.append({
            "path": p,
            "url": u,
            "file": safe,
            "bytes": len(b),
            "indexed": indexed_here,
        })
        print(f"  [{i}/{len(by_path)}] {p} ({len(b)/1024:.1f} KB, +{indexed_here} indexed)")
        time.sleep(0.03)

    print("\n[4/4] Writing infos_scraped.json & scraped_report.json...")
    report = {
        "source": BASE_URL,
        "scripts_scanned": scanned_count,
        "js_lesson_chunks_count": len(js_lesson_chunks),
        "js_lesson_chunks": sorted(js_lesson_chunks, key=lambda x: -len(x["keywords"])),
        "json_files_saved": len(downloaded),
        "json_files": downloaded,
        "youtube_urls_found": len(yt_urls),
        "youtube_urls_sample": sorted(yt_urls)[:100],
        "indexed_structures": len(combined_entries),
    }
    REPORT_JSON.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

    summary = {
        "source": BASE_URL,
        "scripts_scanned": scanned_count,
        "json_files_saved": len(downloaded),
        "js_lesson_chunks": len(js_lesson_chunks),
        "youtube_urls_found": len(yt_urls),
        "indexed_structures": len(combined_entries),
        "files": downloaded,
        "youtube_urls": sorted(yt_urls),
        "entries": combined_entries,
    }
    OUT_JSON.write_text(json.dumps(summary, ensure_ascii=False), encoding="utf-8")

    print("\n============================================================")
    print(f"DONE!")
    print(f"  JS bundles scanned : {scanned_count}")
    print(f"  JS lesson chunks   : {len(js_lesson_chunks)}  -> {JS_DIR}")
    print(f"  JSON files saved   : {len(downloaded)}  -> {DATA_DIR}")
    print(f"  YouTube links found: {len(yt_urls)}")
    print(f"  Indexed structures : {len(combined_entries)}")
    print(f"  Report saved       : {REPORT_JSON}")
    print("============================================================")


if __name__ == "__main__":
    main()
