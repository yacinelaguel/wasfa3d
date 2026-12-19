#!/usr/bin/env python3
"""
Downloads Three.js + Draco decoder locally into ./lib/ so that
view_models_local.html runs 100% offline without any internet connection.
"""
from __future__ import annotations

import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LIB = ROOT / "lib"
CDN = "https://cdn.jsdelivr.net/npm/three@0.169.0"

FILES = {
    "three.module.js": f"{CDN}/build/three.module.js",
    "OrbitControls.js": f"{CDN}/examples/jsm/controls/OrbitControls.js",
    "GLTFLoader.js": f"{CDN}/examples/jsm/loaders/GLTFLoader.js",
    "DRACOLoader.js": f"{CDN}/examples/jsm/loaders/DRACOLoader.js",
    "BufferGeometryUtils.js": f"{CDN}/examples/jsm/utils/BufferGeometryUtils.js",
    "draco/draco_decoder.js": f"{CDN}/examples/jsm/libs/draco/gltf/draco_decoder.js",
    "draco/draco_decoder.wasm": f"{CDN}/examples/jsm/libs/draco/gltf/draco_decoder.wasm",
    "draco/draco_wasm_wrapper.js": f"{CDN}/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js",
}

def main() -> None:
    LIB.mkdir(parents=True, exist_ok=True)
    for rel, url in FILES.items():
        dest = LIB / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        print(f"Downloading {rel}...")
        urllib.request.urlretrieve(url, dest)

    # Fix relative imports inside local OrbitControls/GLTFLoader/DRACOLoader
    oc = (LIB / "OrbitControls.js").read_text(encoding="utf-8")
    oc = oc.replace("'three'", "'./three.module.js'").replace('"three"', '"./three.module.js"')
    (LIB / "OrbitControls.js").write_text(oc, encoding="utf-8")

    dr = (LIB / "DRACOLoader.js").read_text(encoding="utf-8")
    dr = dr.replace("'three'", "'./three.module.js'").replace('"three"', '"./three.module.js"')
    (LIB / "DRACOLoader.js").write_text(dr, encoding="utf-8")

    gl = (LIB / "GLTFLoader.js").read_text(encoding="utf-8")
    gl = (
        gl.replace("'three'", "'./three.module.js'")
        .replace('"three"', '"./three.module.js"')
        .replace("'../utils/BufferGeometryUtils.js'", "'./BufferGeometryUtils.js'")
        .replace('"../utils/BufferGeometryUtils.js"', '"./BufferGeometryUtils.js"')
    )
    (LIB / "GLTFLoader.js").write_text(gl, encoding="utf-8")

    bu = (LIB / "BufferGeometryUtils.js").read_text(encoding="utf-8")
    bu = bu.replace("'three'", "'./three.module.js'").replace('"three"', '"./three.module.js"')
    (LIB / "BufferGeometryUtils.js").write_text(bu, encoding="utf-8")

    # Patch view_models_local.html to use ./lib/
    html_path = ROOT / "view_models_local.html"
    if html_path.exists():
        html = html_path.read_text(encoding="utf-8")
        html = html.replace(
            '"three": "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js",',
            '"three": "./lib/three.module.js",',
        )
        html = html.replace(
            '"three/addons/": "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"',
            '"three/addons/controls/": "./lib/",\n        "three/addons/loaders/": "./lib/"',
        )
        html = html.replace(
            "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/libs/draco/gltf/",
            "./lib/draco/",
        )
        html_path.write_text(html, encoding="utf-8")
        print("Patched view_models_local.html for 100% offline use.")

    print("\nDONE! You can now run start_viewer.bat completely offline.")

if __name__ == "__main__":
    main()
