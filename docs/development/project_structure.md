# Struktur proyek

Pembaruan 22 November 2026. Kode, data aktif, hasil, cache, dan arsip mempunyai lokasi berbeda.

| Lokasi | Peran |
| --- | --- |
| `web/` | Dashboard statis: HTML, CSS, modul JavaScript, dan `public/` |
| `scripts/` | Pipeline menurut fungsi dan `preview.mjs` |
| `config/` | Konfigurasi analisis; salinan `*.local.json` diabaikan Git |
| `data/batas_administrasi/` | Batas analisis aktif |
| `data/tutupan_lahan/` | Raster tampilan sekitar 300 m |
| `data/referensi_peta/` | Sumber konteks peta |
| `data/sampel_pemeriksaan/` | Sampel input raster sekitar 30 m yang dirujuk QGIS |
| `data/metadata/` | Metadata sumber dan audit akses/grid |
| `outputs/tables/` | Hasil analisis CSV |
| `outputs/qa/reports/` | Semua laporan QA dan validasi |
| `outputs/qa/screenshots/` | Bukti uji browser |
| `outputs/screenshots/` | Cuplikan UI untuk dokumentasi |
| `tests/` | Pengujian interaksi aplikasi |
| `docs/` | Panduan, spesifikasi, metodologi, dan riwayat |
| `.cache/analysis/` | Cache analisis Earth Engine; dipakai untuk melanjutkan perhitungan |
| `archive/` | Cadangan historis lokal dan manifest pemindahan |
| `dist/pages/` | Build publikasi baru |

`Kalimantan_Land_Cover_Explorer.qgz` tetap di akar. Nama data aktif dan referensi layer telah diperbarui bersama; lihat [panduan nama data](data_names.md). Peta siap QGIS per tahun berada di `data/tutupan_lahan/peta_per_tahun_300m/`.

## Menjalankan

```powershell
node scripts/preview.mjs
node scripts/publication/build_github_pages.mjs
```

Preview: http://127.0.0.1:8766/. Launcher memakai Node.js; root web ditentukan dari lokasi skrip sehingga dapat dipanggil dari direktori lain. Build menghasilkan `dist/pages/` tanpa publikasi. Validasi: `python scripts/validation/validate_annual_data.py` dengan lingkungan Python yang tersedia.

## Lingkungan dan publikasi

`.venv/phase3-ee/` berisi dependensi Earth Engine yang sudah dipakai pipeline, bukan virtualenv standar Windows. Namanya dipertahankan agar konfigurasi yang ada tetap berlaku. Gunakan petunjuk `PYTHONPATH` pada [panduan WebGIS](../../web/README.md).

`.pages-build/` adalah checkout Git cabang `gh-pages` lama, berisi perubahan lokal. Folder tersebut dipertahankan dan diabaikan Git utama. Build baru dipisahkan ke `dist/pages/`; checkout lama tidak diperbarui otomatis. Lihat [panduan publikasi](../publication/github_pages_guide.md).

## Dokumentasi dan nama

[README](../../README.md) adalah pintu masuk, [Current_State](../../Current_State.md) memuat keadaan aktif, dan [history](../project/history.md) menyimpan catatan terdahulu. Roadmap berisi rencana; laporan analisis menyimpan bukti hasil.

Nama data kerja kini memakai bahasa Indonesia dan snake_case; [panduan nama data](data_names.md) menjelaskan padanannya. R1/R2 serta hash pada paket web adalah versi kontrak/identitas data dan tetap dipertahankan. Arsip boleh menyimpan nama historis. [Manifest pemindahan folder](../../archive/workspace_reorganization_2026-11-22.json) mencatat perapian sebelumnya; pemetaan nama terbaru ada di `archive/penamaan_data_2026_11_22/pemetaan_nama_data.json`.
