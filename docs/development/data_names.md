# Nama data yang mudah dibaca

Diterapkan 22 November 2026. Nama data kerja menggunakan bahasa Indonesia, huruf kecil, garis bawah, serta tahun dan resolusi bila relevan. Berkas raster tidak diubah pikselnya. Nama tabel, kode wilayah, dan kolom analisis tetap dipertahankan.

| Nama sebelumnya | Nama sekarang |
| --- | --- |
| `data/boundaries/` | `data/batas_administrasi/` |
| `data/land_cover/` | `data/tutupan_lahan/` |
| `data/qa/raster_samples/` | `data/sampel_pemeriksaan/` |
| `data/basemap_sources/` | `data/referensi_peta/` |
| `analysis_boundaries.gpkg` | `batas_analisis_kabupaten_provinsi_kalimantan.gpkg` |
| `annual_tiles_2010_2024/mapbiomas_2010_2024_300m_<hash>/` | `tahunan_2010_2024_300m/versi_<hash>/` |
| `tile_rowpx_0000_colpx_0768.tif` pada data tahunan | `tutupan_lahan_2010_2024_300m_baris_0000_kolom_0768.tif` |
| `class_areas.csv` | `luas_kelas_2010_2024.csv` |
| `class_transitions.csv` | `transisi_kelas_2010_2024.csv` |
| `change_summary.csv` | `ringkasan_perubahan_2010_2024.csv` |
| `source_audit_2010_2024.json` | `audit_sumber_dan_grid_2010_2024.json` |

Laporan QA kini diawali `pemeriksaan_` atau `validasi_` sesuai fungsinya. Data yang dirujuk QGIS, skrip penghasil/pembaca, dan dokumentasi diperbarui bersama.

Untuk membuka landcover per tahun, gunakan `data/tutupan_lahan/peta_per_tahun_300m/tutupan_lahan_<tahun>_300m.vrt`. VRT baru hanya merujuk data yang sama; bukan ekspor raster baru dari Earth Engine.

Paket browser mempertahankan nama kontrak `manifest.json`, kode wilayah, dan hash versi. Cache analisis mempertahankan kunci identitasnya. Arsip mempertahankan nama historis untuk pemulihan. [Daftar data](../../data/daftar_data.csv) mencakup semua berkas aktif dan penjelasannya; [daftar statistik wilayah web](../../data/daftar_statistik_wilayah_web.csv) memetakan kode menjadi nama wilayah.

Pemetaan lengkap setiap berkas beserta SHA-256, cadangan proyek QGIS, dan salinan kode/dokumentasi sebelum perubahan berada di `archive/penamaan_data_2026_11_22/`. Laporan historis mempertahankan nilai asli, termasuk path yang berlaku ketika laporan dibuat. Untuk pemulihan, tinjau manifest sebelum menimpa pekerjaan baru.
