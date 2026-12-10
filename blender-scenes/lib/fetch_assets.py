"""Download and cache CC0 assets from Poly Haven (polyhaven.com, all CC0).

Run once (plain python3): python3 lib/fetch_assets.py
Files land in assets/polyhaven/<id>/ and are reused by every scene.
"""
import json, os, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "polyhaven")
API = "https://api.polyhaven.com/files/"

HDRIS = {"klippad_sunrise_2": "2k", "goegap_road": "2k"}
TEXTURES = {  # id: resolution
    "coast_sand_01": "2k", "rough_linen": "2k", "hessian_230": "2k",
    "brown_leather": "1k", "cliff_side": "2k", "aerial_rocks_02": "2k",
}
TEX_MAPS = {"Diffuse": "diff", "nor_gl": "nor", "Rough": "rough", "Displacement": "disp"}
MODELS = {"namaqualand_boulder_02": "1k", "namaqualand_boulder_05": "1k", "coast_rocks_01": "1k",
          "shrub_02": "1k", "dry_branches_medium_01": "1k"}

def get(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "blender-scenes-asset-cache"})
    with urllib.request.urlopen(req, timeout=300) as r, open(path + ".part", "wb") as f:
        f.write(r.read())
    os.replace(path + ".part", path)
    print("got", os.path.relpath(path, ROOT))

def files(aid):
    req = urllib.request.Request(API + aid, headers={"User-Agent": "blender-scenes-asset-cache"})
    return json.load(urllib.request.urlopen(req, timeout=60))

def main():
    for aid, res in HDRIS.items():
        f = files(aid)["hdri"][res]["hdr"]
        get(f["url"], os.path.join(OUT, aid, f"{aid}_{res}.hdr"))
    for aid, res in TEXTURES.items():
        f = files(aid)
        for k, short in TEX_MAPS.items():
            if k in f and res in f[k]:
                ext = "jpg" if "jpg" in f[k][res] else "png"
                get(f[k][res][ext]["url"], os.path.join(OUT, aid, f"{short}.{ext}"))
    for aid, res in MODELS.items():
        g = files(aid)["gltf"][res]["gltf"]
        d = os.path.join(OUT, aid)
        get(g["url"], os.path.join(d, os.path.basename(g["url"])))
        for rel, inc in g.get("include", {}).items():
            get(inc["url"], os.path.join(d, rel))

if __name__ == "__main__":
    main()
