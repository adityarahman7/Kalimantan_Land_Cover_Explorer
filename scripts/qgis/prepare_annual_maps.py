"""Create named, single-year VRT maps for QGIS without copying raster pixels."""
import json
from pathlib import Path

from osgeo import gdal

ROOT = Path(__file__).resolve().parents[2]


def main():
    gdal.UseExceptions()
    audit = json.loads((ROOT / 'data/metadata/audit_sumber_dan_grid_2010_2024.json').read_text(encoding='utf-8'))
    folder = ROOT / 'data/tutupan_lahan/tahunan_2010_2024_300m' / f"versi_{audit['cache_key']}"
    tiles = sorted(folder.glob('tutupan_lahan_2010_2024_300m_baris_*.tif'))
    if len(tiles) != 30:
        raise ValueError(f'Expected 30 raster tiles, found {len(tiles)}')
    manifest = json.loads((ROOT / 'web/public/data/r2/manifest.json').read_text(encoding='utf-8'))
    output = ROOT / 'data/tutupan_lahan/peta_per_tahun_300m'
    output.mkdir(parents=True, exist_ok=True)
    for band_number, year in enumerate(range(2010, 2025), 1):
        target = output / f'tutupan_lahan_{year}_300m.vrt'
        dataset = gdal.BuildVRT(str(target), [str(p) for p in tiles],
                                bandList=[band_number], srcNodata=255, VRTNodata=255)
        if dataset is None:
            raise RuntimeError(f'Failed to build map for {year}')
        band = dataset.GetRasterBand(1)
        band.SetDescription(f'Tutupan lahan {year} | MapBiomas | 300 m')
        palette = gdal.ColorTable()
        for code in range(256):
            palette.SetColorEntry(code, (0, 0, 0, 0))
        labels = [''] * 256
        labels[0], labels[255] = 'Data tidak valid', 'Di luar wilayah'
        for item in manifest['classes']:
            color = item['color'].lstrip('#')
            palette.SetColorEntry(item['code'], tuple(int(color[i:i+2], 16) for i in (0, 2, 4)) + (255,))
            labels[item['code']] = item['label']
        band.SetColorTable(palette)
        band.SetRasterColorInterpretation(gdal.GCI_PaletteIndex)
        band.SetCategoryNames(labels)
        dataset.FlushCache()
        dataset = None
    print(json.dumps({'annual_qgis_maps': 15, 'folder': output.relative_to(ROOT).as_posix()}))


if __name__ == '__main__':
    main()
