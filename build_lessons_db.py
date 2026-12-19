# -*- coding: utf-8 -*-
"""
build_lessons_db.py
Fusionne toutes les fiches anatomiques (A-Z), perles cliniques,
extraits vidéo (YouTube / Pr Olivier Trost) et dictionnaires scientifiques
(i18n_en_noms.json, i18n_ar_noms.json, i18n_la_noms.json) dans :
  easyanat_classified/lessons_fr.json
  easyanat_classified/lessons_ar.json
  easyanat_classified/lessons_en.json
"""
import glob
import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CLASSIFIED_DIR = BASE_DIR / "easyanat_classified"
SCRAPED_DATA = CLASSIFIED_DIR / "scraped_data"
SCRAPED_JS = CLASSIFIED_DIR / "scraped_js"
INFOS_PATH = CLASSIFIED_DIR / "infos_scraped.json"

PERLE_PREFIX_RE = re.compile(r"^(?:mu|os|rep|za-[a-z]{2}):\s*", re.IGNORECASE)
SIDE_SUFFIX_RE = re.compile(
    r"(?:\.(?:l|r|el|er)|_(?:l|r|left|right)|\s*\((?:left|right|l|r|droit|droite|gauche)\))$",
    re.IGNORECASE,
)


def norm_key(name: str) -> str:
    if not name:
        return ""
    s = PERLE_PREFIX_RE.sub("", str(name).strip())
    s = s.replace("_", " ").replace("-", " ")
    s = re.sub(r"\s+", " ", s).strip()
    s = SIDE_SUFFIX_RE.sub("", s).strip()
    s = re.sub(r"\s+", " ", s).strip().lower()
    return s


def load_json_safe(path: Path):
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        print(f"  [WARN] Lecture impossible : {path.name} ({e})")
        return None


def extract_youtube_from_js(js_path: Path):
    found = {}
    if not js_path.exists():
        return found
    try:
        text = js_path.read_text(encoding="utf-8", errors="ignore")
    except Exception as e:
        print(f"  [WARN] Impossible de lire {js_path.name}: {e}")
        return found

    yt_url_re = re.compile(r'https?://(?:www\.)?(?:youtube\.com/watch\?v=|youtu\.be/)([A-Za-z0-9_-]{11})(?:[?&][^"\'\s]*)?')
    yt_id_re = re.compile(r'(?:videoId|youtubeId|id)\s*:\s*["\']([A-Za-z0-9_-]{11})["\']')
    t_re = re.compile(r'(?:debut|start|temps|t)\s*:\s*(\d+)')
    titre_re = re.compile(r'(?:titre|title|label)\s*:\s*["\']([^"\']{4,140})["\']')

    count_links = 0
    all_urls = set()
    for m in yt_url_re.finditer(text):
        all_urls.add(m.group(0))
        count_links += 1

    entry_re = re.compile(r'"([A-Za-z][A-Za-z0-9 ,()\-\'/]{2,80})"\s*:\s*\{')
    starts = [(m.start(), m.group(1)) for m in entry_re.finditer(text)]
    for i, (pos, struct_name) in enumerate(starts):
        end = starts[i + 1][0] if i + 1 < len(starts) else min(len(text), pos + 8000)
        if end - pos > 12000:
            end = pos + 12000
        chunk = text[pos:end]
        if "youtube" not in chunk.lower() and "youtu.be" not in chunk.lower() and "video" not in chunk.lower() and "trost" not in chunk.lower():
            continue
        extraits = []
        seen_ids = set()
        for ym in yt_url_re.finditer(chunk):
            vid = ym.group(1)
            url = ym.group(0)
            if vid in seen_ids:
                continue
            seen_ids.add(vid)
            ctx = chunk[max(0, ym.start() - 160): min(len(chunk), ym.end() + 200)]
            tm = titre_re.search(ctx)
            sm = t_re.search(ctx)
            item = {"url": url, "videoId": vid}
            if tm:
                item["titre"] = tm.group(1).strip()
            if sm:
                item["start"] = int(sm.group(1))
            extraits.append(item)
        if not extraits:
            for im in yt_id_re.finditer(chunk):
                vid = im.group(1)
                if vid in seen_ids:
                    continue
                seen_ids.add(vid)
                ctx = chunk[max(0, im.start() - 160): min(len(chunk), im.end() + 200)]
                tm = titre_re.search(ctx)
                sm = t_re.search(ctx)
                item = {"url": f"https://www.youtube.com/watch?v={vid}", "videoId": vid}
                if tm:
                    item["titre"] = tm.group(1).strip()
                if sm:
                    item["start"] = int(sm.group(1))
                extraits.append(item)
        if extraits:
            nk = norm_key(struct_name)
            if nk:
                found.setdefault(nk, []).extend(extraits)

    print(f"  [JS] {js_path.name} : {count_links} URLs YouTube brutes ({len(all_urls)} uniques), {len(found)} structures reliées.")
    return found


def build_i18n_name_maps():
    en_path = SCRAPED_DATA / "i18n_en_noms.json"
    ar_path = SCRAPED_DATA / "i18n_ar_noms.json"
    la_path = SCRAPED_DATA / "i18n_la_noms.json"
    en_raw = load_json_safe(en_path) if en_path.exists() else {}
    ar_raw = load_json_safe(ar_path) if ar_path.exists() else {}
    la_raw = load_json_safe(la_path) if la_path.exists() else {}
    if not isinstance(en_raw, dict):
        en_raw = {}
    if not isinstance(ar_raw, dict):
        ar_raw = {}
    if not isinstance(la_raw, dict):
        la_raw = {}

    ar_by_en = {}
    la_by_en = {}
    for hid, en_val in en_raw.items():
        if not isinstance(en_val, str) or not en_val.strip():
            continue
        nk = norm_key(en_val)
        if not nk:
            continue
        ar_val = ar_raw.get(hid)
        if isinstance(ar_val, str) and ar_val.strip():
            ar_by_en[nk] = ar_val.strip()
        la_val = la_raw.get(hid)
        if isinstance(la_val, str) and la_val.strip():
            la_by_en[nk] = la_val.strip()
    print(f"Dictionnaires i18n reliés : {len(ar_by_en)} noms AR, {len(la_by_en)} noms LA.")
    return ar_by_en, la_by_en


def build_lang(lang: str, yt_merged: dict, ar_by_en: dict, la_by_en: dict, include_infos: bool = False):
    print(f"\n=== Construction de lessons_{lang}.json ===")
    fiches_merged = {}
    perles_count = 0
    fiches_files = sorted(glob.glob(str(SCRAPED_DATA / f"assets_atlas_fiches-*-{lang}-*.json")))
    perles_files = sorted(glob.glob(str(SCRAPED_DATA / f"assets_atlas_perles-*-{lang}-*.json")))

    print(f"Fiches {lang.upper()} trouvées : {len(fiches_files)}")
    for fp in fiches_files:
        data = load_json_safe(Path(fp))
        if not isinstance(data, dict):
            continue
        for key, val in data.items():
            if not isinstance(val, dict):
                continue
            nk = norm_key(key)
            if not nk:
                continue
            entry = fiches_merged.setdefault(nk, {})
            entry.setdefault("key", key)
            for k, v in val.items():
                if v is not None and v != "" and v != []:
                    entry[k] = v

    print(f"Perles cliniques {lang.upper()} trouvées : {len(perles_files)}")
    for pp in perles_files:
        data = load_json_safe(Path(pp))
        if not isinstance(data, dict):
            continue
        for key, val in data.items():
            if not isinstance(val, list) or not val:
                continue
            nk = norm_key(key)
            if not nk:
                continue
            entry = fiches_merged.setdefault(nk, {"key": PERLE_PREFIX_RE.sub("", key).strip()})
            existing = entry.setdefault("perles", [])
            for p in val:
                if isinstance(p, str) and p.strip() and p.strip() not in existing:
                    existing.append(p.strip())
                    perles_count += 1

    if include_infos and INFOS_PATH.exists():
        infos_count = 0
        infos_data = load_json_safe(INFOS_PATH)
        if isinstance(infos_data, dict):
            source_map = infos_data.get("infos") if isinstance(infos_data.get("infos"), dict) else infos_data
            if isinstance(source_map, dict):
                for key, val in source_map.items():
                    if not isinstance(val, dict):
                        continue
                    nk = norm_key(key)
                    if not nk:
                        continue
                    entry = fiches_merged.setdefault(nk, {"key": key})
                    for k, v in val.items():
                        if k not in entry and v not in (None, "", []):
                            entry[k] = v
                    infos_count += 1
        print(f"infos_scraped.json intégré : {infos_count} entrées parcourues.")

    # Inject scientific Arabic / Latin names when available
    if lang == "ar":
        for nk, ar_name in ar_by_en.items():
            if nk in fiches_merged:
                fiches_merged[nk].setdefault("nom_ar", ar_name)
    for nk, la_name in la_by_en.items():
        if nk in fiches_merged:
            fiches_merged[nk].setdefault("la", la_name)

    extraits_count = 0
    for nk, items in yt_merged.items():
        entry = fiches_merged.setdefault(nk, {"key": nk})
        existing = entry.setdefault("extraits", [])
        seen_u = {x.get("url") for x in existing if isinstance(x, dict)}
        for it in items:
            if it.get("url") not in seen_u:
                existing.append(it)
                seen_u.add(it.get("url"))
                extraits_count += 1

    out_path = CLASSIFIED_DIR / f"lessons_{lang}.json"
    out_obj = {
        "meta": {
            "lang": lang,
            "fiches_files": len(fiches_files),
            "perles_files": len(perles_files),
            "total_structures": len(fiches_merged),
            "total_perles": perles_count,
            "total_extraits": extraits_count,
        },
        "fiches": fiches_merged,
    }
    if lang == "ar":
        out_obj["noms"] = ar_by_en
    elif lang == "en":
        out_obj["noms"] = la_by_en

    CLASSIFIED_DIR.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(out_obj, f, ensure_ascii=False, separators=(",", ":"))

    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"Fichier généré : {out_path.name} ({size_mb:.2f} Mo, {len(fiches_merged)} structures, {perles_count} perles)")


def main():
    ar_by_en, la_by_en = build_i18n_name_maps()
    js_files = sorted(glob.glob(str(SCRAPED_JS / "assets_faits_structure-*.js")))
    yt_merged = {}
    for jf in js_files:
        yt_map = extract_youtube_from_js(Path(jf))
        for nk, items in yt_map.items():
            yt_merged.setdefault(nk, []).extend(items)

    build_lang("fr", yt_merged, ar_by_en, la_by_en, include_infos=True)
    build_lang("ar", yt_merged, ar_by_en, la_by_en, include_infos=False)
    build_lang("en", yt_merged, ar_by_en, la_by_en, include_infos=False)
    print("\n=== Toutes les bases multilingues (FR / AR / EN) sont prêtes ! ===")


if __name__ == "__main__":
    main()
