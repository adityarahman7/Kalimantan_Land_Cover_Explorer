# Kalimantan Land Cover Explorer

WebGIS untuk mengeksplorasi tutupan lahan dan perubahannya di Kalimantan Indonesia, menggunakan data MapBiomas 2010–2024. Dashboard R2 menyediakan peta tahunan, grafik luas kelas, filter 62 wilayah, dan perbandingan 105 pasangan tahun.

**[Buka dashboard publik](https://adityarahman7.github.io/Kalimantan_Land_Cover_Explorer/)** · [Status proyek](Current_State.md) · [Dokumentasi](docs/README.md)

## Preview lokal

Dari akar proyek, jalankan di PowerShell:

```powershell
node scripts/preview.mjs
```

Buka http://127.0.0.1:8766/. Ctrl+C menghentikan server; gunakan `node scripts/preview.mjs 8768` untuk port lain. Preview memerlukan Node.js dan memakai modul bawaan tanpa instalasi paket tambahan.

**Clone cabang main belum menyertakan paket data browser.** Data lokal tersedia pada komputer proyek, tetapi diabaikan Git. Lihat [penyiapan paket WebGIS](web/README.md) bila peta belum muncul. Cabang `gh-pages` memuat paket tampilan publik.

## Peta folder

| Lokasi | Isi |
| --- | --- |
| `web/` | Kode dashboard dan paket data untuk browser |
| `scripts/` | Penyiapan, analisis, pengemasan, validasi, dan preview |
| `config/` | Konfigurasi sumber, wilayah, periode, dan grid |
| `data/` | Data spasial aktif dan metadata sumber |
| `outputs/` | Tabel hasil, laporan QA, dan cuplikan tampilan |
| `docs/` | Panduan, metodologi, spesifikasi, dan riwayat |
| `tests/` | Pengujian interaksi dashboard |
| `.cache/analysis/` | Cache perhitungan Earth Engine lokal |
| `archive/` | Cadangan pemulihan dan catatan pemindahan lokal |
| `dist/pages/` | Hasil build publikasi |

`Kalimantan_Land_Cover_Explorer.qgz` adalah proyek QGIS aktif. [Panduan struktur lengkap](docs/development/project_structure.md) menjelaskan input, hasil, dan lokasi lingkungan kerja.

Peta landcover siap QGIS ada di [data/tutupan_lahan/peta_per_tahun_300m/](data/tutupan_lahan/peta_per_tahun_300m/): pilih berkas `tutupan_lahan_<tahun>_300m.vrt`. [Daftar data](data/daftar_data.csv) menjelaskan nama dan lokasi setiap berkas aktif.

## Analisis dan pengembangan

Alur kerja: audit sumber → penyiapan spasial → analisis → pengemasan data → dashboard → validasi.

- [Spesifikasi dan kriteria penerimaan](docs/project/project_specification.md)
- [Inventaris sumber dan keterbatasan](docs/data/data_inventory.md)
- [Metodologi](docs/analysis/methodology.md) dan [hasil analisis tahunan](docs/analysis/annual_analysis_report.md)
- [Daftar skrip](scripts/README.md), [pengujian](tests/README.md), dan [publikasi GitHub Pages](docs/publication/github_pages_guide.md)

Statistik dihitung pada grid sumber sekitar 30 m; peta memakai grid tampilan sekitar 300 m. Perubahan kelas belum membuktikan penyebab perubahan. Identitas versi koleksi, akurasi klasifikasi, serta kelengkapan dan izin distribusi batas belum tuntas. Lisensi kode belum dipilih; ketentuan data mengikuti penyedianya. Rincian bukti dan batas penggunaan dicatat di inventaris.
