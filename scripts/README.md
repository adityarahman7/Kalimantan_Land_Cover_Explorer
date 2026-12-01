# Skrip proyek

Jalankan perintah dari akar proyek. Nama berkas menggambarkan tugas; subfolder menggambarkan fungsi.

| Lokasi | Kegunaan |
| --- | --- |
| `preparation/prepare_boundaries.py` | Membentuk paket batas administrasi menggunakan PyQGIS |
| `preparation/prepare_rasters.py` | Menyiapkan grid dan memeriksa cuplikan raster |
| `preparation/download_annual_rasters.py` | Mengunduh raster tampilan tahunan |
| `analysis/analyze_change.py` | Menghitung luas dan transisi 2010–2024 |
| `analysis/analyze_annual_change.py` | Menghitung statistik tahunan dan seluruh pasangan tahun |
| `earth_engine/audit_data.js` | Audit sumber dalam Earth Engine Code Editor |
| `earth_engine/map_land_cover_change.js` | Pemetaan perubahan dalam Earth Engine Code Editor |
| `qgis/assemble_change_project.py` | Menyusun hasil analisis dalam proyek QGIS utama |
| `data_packaging/package_basemap.py` | Menyiapkan basemap konteks |
| `data_packaging/package_change_data.py` | Mengemas paket awal–akhir R1 |
| `data_packaging/package_browser_raster.py` | Mengemas raster pasangan untuk browser |
| `data_packaging/package_annual_data.py` | Mengemas data tahunan R2 |
| `validation/validate_annual_data.py` | Memvalidasi statistik, raster, dan regresi terhadap R1 |
| `publication/build_github_pages.mjs` | Memeriksa dan membentuk build lokal publikasi |

Contoh:

```powershell
python scripts/validation/validate_annual_data.py
node scripts/publication/build_github_pages.mjs
```

Dependensi Earth Engine, GDAL, NumPy, serta cara menjalankan pipeline tersedia pada [panduan aplikasi](../web/README.md). Skrip QGIS memerlukan lingkungan PyQGIS. Audit JavaScript dijalankan dalam Earth Engine Code Editor dengan akses aset yang tercatat pada konfigurasi; ekspor memerlukan eksekusi tugas di sana.

Input, sumber, parameter, dan keterbatasan tersedia pada [inventaris](../docs/data/data_inventory.md) dan [catatan pengolahan](../docs/analysis/processing_log.md). Kredensial tidak disimpan dalam skrip.

Preview lokal: `node scripts/preview.mjs` (port lain: `node scripts/preview.mjs 8768`). Laporan QA ditulis ke `outputs/qa/reports/`, cache ke `.cache/analysis/`, dan build ke `dist/pages/`.

`qgis/prepare_annual_maps.py` membuat 15 peta VRT per tahun di `data/tutupan_lahan/peta_per_tahun_300m/`, menggunakan Python GDAL/QGIS.

`qgis/export_annual_geotiffs.py` mengekspor 15 GeoTIFF tahunan mandiri dari VRT, memeriksa piksel/grid/warna/mask, dan memperbarui daftar data. Output berada di folder peta per tahun yang sama.
