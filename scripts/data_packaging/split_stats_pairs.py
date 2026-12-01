"""Split each R2 region statistics file into an annual part and a year-pair part.

The browser needs only the annual part for the default view. The 105 transition
matrices per region are loaded when the user opens the change view. Values are
copied, never recomputed: the script checks that annual + pairs equals the
original file exactly before it updates the manifest.

Usage (from the project root):
    python scripts/data_packaging/split_stats_pairs.py [web/public/data/r2]

Writes <build>/stats_annual/<id>.json and <build>/pairs/<id>.json next to the
existing stats/ folder (which is left untouched), backs up manifest.json to
manifest.before_split.json, then points each region_index entry at the new
files ("stats" and "pairs"). Restore the backup to undo.
"""
import json
import shutil
import sys
from pathlib import Path

# Regression values from the published dashboard (km², Kalimantan Indonesia).
REFERENCE = {("35", "2010"): 33066.68, ("35", "2024"): 66027.08, ("3", "2024"): 273924.07}


def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main(root):
    manifest_path = root / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    if manifest.get("release") != "R2":
        raise SystemExit("Manifest is not R2.")
    if any("pairs" in region for region in manifest["region_index"]):
        raise SystemExit("Manifest already points to split files; restore manifest.before_split.json first.")
    total_before = total_annual = 0
    for region in manifest["region_index"]:
        source = root / region["stats"]
        original = json.loads(source.read_text(encoding="utf-8"))
        pairs = original.pop("pairs")
        annual = original
        folder = Path(region["stats"]).parent.parent
        annual_rel = (folder / "stats_annual" / f"{region['region_id']}.json").as_posix()
        pairs_rel = (folder / "pairs" / f"{region['region_id']}.json").as_posix()
        dump(root / annual_rel, annual)
        dump(root / pairs_rel, {"region_id": region["region_id"], "pairs": pairs})
        # Verify the split files reproduce the original exactly.
        check = json.loads((root / annual_rel).read_text(encoding="utf-8"))
        check["pairs"] = json.loads((root / pairs_rel).read_text(encoding="utf-8"))["pairs"]
        if check != json.loads(source.read_text(encoding="utf-8")):
            raise SystemExit(f"Split mismatch for {region['region_id']}")
        total_before += source.stat().st_size
        total_annual += (root / annual_rel).stat().st_size
        region["stats"], region["pairs"] = annual_rel, pairs_rel
        if region["region_id"] == manifest["default_region_id"]:
            order = [str(code) for code in manifest["class_order"]]
            for (code, year), expected in REFERENCE.items():
                value = round(annual["annual_area_ha"][year][order.index(code)] / 100, 2)
                if value != expected:
                    raise SystemExit(f"Regression check failed: class {code} {year} = {value}, expected {expected}")
    backup = root / "manifest.before_split.json"
    if not backup.exists():
        shutil.copy2(manifest_path, backup)
    dump(manifest_path, manifest)
    print(json.dumps({"regions": len(manifest["region_index"]), "stats_bytes_before": total_before,
                      "annual_bytes_after": total_annual, "regression_check": "passed"}))


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else "web/public/data/r2"))
