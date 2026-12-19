#!/usr/bin/env python3
"""
Easy Anat Classified 3D Component Downloader & Zipper
-----------------------------------------------------
Fixes the /assets/assets/ and /assets/data/ path bug from the first run,
downloads EVERY real 3D model (.glb, .bin, .json) discovered in
easyanat_models/inventory.json (reusing the 13 files already downloaded),
organizes them into classified anatomical folders with real metadata
(info.json per folder + CATALOG.md), and zips everything into:
    easyanat_3d_models_classified.zip

Uses only the Python 3 standard library.
"""

from __future__ import annotations

import json
import re
import shutil
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

BASE_URL = "https://easyanat.com"
SCRIPT_DIR = Path(__file__).resolve().parent
PREV_DIR = SCRIPT_DIR / "easyanat_models"
PREV_INVENTORY = PREV_DIR / "inventory.json"
OUT_DIR = SCRIPT_DIR / "easyanat_classified"
ZIP_PATH = SCRIPT_DIR / "easyanat_3d_models_classified.zip"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept": "*/*",
}

# Exact human-readable metadata for known Easy Anat 3D files
MODEL_META: dict[str, tuple[str, str, str]] = {
    # Skeleton
    "assets/squelette.glb": ("01_Skeleton_and_Bones", "Full Skeleton", "Complete adult human skeleton mesh (Z-Anatomy / Easy Anat)."),
    "assets/squelette_apercu.glb": ("01_Skeleton_and_Bones", "Skeleton Preview", "Fast-loading preview skeleton used on homepage initial load."),
    "assets/squelette_mobile.glb": ("01_Skeleton_and_Bones", "Skeleton Mobile", "Lightweight skeleton mesh optimized for mobile devices."),
    "assets/os_supplementaires.glb": ("01_Skeleton_and_Bones", "Additional Bones", "Supplemental bone meshes not in the base skeleton file."),
    "assets/complements_bassett.glb": ("01_Skeleton_and_Bones", "Bassett Bone Complements", "Additional skeletal detail aligned with David Bassett stereoscopic plates."),
    # Muscles & Attachments
    "assets/muscles_corps.glb": ("02_Muscles_and_Attachments", "Body Muscles", "Full-body skeletal musculature mesh."),
    "assets/muscles_mi.glb": ("02_Muscles_and_Attachments", "Lower Limb Muscles", "Detailed lower limb muscle group mesh."),
    "assets/insertions_corps.glb": ("02_Muscles_and_Attachments", "Muscle Attachments (Body)", "Origin and insertion attachment surfaces mapped across the skeleton."),
    "assets/insertions_mi.glb": ("02_Muscles_and_Attachments", "Muscle Attachments (Lower Limb)", "Origin and insertion areas for lower limb muscles."),
    "assets/complements_mous_bassett.glb": ("02_Muscles_and_Attachments", "Bassett Soft Tissue Complements", "Supplemental soft tissues aligned with Bassett plates."),
    "assets/vhf_membre_inf.glb": ("02_Muscles_and_Attachments", "Visible Human Female Lower Limb", "Real segmented lower limb muscles from the Visible Human Female dataset (Univ. of Denver CC BY 4.0)."),
    # Cardiovascular & Lymphatic
    "assets/systemes/sys_coeur.glb": ("03_Cardiovascular_and_Lymphatic", "Heart", "Cardiac chambers, valves, and great vessel roots."),
    "assets/systemes/sys_arteres.glb": ("03_Cardiovascular_and_Lymphatic", "Arteries", "Systemic and pulmonary arterial tree."),
    "assets/systemes/sys_veines.glb": ("03_Cardiovascular_and_Lymphatic", "Veins", "Systemic and pulmonary venous tree."),
    "assets/systemes/sys_lymphatique.glb": ("03_Cardiovascular_and_Lymphatic", "Lymphatic System", "Lymph nodes, ducts, and vessels."),
    "assets/systemes/sys_caverneux.glb": ("03_Cardiovascular_and_Lymphatic", "Cavernous Sinus", "Detailed anatomical model of the cavernous sinus."),
    # Nervous System & Senses
    "assets/systemes/sys_encephale.glb": ("04_Nervous_System_and_Senses", "Brain & Spinal Cord", "Central nervous system (encephalon, brainstem, cerebellum, spinal cord)."),
    "assets/systemes/sys_nerfs.glb": ("04_Nervous_System_and_Senses", "Peripheral Nerves", "Cranial and spinal peripheral nerve network."),
    "assets/systemes/sys_dermatomes.glb": ("04_Nervous_System_and_Senses", "Dermatomes", "Cutaneous sensory nerve root territories mapped to body surface."),
    "assets/systemes/sys_sens.glb": ("04_Nervous_System_and_Senses", "Sensory Territories", "Peripheral sensory distribution zones."),
    "assets/systemes/sys_territoires.glb": ("04_Nervous_System_and_Senses", "Anatomical Territories", "Mapped anatomical/vascular territories."),
    "assets/systemes/sys_audition.glb": ("04_Nervous_System_and_Senses", "Ear & Hearing", "Middle and inner ear model (adapted from OpenEar ZETA CC BY 4.0)."),
    # Internal Organs & Systems
    "assets/systemes/sys_respiratoire.glb": ("05_Internal_Organs_and_Systems", "Respiratory System", "Trachea, bronchi, lungs, and pleural structures."),
    "assets/systemes/sys_lobule_pulm.glb": ("05_Internal_Organs_and_Systems", "Pulmonary Lobule", "Micro-anatomical pulmonary lobule diagram in 3D."),
    "assets/systemes/sys_digestif.glb": ("05_Internal_Organs_and_Systems", "Digestive System", "GI tract, liver, pancreas, gallbladder, and spleen."),
    "assets/systemes/sys_lobule.glb": ("05_Internal_Organs_and_Systems", "Hepatic Lobule", "Micro-anatomical hepatic lobule model."),
    "assets/systemes/sys_tuniques.glb": ("05_Internal_Organs_and_Systems", "Intestinal Wall", "Layered histology model of the intestinal wall."),
    "assets/systemes/sys_urinaire.glb": ("05_Internal_Organs_and_Systems", "Urinary System", "Kidneys, ureters, bladder, and urethra."),
    "assets/systemes/sys_rein.glb": ("05_Internal_Organs_and_Systems", "Kidney (Detail)", "Detailed kidney internal anatomy."),
    "assets/systemes/sys_genital.glb": ("05_Internal_Organs_and_Systems", "Male Genital System", "Male reproductive anatomy."),
    "assets/systemes/sys_genital_f.glb": ("05_Internal_Organs_and_Systems", "Female Genital System", "Female reproductive anatomy."),
    "assets/systemes/sys_endocrine.glb": ("05_Internal_Organs_and_Systems", "Endocrine System", "Thyroid, parathyroid, adrenal, pituitary, and related glands."),
    "assets/systemes/sys_dent.glb": ("05_Internal_Organs_and_Systems", "Tooth Structure", "Detailed tooth anatomy (enamel, dentin, pulp, periodontium)."),
    # Joints & Workshops
    "assets/systemes/sys_articulations.glb": ("06_Joints_and_Workshops", "Joints & Ligaments", "Articular cartilages, capsules, and ligaments."),
    "assets/genou407_irm3d.glb": ("06_Joints_and_Workshops", "Knee 3D Segmented MRI", "OAIZIB training case 407 right knee 3D segmented MRI mesh."),
    "assets/ateliers/base.glb": ("06_Joints_and_Workshops", "Workshop Base", "Base 3D mesh for interactive anatomy workshop views."),
    "assets/ateliers/orbite.glb": ("06_Joints_and_Workshops", "Orbit Workshop", "Detailed orbital cavity anatomy workshop."),
    "assets/ateliers/plexus.glb": ("06_Joints_and_Workshops", "Plexus Workshop", "Detailed nerve plexus anatomy workshop."),
}

KNOWN_FIXED_PATHS: list[str] = list(MODEL_META.keys())


def fix_bad_url(url: str) -> str:
    """Fix /assets/assets/ -> /assets/ and /assets/data/ -> /data/."""
    parsed = urllib.parse.urlparse(url)
    path = parsed.path
    while path.startswith("/assets/assets/"):
        path = "/assets/" + path[len("/assets/assets/"):]
    if path.startswith("/assets/data/"):
        path = "/data/" + path[len("/assets/data/"):]
    return urllib.parse.urlunparse((parsed.scheme, parsed.netloc, path, "", parsed.query, ""))


def classify_path(rel_path: str) -> tuple[str, str, str]:
    """Return (folder, title, description) for a normalized relative path."""
    rel = rel_path.lstrip("/")
    if rel in MODEL_META:
        return MODEL_META[rel]

    name = Path(rel).stem
    if rel.startswith("assets/lod/"):
        sub = "09_LOD_Low_Detail_Models/systemes" if "/systemes/" in rel else "09_LOD_Low_Detail_Models"
        return (sub, f"LOD: {name}", f"Low-detail Level-of-Detail mesh corresponding to {rel.replace('assets/lod/', 'assets/')}.")

    if rel.startswith("assets/mouvements/"):
        pretty = name.replace("_", " ").title()
        return ("07_Biomechanics_Movements_BIN", f"Movement: {pretty}", f"3D biomechanics / joint movement binary dataset ({name}).")

    if rel.startswith("data/cubes/"):
        if name.startswith("squelette-hd-"):
            region = name.replace("squelette-hd-", "").replace("-", " ").title()
            return ("08_Voxel_Models_Vue_Pixel/skeleton_hd_regions", f"Vue Pixel HD Skeleton: {region}", f"High-resolution voxel/cube region for {region}.")
        if name.startswith("abdomen"):
            return ("08_Voxel_Models_Vue_Pixel/abdomen", "Vue Pixel: Abdomen", "Interactive voxel/cube abdomen model and metadata.")
        if name.startswith("cerveau"):
            return ("08_Voxel_Models_Vue_Pixel/brain", "Vue Pixel: Brain", "Interactive voxel/cube brain model and metadata.")
        if name.startswith("genou"):
            return ("08_Voxel_Models_Vue_Pixel/knee", "Vue Pixel: Knee", "Interactive voxel/cube knee model and metadata.")
        if name.startswith("thorax-mediastin"):
            return ("08_Voxel_Models_Vue_Pixel/thorax_mediastinum", "Vue Pixel: Thorax (Mediastinum)", "Interactive voxel/cube thorax mediastinum model and metadata.")
        if name.startswith("thorax-parenchyme"):
            return ("08_Voxel_Models_Vue_Pixel/thorax_lungs", "Vue Pixel: Thorax (Lungs)", "Interactive voxel/cube lung parenchyma model and metadata.")
        if name.startswith("squelette") or name.startswith("fractures"):
            return ("08_Voxel_Models_Vue_Pixel/skeleton", f"Vue Pixel: {name}", "Skeleton voxel/cube model, zones, or fractures metadata.")
        return ("08_Voxel_Models_Vue_Pixel/other", name, "Voxel/cube dataset.")

    return ("10_Other_Assets", name, f"Additional 3D asset from {rel}.")


def fetch_bytes(url: str, timeout: int = 90) -> tuple[bytes, str] | None:
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read(), resp.headers.get("Content-Type", "")
    except urllib.error.HTTPError as e:
        print(f"  [HTTP {e.code}] {url}")
        return None
    except Exception as e:
        print(f"  [ERR] {url} -> {e}")
        return None


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    url_map: dict[str, str] = {}

    # Seed from known fixed metadata paths
    for rel in KNOWN_FIXED_PATHS:
        url_map[rel] = f"{BASE_URL}/{rel}"

    # Read previous inventory.json if present (captures all 128 + 13 discovered URLs!)
    if PREV_INVENTORY.exists():
        inv = json.loads(PREV_INVENTORY.read_text(encoding="utf-8"))
        for item in inv.get("downloaded", []):
            fixed = fix_bad_url(item["url"])
            rel = urllib.parse.urlparse(fixed).path.lstrip("/")
            url_map[rel] = fixed
        for bad_url in inv.get("failed_or_not_found", []):
            fixed = fix_bad_url(bad_url)
            rel = urllib.parse.urlparse(fixed).path.lstrip("/")
            # Keep versioned URL if we already have one
            if rel not in url_map or ("?v=" in fixed and "?v=" not in url_map[rel]):
                url_map[rel] = fixed
        print(f"Loaded {len(url_map)} unique corrected asset URLs from {PREV_INVENTORY}")
    else:
        print(f"No previous inventory found at {PREV_INVENTORY}; using {len(url_map)} seeded paths.")

    all_paths = sorted(url_map.keys())
    print(f"\nDownloading & classifying {len(all_paths)} files into:\n  {OUT_DIR}\n")

    folder_records: dict[str, list[dict[str, object]]] = {}
    downloaded_all: list[dict[str, object]] = []
    failed_all: list[str] = []

    for i, rel in enumerate(all_paths, 1):
        url = url_map[rel]
        folder_rel, title, desc = classify_path(rel)
        dest_dir = OUT_DIR / folder_rel
        dest_dir.mkdir(parents=True, exist_ok=True)
        dest_file = dest_dir / Path(rel).name

        # Reuse file if already downloaded in previous easyanat_models/
        prev_file = PREV_DIR / rel
        if dest_file.exists() and dest_file.stat().st_size > 0:
            size = dest_file.stat().st_size
            status = "cached"
            ctype = "local"
        elif prev_file.exists() and prev_file.stat().st_size > 0:
            shutil.copy2(prev_file, dest_file)
            size = dest_file.stat().st_size
            status = "copied_from_previous_run"
            ctype = "local"
        else:
            print(f"  [{i}/{len(all_paths)}] GET {url}")
            res = fetch_bytes(url)
            if not res:
                failed_all.append(url)
                continue
            data, ctype = res
            dest_file.write_bytes(data)
            size = len(data)
            status = "downloaded"
            time.sleep(0.08)

        print(f"  [{i}/{len(all_paths)}] OK ({status}, {size/1024:.1f} KB) -> {folder_rel}/{dest_file.name}")
        rec = {
            "title": title,
            "description": desc,
            "filename": dest_file.name,
            "folder": folder_rel,
            "source_url": url,
            "bytes": size,
            "mb": round(size / (1024 * 1024), 3),
            "content_type": ctype,
            "status": status,
        }
        downloaded_all.append(rec)
        folder_records.setdefault(folder_rel, []).append(rec)

    # Write info.json in each category folder
    for folder_rel, items in sorted(folder_records.items()):
        info_path = OUT_DIR / folder_rel / "info.json"
        info_data = {
            "folder": folder_rel,
            "file_count": len(items),
            "total_mb": round(sum(float(x["mb"]) for x in items), 3),
            "items": items,
        }
        info_path.write_text(json.dumps(info_data, indent=2, ensure_ascii=False), encoding="utf-8")

    # Write top-level inventory_classified.json
    inv_out = {
        "source": BASE_URL,
        "total_discovered": len(all_paths),
        "downloaded_count": len(downloaded_all),
        "failed_count": len(failed_all),
        "total_mb": round(sum(float(x["mb"]) for x in downloaded_all), 2),
        "folders": {k: len(v) for k, v in sorted(folder_records.items())},
        "failed_urls": failed_all,
    }
    (OUT_DIR / "inventory_classified.json").write_text(
        json.dumps(inv_out, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    # Write CATALOG.md
    lines = [
        "# Easy Anat 3D Component Catalog",
        "",
        f"- **Source:** {BASE_URL}",
        f"- **Files downloaded:** {len(downloaded_all)} / {len(all_paths)}",
        f"- **Total size (uncompressed):** {inv_out['total_mb']} MB",
        f"- **Failed / unavailable:** {len(failed_all)}",
        "",
        "## Folders",
        "",
        "| Folder | Files | Size (MB) |",
        "|---|---|---|",
    ]
    for folder_rel, items in sorted(folder_records.items()):
        tot = sum(float(x["mb"]) for x in items)
        lines.append(f"| `{folder_rel}` | {len(items)} | {tot:.2f} |")
    lines.append("")
    for folder_rel, items in sorted(folder_records.items()):
        lines.append(f"## {folder_rel}")
        lines.append("")
        lines.append("| File | Title | Size (KB) | Description |")
        lines.append("|---|---|---|---|")
        for it in items:
            kb = int(it["bytes"]) / 1024
            lines.append(f"| `{it['filename']}` | {it['title']} | {kb:.1f} | {it['description']} |")
        lines.append("")
    (OUT_DIR / "CATALOG.md").write_text("\n".join(lines), encoding="utf-8")

    # Write README_licences.txt
    readme = """Easy Anat 3D Component Archive (Classified)
===========================================
Downloaded from: https://easyanat.com/
Full credits & per-dataset licences: https://easyanat.com/credits

Key upstream open-source 3D sources cited by Easy Anat:
- Z-Anatomy (CC BY-SA 4.0): https://github.com/Z-Anatomy/Models-of-human-anatomy
- BodyParts3D (CC BY 4.0): https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- OpenEar ZETA temporal bone (CC BY 4.0)
- BoneHub Visible Human Full-Skeleton 3D Bone Models (CC BY 4.0)
- University of Denver Visible Human Female lower limb (CC BY 4.0)
- Note: Some individual assets/datasets on Easy Anat carry non-commercial (NC) licences.
"""
    (OUT_DIR / "README_licences.txt").write_text(readme, encoding="utf-8")

    print(f"\nCreating ZIP archive: {ZIP_PATH}")
    with zipfile.ZipFile(ZIP_PATH, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zf:
        for file_path in sorted(OUT_DIR.rglob("*")):
            if file_path.is_file():
                zf.write(file_path, arcname=file_path.relative_to(OUT_DIR))

    zip_mb = ZIP_PATH.stat().st_size / (1024 * 1024)
    print(f"\nDONE! {len(downloaded_all)} / {len(all_paths)} files classified & zipped:")
    print(f"  Folder: {OUT_DIR}")
    print(f"  ZIP:    {ZIP_PATH} ({zip_mb:.2f} MB)")
    if failed_all:
        print(f"  Failed ({len(failed_all)}): listed in {OUT_DIR / 'inventory_classified.json'}")


if __name__ == "__main__":
    main()
