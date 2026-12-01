# Daftar perubahan nama lokal — 22 November 2026

Nama dokumen dan cuplikan tampilan diperjelas. Data aktif, kode, web, metadata Git, dan hasil build dipertahankan. Tidak ada commit, push atau deployment.

| Nama lama | Nama baru |
| --- | --- |
| docs/decisions.md | docs/project/decisions.md |
| docs/github_checklist.md | docs/publication/publication_checklist.md |
| docs/github_pages.md | docs/publication/github_pages_guide.md |
| docs/methodology.md | docs/analysis/methodology.md |
| docs/phase3_handoff.md | docs/data/spatial_data_guide.md |
| docs/phase4_analysis.md | docs/analysis/land_cover_change_2010_2024.md |
| docs/phase5_data_service.md | docs/data/web_data_package_guide.md |
| docs/phase6_validation.md | docs/development/web_testing.md |
| docs/processing_log.md | docs/analysis/processing_log.md |
| docs/project_specification.md | docs/project/project_specification.md |
| docs/project_structure.md | docs/development/project_structure.md |
| docs/r2_plan.md | docs/data/annual_data_plan.md |
| docs/roadmap.md | docs/project/roadmap.md |
| outputs/ui/dashboard-dark-desktop.jpg | outputs/screenshots/dark_theme_desktop.jpg |
| outputs/ui/dashboard-dark-mobile.jpg | outputs/screenshots/dark_theme_mobile.jpg |
| outputs/ui/dashboard-reference-desktop.jpg | outputs/screenshots/reference_layout_desktop.jpg |
| outputs/ui/dashboard-reference-mobile.jpg | outputs/screenshots/reference_layout_mobile.jpg |
| outputs/ui/desktop.jpg | outputs/screenshots/initial_desktop.jpg |
| outputs/ui/mobile.jpg | outputs/screenshots/initial_mobile.jpg |
| outputs/ui/github-pages-public.png | outputs/screenshots/public_dashboard.png |

Nama teknis di web/public/data/, cache aktif, scripts/, config/, dan metadata/ dipertahankan karena menjadi bagian kontrak atau dependensi. docs/data/data_inventory.md dirujuk skrip audit; docs/analysis/annual_analysis_report.md dan docs/development/ui_notes_2026_11_17.md dirujuk web/README.md, sehingga ketiganya dipertahankan. README.md dan Current_State.md tetap memakai nama yang dikenal proyek.

Salinan dokumentasi sebelum rename: archive/perapian_lokal/2026-11-22/rename_documentation_before/. Arsip lama tetap menyimpan nama historis. Untuk rollback, kembalikan tujuan ke sumber mengikuti tabel, lalu pulihkan dokumen dari salinan sebelum rename.
## Penataan skrip dan dokumentasi berdasarkan fungsi

| Lokasi sebelum penataan | Lokasi sekarang |
| --- | --- |
| `scripts/03_prepare_boundaries.py` | `scripts/preparation/prepare_boundaries.py` |
| `scripts/prepare_phase3_rasters.py` | `scripts/preparation/prepare_rasters.py` |
| `scripts/download_r2.py` | `scripts/preparation/download_annual_rasters.py` |
| `scripts/analyze_phase4.py` | `scripts/analysis/analyze_change.py` |
| `scripts/analyze_r2.py` | `scripts/analysis/analyze_annual_change.py` |
| `scripts/assemble_phase4_qgis.py` | `scripts/qgis/assemble_change_project.py` |
| `scripts/package_context_basemap.py` | `scripts/data_packaging/package_basemap.py` |
| `scripts/package_phase5.py` | `scripts/data_packaging/package_change_data.py` |
| `scripts/package_phase6.py` | `scripts/data_packaging/package_browser_raster.py` |
| `scripts/package_r2.py` | `scripts/data_packaging/package_annual_data.py` |
| `scripts/build_github_pages.mjs` | `scripts/publication/build_github_pages.mjs` |
| `scripts/validate_r2.py` | `scripts/validation/validate_annual_data.py` |
| `scripts/earth_engine/01_audit_data.js` | `scripts/earth_engine/audit_data.js` |
| `scripts/earth_engine/02_change_map_r1.js` | `scripts/earth_engine/map_land_cover_change.js` |
| `tests/r2_browser.cjs` | `tests/annual_explorer.cjs` |
| `docs/decisions.md` | `docs/project/decisions.md` |
| `docs/project_specification.md` | `docs/project/project_specification.md` |
| `docs/roadmap.md` | `docs/project/roadmap.md` |
| `docs/data_inventory.md` | `docs/data/data_inventory.md` |
| `docs/spatial_data_guide.md` | `docs/data/spatial_data_guide.md` |
| `docs/web_data_package_guide.md` | `docs/data/web_data_package_guide.md` |
| `docs/annual_data_plan.md` | `docs/data/annual_data_plan.md` |
| `docs/land_cover_change_2010_2024.md` | `docs/analysis/land_cover_change_2010_2024.md` |
| `docs/methodology.md` | `docs/analysis/methodology.md` |
| `docs/processing_log.md` | `docs/analysis/processing_log.md` |
| `docs/r2_execution.md` | `docs/analysis/annual_analysis_report.md` |
| `docs/publication_checklist.md` | `docs/publication/publication_checklist.md` |
| `docs/github_pages_guide.md` | `docs/publication/github_pages_guide.md` |
| `docs/project_structure.md` | `docs/development/project_structure.md` |
| `docs/rename_history.md` | `docs/development/rename_history.md` |
| `docs/web_testing.md` | `docs/development/web_testing.md` |
| `docs/ui_refresh_2026_11_17.md` | `docs/development/ui_notes_2026_11_17.md` |
| `outputs/tables/phase4/` | `outputs/tables/perubahan_tutupan_lahan/` |
| `notebooks/README.md` | `docs/development/notebook_guide.md` |

Tiga berkas QGIS lama dicadangkan dalam satu ZIP; hanya proyek utama berformat `.qgz` yang tetap tersedia. Cache dan kerangka direktori kosong dihapus sesuai instruksi pengguna.
