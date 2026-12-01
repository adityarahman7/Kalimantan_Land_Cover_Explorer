"""Round coordinates of the browser's display GeoJSON files to reduce download size.

Only display geometry is touched: area statistics are precomputed on the ~30 m
source grid and stored separately, so they do not change. Four decimal places
of a degree is about 11 m at the equator, far finer than the ~300 m display
raster. Each original file is kept as <name>.before_quantize.geojson.

Usage (from the project root):
    python scripts/data_packaging/quantize_display_geojson.py [--decimals 4]
"""
import argparse
import json
import shutil
from pathlib import Path

ROOT = Path("web/public")


def targets():
    manifest = json.loads((ROOT / "data/r2/manifest.json").read_text(encoding="utf-8"))
    paths = [ROOT / "data/r2" / item["path"] for item in manifest["boundaries"].values()]
    return paths + [ROOT / "context/regional-land.geojson"]


def rounded(coordinates, decimals):
    if isinstance(coordinates[0], (int, float)):
        return [round(value, decimals) for value in coordinates]
    return [rounded(part, decimals) for part in coordinates]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--decimals", type=int, default=4)
    args = parser.parse_args()
    report = []
    for path in targets():
        backup = path.with_name(path.stem + ".before_quantize.geojson")
        if not backup.exists():
            shutil.copy2(path, backup)
        source = json.loads(backup.read_text(encoding="utf-8"))
        for feature in source["features"]:
            geometry = feature["geometry"]
            geometry["coordinates"] = rounded(geometry["coordinates"], args.decimals)
        if "xy_coordinate_resolution" in source:
            source["xy_coordinate_resolution"] = 10 ** -args.decimals
        path.write_text(json.dumps(source, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
        report.append({"file": path.as_posix(), "bytes_before": backup.stat().st_size, "bytes_after": path.stat().st_size,
                       "features": len(source["features"])})
    print(json.dumps(report, indent=1))


if __name__ == "__main__":
    main()
