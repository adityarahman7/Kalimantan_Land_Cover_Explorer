"""Export and verify standalone annual GeoTIFFs from the existing QGIS VRT maps."""
from datetime import date
import csv
import gzip
import hashlib
import json
from pathlib import Path

import numpy as np
from osgeo import gdal

ROOT = Path(__file__).resolve().parents[2]


def main():
    gdal.UseExceptions()
    # Keep masks and metadata inside each TIFF; no companion .msk/.aux.xml files.
    gdal.SetConfigOption('GDAL_TIFF_INTERNAL_MASK', 'YES')
    gdal.SetConfigOption('GDAL_PAM_ENABLED', 'NO')
    manifest = json.loads((ROOT / 'web/public/data/r2/manifest.json').read_text(encoding='utf-8'))
    folder = ROOT / 'data/tutupan_lahan/peta_per_tahun_300m'
    warnings = []

    def handle_error(severity, code, message):
        if severity == gdal.CE_Warning and 'Sum of Photometric type-related color channels' in message:
            warnings.append(message)
        else:
            gdal.CPLDefaultErrorHandler(severity, code, message)

    records = []
    gdal.PushErrorHandler(handle_error)
    try:
        for year in manifest['years']:
            source = gdal.Open(str(folder / f'tutupan_lahan_{year}_300m.vrt'))
            target = folder / f'tutupan_lahan_{year}_300m.tif'
            temporary = target.with_suffix('.part.tif')
            values = source.ReadAsArray()
            reference = np.frombuffer(gzip.decompress((ROOT / 'web/public/data/r2' /
                manifest['raster']['year_paths'][str(year)]).read_bytes()), dtype=np.uint8).reshape(values.shape)
            if not np.array_equal(values, reference):
                raise ValueError(f'VRT {year} differs from the web raster.')
            valid_mask = np.where((values != 0) & (values != 255), 255, 0).astype(np.uint8)
            output = gdal.Translate(str(temporary), source, format='GTiff',
                creationOptions=['COMPRESS=DEFLATE', 'PREDICTOR=2', 'TILED=YES', 'BIGTIFF=IF_SAFER'])
            output.SetMetadataItem('YEAR', str(year))
            output.SetMetadataItem('SOURCE', 'MapBiomas Indonesia; local display grid about 300 m')
            output.SetMetadataItem('LAND_COVER_CLASSES', json.dumps(manifest['classes'], ensure_ascii=False))
            output.SetMetadataItem('INVALID_VALUE', '0')
            band = output.GetRasterBand(1)
            band.CreateMaskBand(gdal.GMF_PER_DATASET)
            band.GetMaskBand().WriteArray(valid_mask)
            band = None
            output = None
            check = gdal.Open(str(temporary))
            if (check.RasterCount != 1 or check.GetGeoTransform() != source.GetGeoTransform()
                    or check.GetProjection() != source.GetProjection()
                    or check.GetRasterBand(1).GetNoDataValue() != 255
                    or not np.array_equal(check.ReadAsArray(), reference)
                    or not np.array_equal(check.GetRasterBand(1).GetMaskBand().ReadAsArray(), valid_mask)):
                raise ValueError(f'GeoTIFF verification failed: {year}')
            for item in manifest['classes']:
                color = item['color'].lstrip('#')
                rgb = tuple(int(color[i:i+2], 16) for i in (0, 2, 4))
                if check.GetRasterBand(1).GetColorTable().GetColorEntry(item['code'])[:3] != rgb:
                    raise ValueError(f'Class color differs: {year}, {item["code"]}')
            if len(check.GetFileList()) != 1:
                raise ValueError(f'TIFF requires companion files: {year}')
            check = source = None
            temporary.replace(target)
            records.append({'year': year, 'path': target.relative_to(ROOT).as_posix(),
                'bytes': target.stat().st_size, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest()})
            print(f'Siap: {target.name}', flush=True)
    finally:
        gdal.PopErrorHandler()

    report_path = ROOT / 'outputs/qa/reports/validasi_geotiff_per_tahun.json'
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report = {'checked_on': date.today().isoformat(), 'status': 'passed', 'years': len(records),
        'pixel_mismatch_vs_vrt_and_web': 0, 'grid_crs_colors_and_internal_masks': 'passed',
        'standalone_files': True, 'total_bytes': sum(r['bytes'] for r in records), 'files': records,
        'inherited_source_tiff_photometric_warnings': len(warnings)}
    report_path.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')

    catalogue = ROOT / 'data/daftar_data.csv'
    with catalogue.open(encoding='utf-8-sig', newline='') as stream:
        reader = csv.DictReader(stream)
        fields, rows = reader.fieldnames, list(reader)
    additions = [{'nama_berkas': Path(r['path']).name, 'lokasi_dari_akar_proyek': r['path'],
        'keterangan': f'GeoTIFF mandiri tutupan lahan {r["year"]}, seluruh wilayah, sekitar 300 m'} for r in records]
    additions.append({'nama_berkas': report_path.name, 'lokasi_dari_akar_proyek': report_path.relative_to(ROOT).as_posix(),
        'keterangan': 'Validasi piksel, grid, CRS, warna kelas, dan mask internal 15 GeoTIFF tahunan'})
    updated_paths = {row['lokasi_dari_akar_proyek'] for row in additions}
    rows = [row for row in rows if row['lokasi_dari_akar_proyek'] not in updated_paths] + additions
    with catalogue.open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        writer.writerows(sorted(rows, key=lambda row: row['lokasi_dari_akar_proyek']))
    print(json.dumps({'years': len(records), 'total_bytes': report['total_bytes'], 'validation': 'passed'}))


if __name__ == '__main__':
    main()
