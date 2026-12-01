# Status proyek

Diperbarui 22 November 2026. Dokumen ini merangkum keadaan aktif; rincian terdahulu ada di [riwayat](docs/project/history.md).

- **WebGIS R2 tersedia:** 15 tahun (2010–2024), 62 wilayah, dan 105 pasangan tahun. [Website publik](https://adityarahman7.github.io/Kalimantan_Land_Cover_Explorer/).
- **Preview lokal:** jalankan `node scripts/preview.mjs`, lalu buka http://127.0.0.1:8766/. Ctrl+C menghentikan server.
- **Data:** statistik pada grid sumber sekitar 30 m; raster tampilan lokal sekitar 300 m. [Inventaris](docs/data/data_inventory.md).
- **QGIS:** satu proyek aktif di akar, 19 layer/tabel. Data spasial aktif tetap pada lokasi yang dirujuk proyek.
- **Struktur:** cache analisis di `.cache/analysis/`, arsip di `archive/`, laporan QA di `outputs/qa/reports/`, bukti uji browser di `outputs/qa/screenshots/`. Metadata sumber tetap di `data/metadata/`.
- **Publikasi:** build baru di `dist/pages/`. Checkout lama `.pages-build/` memiliki Git dan perubahan lokal; tetap disimpan. Build tidak melakukan commit, push, atau deployment.
- **Berikutnya:** pengembangan R3 mengikuti [roadmap](docs/project/roadmap.md); kumpulkan masukan antarmuka dan lanjutkan pemeriksaan sumber.

Identitas versi koleksi, akurasi klasifikasi, serta kelengkapan dan izin distribusi batas masih terbuka. Pemeriksaan konsistensi data bukan penilaian akurasi klasifikasi.

[Panduan struktur](docs/development/project_structure.md) · [Hasil R2](docs/analysis/annual_analysis_report.md) · [Log pengolahan](docs/analysis/processing_log.md)

Nama data aktif kini berbahasa Indonesia. Tersedia 15 VRT lokal tahun 2010–2024 di `data/tutupan_lahan/peta_per_tahun_300m/`. Sebanyak 15 GeoTIFF mandiri sudah dipindahkan ke `G:\My Drive\Land_Cover_MapBiomas_2010_2024` dan TIF tahunan lokal dihapus setelah hash tujuan cocok. Total ukuran sekitar 15,9 MB. [Daftar lokasi GeoTIFF](data/daftar_geotiff_google_drive.csv). [Panduan nama data](docs/development/data_names.md).
