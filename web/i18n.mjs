// UI language (Indonesian default, English optional) and locale-aware number formatting.
// Region names come from the data manifest and are never translated.
// Indonesian class labels always come from the manifest. English class names (EN mode only) are keyed by pixel code below.
const dictionary = {
  id: {
    "skip": "Langsung ke dashboard",
    "brand.aria": "Kalimantan Land Cover Explorer, beranda",
    "brand.sub": "DASHBOARD TUTUPAN LAHAN · INDONESIA",
    "unit.label": "Satuan luas",
    "lang.aria": "Bahasa tampilan",
    "reset.aria": "Atur ulang dashboard",
    "reset.text": "Atur ulang",
    "about.aria": "Metode",
    "about.text": "Metode",
    "startup": "Menyiapkan peta dan statistik wilayah…",
    "startup.fail": "Peta gagal dimuat. Periksa paket data lokal.",
    "retry": "Coba lagi",
    "availability": "Anda melihat data 2010 &amp; 2024. Paket tahunan R2 belum tersedia; grafik hanya menghubungkan dua tahun pengamatan.",
    "filters.aria": "Pengaturan dashboard",
    "province.label": "Provinsi",
    "province.all": "Seluruh Kalimantan",
    "district.label": "Kabupaten / kota",
    "district.all": "Semua kabupaten/kota",
    "district.hint.none": "Pilih provinsi untuk melihat kabupaten/kota.",
    "district.hint.some": "Persempit wilayah atau lihat seluruh provinsi.",
    "mode.label": "Tampilan peta",
    "mode.annual": "Tutupan lahan",
    "mode.change": "Perubahan antartahun",
    "mode.help.annual": "Lihat jenis tutupan lahan pada satu tahun.",
    "mode.help.change": "Bandingkan dua tahun, lalu saring kelas bila diperlukan.",
    "year.label": "Tahun pengamatan",
    "year.prev": "Tahun sebelumnya",
    "year.next": "Tahun berikutnya",
    "yearFrom.label": "Tahun awal",
    "yearTo.label": "Tahun akhir",
    "from.label": "Kelas asal",
    "to.label": "Kelas tujuan",
    "class.all": "Semua kelas",
    "filter.tip": "Pilih wilayah untuk menyinkronkan<br>peta, indikator, dan grafik.",
    "overview.eyebrow": "RINGKASAN WILAYAH",
    "legend.summary": "Legenda peta <span class=\"field-hint\">Arti warna</span>",
    "map.eyebrow": "PETA INTERAKTIF",
    "map.aria.initial": "Peta tutupan lahan. Gunakan tombol untuk memperbesar atau mengecilkan peta.",
    "map.aria": (mode, region, filter) => `${mode}, ${region}${filter ? `, ${filter}` : ""}. Tersedia tombol zum dan pas wilayah.`,
    "mapTools.aria": "Navigasi peta",
    "zoomIn.aria": "Perbesar peta",
    "zoomOut.aria": "Perkecil peta",
    "fit.aria": "Pas wilayah",
    "fit.title": "Kembalikan peta ke seluruh wilayah terpilih",
    "zoomLevel.title": "Perbesaran relatif terhadap tampilan pas wilayah",
    "map.instruction": "Gulir untuk zoom <span>· Geser untuk menjelajah</span>",
    "map.north": "↑<br>U",
    "basemap.loading": "Memuat basemap konteks…",
    "basemap.ok": "Natural Earth · konteks regional",
    "basemap.fail": "Basemap konteks tidak tersedia",
    "modeLabel.annual": year => `Tutupan lahan ${year}`,
    "modeLabel.change": (first, last) => `Perubahan ${first} → ${last}`,
    "composition.eyebrow": "DETAIL TUTUPAN LAHAN",
    "composition.title": "Komposisi wilayah",
    "composition.title.annual": "Tutupan lahan dalam angka",
    "composition.title.filtered": "Transisi yang dipilih",
    "composition.title.change": "Apa yang berubah?",
    "bars.aria": "Proporsi luas per kelas",
    "table.summary": "Persentase terbesar → terkecil",
    "table.class": "Kelas",
    "table.transition": "Transisi",
    "table.status": "Status perubahan",
    "table.area": unit => `Luas (${unit})`,
    "table.share": "Proporsi",
    "invalid": "Data tahun ini tidak valid",
    "legend.otherTransitions": "Transisi valid lainnya",
    "card.aoi": "Luas wilayah",
    "card.valid": year => `Area valid ${year}`,
    "card.validCommon": "Area valid bersama",
    "card.notComparable": "Tidak dapat dibandingkan",
    "card.selectedArea": "Luas transisi terpilih",
    "card.selectedShare": "Proporsi transisi terpilih",
    "card.changedArea": "Luas berubah kelas",
    "card.changedShare": "Proporsi berubah kelas",
    "status.loading": "Memuat peta dan statistik…",
    "status.loadingMap": "Memuat peta…",
    "status.failed": "Peta atau statistik pilihan ini gagal dimuat.",
    "status.noPixels": "Tidak ada piksel valid untuk kombinasi kelas ini di wilayah terpilih.",
    "status.noValid": "Area valid untuk pilihan ini tidak tersedia. Proporsi tidak dapat dihitung.",
    "note.annual": year => `Proporsi dari area valid tahun ${year}.`,
    "note.change": "Proporsi dari area valid pada kedua tahun.",
    "insight.annual": (label, share, year) => `${label} merupakan kelas terluas yang terpetakan: ${share} dari area terpetakan tahun ${year}.`,
    "insight.filtered": (title, share) => `Transisi ${title.toLowerCase()} mencakup ${share} dari area yang terpetakan pada kedua tahun.`,
    "insight.change": (share, first, last) => `${share} dari area yang terpetakan pada kedua tahun berubah kelas pada ${first}–${last}. Perubahan kelas tidak selalu berarti deforestasi.`,
    "trend.eyebrow": "PERKEMBANGAN 2010–2024",
    "trend.title": "Tren luas tutupan lahan",
    "chartClass.label": "Kelas pengamatan",
    "chart.hint": "Pilih titik tahun untuk memperbarui peta.",
    "trend.scope.r1": "Garis menghubungkan dua pengamatan; tahun di antaranya tidak tersedia.",
    "trendData.summary": "Data grafik dan cakupan valid",
    "trendTable.year": "Tahun",
    "trendTable.area": unit => `Luas kelas (${unit})`,
    "trendTable.valid": unit => `Area valid (${unit})`,
    "trendTable.share": "Proporsi kelas",
    "trendTable.coverage": "Cakupan valid",
    "chart.aria": (label, region, unit) => `Grafik luas ${label} di ${region}, dalam ${unit}.`,
    "chart.axis": unit => `Luas (${unit})`,
    "chart.delta": (first, last) => `Perubahan ${first}–${last}`,
    "chart.point": (year, value, unit) => `${year}, ${value} ${unit}. Pilih tahun ini.`,
    "release.r1": "R1 · 2010 & 2024",
    "release.r2": "Data tahunan · 2010–2024",
    "footer.resolution": "Statistik ~30 m · Peta ~300 m",
    "metadata.summary": "Sumber, metode, dan keterbatasan <span class=\"field-hint\">Kenali data di balik peta ini</span>",
    "metadata.p1": "Peta tahunan 2010–2024 berasal dari MapBiomas Indonesia, direktori Collection 4 dengan versi internal v2. Identitas Koleksi 4.1 belum terkonfirmasi. Aset Earth Engine diperiksa kembali pada 17 November 2026. Penyedia menyatakan lisensi CC-BY-SA. <a href=\"https://landy.mapbiomas.id/en/legendcode\">Legenda dan kode kelas MapBiomas Indonesia</a>.",
    "metadata.p2": "Batas kerja BIG berasal dari <code>BATASWILAYAH_KABKOTA_20260601.gdb</code>, diunduh 1 November 2026 melalui Ina-Geoportal. Batas kerja mencakup 56 kabupaten/kota. Ketentuan distribusi masih perlu diverifikasi. <a href=\"https://tanahair.indonesia.go.id/portal-web/\">Ina-Geoportal</a>.",
    "metadata.p3": "Basemap konteks daratan dan laut memakai garis pantai <a href=\"https://www.naturalearthdata.com/downloads/10m-physical-vectors/\">Natural Earth, skala 1:10 juta</a> yang disederhanakan untuk tampilan regional. Basemap ini bukan input analisis atau acuan batas rinci. Satuan tampilan dapat dipilih km² atau ha; nilai sumber disimpan dalam ha dan 1 km² = 100 ha.",
    "metadata.p4": "Statistik memakai luas piksel pada grid sumber sekitar 30 m. Proporsi kelas tahunan dihitung terhadap area valid tahun tersebut. Proporsi perubahan dan transisi memakai area valid pada kedua tahun. Piksel yang datanya tidak valid pada salah satu tahun masuk kategori tidak dapat dibandingkan. Peta sekitar 300 m dan batas tampilan disederhanakan, sehingga detail kecil dapat berbeda dari angka luas. Cakupan valid = area valid tahun itu dibagi luas wilayah; nilainya tersedia di tabel Data grafik. Area terpetakan = area valid.",
    "about.summary": "Tentang data",
    "about.source": "Sumber data: <a href=\"https://mapbiomas.id\" rel=\"noopener\" target=\"_blank\">MapBiomas Indonesia</a>, direktori Collection 4 dengan versi internal v2. Identitas Koleksi 4.1 belum terkonfirmasi.",
    "about.period": "Periode: 2010–2024.",
    "about.coverage": "Cakupan: 56 kabupaten/kota di Kalimantan Indonesia.",
    "about.boundaries": "Batas administrasi: BIG.",
    "about.license": "Lisensi data: CC-BY-SA (menurut penyedia).",
    "about.attribution": "Atribusi: MapBiomas Indonesia - Collection 4 time-series maps of land-use and land-cover, accessed on 17 November 2026 via: <a href=\"https://landy.mapbiomas.id/en/gee\" rel=\"noopener\" target=\"_blank\">https://landy.mapbiomas.id/en/gee</a>. Aset Earth Engine: <code>projects/mapbiomas-public/assets/indonesia/lulc/collection4/mapbiomas_indonesia_collection4_coverage_v2</code>.",
    "about.repo": "Kode sumber: <a href=\"https://github.com/adityarahman7/Kalimantan_Land_Cover_Explorer\" rel=\"noopener\" target=\"_blank\">GitHub</a>.",
    "footer.dataSource": "Sumber data: <a href=\"https://mapbiomas.id\" rel=\"noopener\" target=\"_blank\">MapBiomas Indonesia</a> · BIG",
    "footer.author": "Dibuat oleh <a href=\"https://www.linkedin.com/in/m-aditya-rahman-637b8b2a6\" rel=\"noopener\" target=\"_blank\">M. Aditya Rahman</a> · <a href=\"https://github.com/adityarahman7/Kalimantan_Land_Cover_Explorer\" rel=\"noopener\" target=\"_blank\">GitHub</a>",
    "cite.summary": "Cara mengutip",
    "cite.app": "M. Aditya Rahman (2026). Kalimantan Land Cover Explorer [aplikasi web]. https://adityarahman7.github.io/Kalimantan_Land_Cover_Explorer/",
    "cite.data": "Mohon kutip juga data sumbernya. Data tutupan lahan: MapBiomas Indonesia, direktori Collection 4 dengan versi internal v2. Batas administrasi: BIG.",
    "limits.summary": "Keterbatasan data",
    "limits.1": "Peta adalah hasil klasifikasi citra satelit Landsat oleh MapBiomas Indonesia, sehingga dapat mengandung kesalahan klasifikasi; angka luas adalah estimasi, bukan hasil survei lapangan.",
    "limits.2": "Resolusi tampilan peta di situs ini 300 m, lebih kasar dari data asli 30 m; statistik luas dihitung terpisah dan tidak berubah karena penyederhanaan tampilan.",
    "limits.3": "Perubahan antar-tahun dapat mencakup perbedaan klasifikasi, bukan hanya perubahan nyata di lapangan.",
    "limits.4": "Batas administrasi dari BIG dan dipakai untuk agregasi statistik.",
    "limits.5": "Perubahan luas Sawit antar-tahun saja tidak menunjukkan lahan apa yang dikonversi. Untuk itu gunakan tampilan Perubahan antartahun (matriks transisi kelas asal–tujuan).",
  },
  en: {
    "skip": "Skip to dashboard",
    "brand.aria": "Kalimantan Land Cover Explorer, home",
    "brand.sub": "LAND COVER DASHBOARD · INDONESIA",
    "unit.label": "Area unit",
    "lang.aria": "Display language",
    "reset.aria": "Reset dashboard",
    "reset.text": "Reset",
    "about.aria": "Methods",
    "about.text": "Methods",
    "startup": "Preparing the map and regional statistics…",
    "startup.fail": "The map failed to load. Check the local data package.",
    "retry": "Try again",
    "availability": "You are viewing the 2010 &amp; 2024 data. The R2 annual package is not available yet; the chart only connects two observation years.",
    "filters.aria": "Dashboard settings",
    "province.label": "Province",
    "province.all": "All of Kalimantan",
    "district.label": "Regency / city",
    "district.all": "All regencies/cities",
    "district.hint.none": "Choose a province to see its regencies/cities.",
    "district.hint.some": "Narrow the area or view the whole province.",
    "mode.label": "Map view",
    "mode.annual": "Land cover",
    "mode.change": "Change between years",
    "mode.help.annual": "See the land cover types in a single year.",
    "mode.help.change": "Compare two years, then filter classes if needed.",
    "year.label": "Observation year",
    "year.prev": "Previous year",
    "year.next": "Next year",
    "yearFrom.label": "Start year",
    "yearTo.label": "End year",
    "from.label": "Class before",
    "to.label": "Class after",
    "class.all": "All classes",
    "filter.tip": "Choose an area to sync<br>the map, indicators and chart.",
    "overview.eyebrow": "AREA SUMMARY",
    "legend.summary": "Map legend <span class=\"field-hint\">Colour key</span>",
    "map.eyebrow": "INTERACTIVE MAP",
    "map.aria.initial": "Land cover map. Use the buttons to zoom the map in or out.",
    "map.aria": (mode, region, filter) => `${mode}, ${region}${filter ? `, ${filter}` : ""}. Zoom and fit buttons are available.`,
    "mapTools.aria": "Map navigation",
    "zoomIn.aria": "Zoom in",
    "zoomOut.aria": "Zoom out",
    "fit.aria": "Fit area",
    "fit.title": "Reset the map to the whole selected area",
    "zoomLevel.title": "Zoom relative to the fitted view",
    "map.instruction": "Scroll to zoom <span>· Drag to explore</span>",
    "map.north": "↑<br>N",
    "basemap.loading": "Loading the context basemap…",
    "basemap.ok": "Natural Earth · regional context",
    "basemap.fail": "Context basemap unavailable",
    "modeLabel.annual": year => `Land cover ${year}`,
    "modeLabel.change": (first, last) => `Change ${first} → ${last}`,
    "composition.eyebrow": "LAND COVER DETAIL",
    "composition.title": "Area composition",
    "composition.title.annual": "Land cover in numbers",
    "composition.title.filtered": "Selected transition",
    "composition.title.change": "What changed?",
    "bars.aria": "Area share by class",
    "table.summary": "Largest → smallest share",
    "table.class": "Class",
    "table.transition": "Transition",
    "table.status": "Change status",
    "table.area": unit => `Area (${unit})`,
    "table.share": "Share",
    "invalid": "Invalid data for this year",
    "legend.otherTransitions": "Other valid transitions",
    "card.aoi": "Total area",
    "card.valid": year => `Valid area ${year}`,
    "card.validCommon": "Area valid in both years",
    "card.notComparable": "Not comparable",
    "card.selectedArea": "Selected transition area",
    "card.selectedShare": "Selected transition share",
    "card.changedArea": "Area that changed class",
    "card.changedShare": "Share that changed class",
    "status.loading": "Loading the map and statistics…",
    "status.loadingMap": "Loading the map…",
    "status.failed": "The map or statistics for this selection failed to load.",
    "status.noPixels": "No valid pixels for this class combination in the selected area.",
    "status.noValid": "No valid area for this selection. Shares cannot be calculated.",
    "note.annual": year => `Share of the valid area in ${year}.`,
    "note.change": "Share of the area valid in both years.",
    "insight.annual": (label, share, year) => `${label} is the largest mapped class: ${share} of the mapped area in ${year}.`,
    "insight.filtered": (title, share) => `The transition ${title} covers ${share} of the area mapped in both years.`,
    "insight.change": (share, first, last) => `${share} of the area mapped in both years changed class in ${first}–${last}. A class change does not always mean deforestation.`,
    "trend.eyebrow": "TREND 2010–2024",
    "trend.title": "Land cover area trend",
    "chartClass.label": "Class shown",
    "chart.hint": "Select a year point to update the map.",
    "trend.scope.r1": "The line connects two observations; the years in between are not available.",
    "trendData.summary": "Chart data and valid coverage",
    "trendTable.year": "Year",
    "trendTable.area": unit => `Class area (${unit})`,
    "trendTable.valid": unit => `Valid area (${unit})`,
    "trendTable.share": "Class share",
    "trendTable.coverage": "Valid coverage",
    "chart.aria": (label, region, unit) => `Area chart of ${label} in ${region}, in ${unit}.`,
    "chart.axis": unit => `Area (${unit})`,
    "chart.delta": (first, last) => `Change ${first}–${last}`,
    "chart.point": (year, value, unit) => `${year}, ${value} ${unit}. Select this year.`,
    "release.r1": "R1 · 2010 & 2024",
    "release.r2": "Annual data · 2010–2024",
    "footer.resolution": "Statistics ~30 m · Map ~300 m",
    "metadata.summary": "Sources, methods and limitations <span class=\"field-hint\">Get to know the data behind this map</span>",
    "metadata.p1": "The 2010–2024 annual maps come from MapBiomas Indonesia, Collection 4 directory with internal version v2. The Collection 4.1 identity is not yet confirmed. The Earth Engine asset was re-checked on 17 November 2026. The provider states a CC-BY-SA licence. <a href=\"https://landy.mapbiomas.id/en/legendcode\">MapBiomas Indonesia legend and class codes</a>.",
    "metadata.p2": "The BIG working boundaries come from <code>BATASWILAYAH_KABKOTA_20260601.gdb</code>, downloaded on 1 November 2026 via Ina-Geoportal. The working boundaries cover 56 regencies/cities. Distribution terms still need to be verified. <a href=\"https://tanahair.indonesia.go.id/portal-web/\">Ina-Geoportal</a>.",
    "metadata.p3": "The land and sea context basemap uses the <a href=\"https://www.naturalearthdata.com/downloads/10m-physical-vectors/\">Natural Earth coastline, 1:10 million scale</a>, simplified for regional display. This basemap is not an analysis input or a reference for detailed boundaries. Display units can be km² or ha; source values are stored in ha and 1 km² = 100 ha.",
    "metadata.p4": "Statistics use pixel areas on the source grid of about 30 m. Annual class shares are computed against the valid area of that year. Change and transition shares use the area valid in both years. Pixels with invalid data in either year are counted as not comparable. The map is about 300 m and display boundaries are simplified, so small details may differ from the area figures. Valid coverage = valid area that year divided by the region area; shown in the chart data table. Mapped area = valid area.",
    "about.summary": "About the data",
    "about.source": "Data source: <a href=\"https://mapbiomas.id\" rel=\"noopener\" target=\"_blank\">MapBiomas Indonesia</a>, Collection 4 directory with internal version v2. The Collection 4.1 identity is not yet confirmed.",
    "about.period": "Period: 2010–2024.",
    "about.coverage": "Coverage: 56 regencies/cities in Kalimantan, Indonesia.",
    "about.boundaries": "Administrative boundaries: BIG.",
    "about.license": "Data licence: CC-BY-SA (as stated by the provider).",
    "about.attribution": "Attribution: MapBiomas Indonesia - Collection 4 time-series maps of land-use and land-cover, accessed on 17 November 2026 via: <a href=\"https://landy.mapbiomas.id/en/gee\" rel=\"noopener\" target=\"_blank\">https://landy.mapbiomas.id/en/gee</a>. Earth Engine asset: <code>projects/mapbiomas-public/assets/indonesia/lulc/collection4/mapbiomas_indonesia_collection4_coverage_v2</code>.",
    "about.repo": "Source code: <a href=\"https://github.com/adityarahman7/Kalimantan_Land_Cover_Explorer\" rel=\"noopener\" target=\"_blank\">GitHub</a>.",
    "footer.dataSource": "Data source: <a href=\"https://mapbiomas.id\" rel=\"noopener\" target=\"_blank\">MapBiomas Indonesia</a> · BIG",
    "footer.author": "Built by <a href=\"https://www.linkedin.com/in/m-aditya-rahman-637b8b2a6\" rel=\"noopener\" target=\"_blank\">M. Aditya Rahman</a> · <a href=\"https://github.com/adityarahman7/Kalimantan_Land_Cover_Explorer\" rel=\"noopener\" target=\"_blank\">GitHub</a>",
    "cite.summary": "How to cite",
    "cite.app": "M. Aditya Rahman (2026). Kalimantan Land Cover Explorer [web application]. https://adityarahman7.github.io/Kalimantan_Land_Cover_Explorer/",
    "cite.data": "Please also cite the source data. Land cover data: MapBiomas Indonesia, Collection 4 directory with internal version v2. Administrative boundaries: BIG.",
    "limits.summary": "Data limitations",
    "limits.1": "The map is a classification of Landsat satellite imagery by MapBiomas Indonesia, so it may contain classification errors; area figures are estimates, not field survey results.",
    "limits.2": "The map on this site is displayed at 300 m, coarser than the original 30 m data; area statistics are computed separately and do not change because of the simplified display.",
    "limits.3": "Changes between years can include classification differences, not only real changes on the ground.",
    "limits.4": "Administrative boundaries come from BIG and are used to aggregate the statistics.",
    "limits.5": "A change in Oil Palm area between years does not by itself show which land was converted. Use the Change between years view (from–to class transitions) for that.",
  },
};

// English class names from the MapBiomas platform legend (Indonesia, col. 5 UI), accessed 2026-11-29:
// https://plataforma.mapbiomas.org/coverage/coverage_lclu?t[regionKey]=indonesia
// Matched by pixel code to the Collection 4 data used here (manifest class codes 3–76). A code that is missing
// from this table keeps its Indonesian manifest label in EN mode.
const classNamesEn = {
  3: "Forest Formation", 5: "Mangrove", 9: "Forest Plantation", 13: "Other Natural Vegetation",
  21: "Other Agriculture", 24: "Urban Area", 25: "Other Non-Vegetation", 30: "Mining Pit", 31: "Aquaculture",
  33: "River, Lake, Ocean", 35: "Oil Palm", 40: "Rice Paddy", 76: "Peat Swamp Forest",
};

export function classLabel(code, manifestLabel) {
  return lang === "en" ? classNamesEn[code] ?? manifestLabel : manifestLabel;
}

// Status labels of the change legend (stable / changed / not comparable), by legend index.
// The Indonesian text comes from the manifest; English is a UI translation of those status words.
const changeLabels = {en: ["Stable", "Changed class", "Not comparable"]};

const STORAGE_KEY = "kle-lang";
let lang = "id";
const listeners = new Set();

export const languages = Object.keys(dictionary);
export const getLanguage = () => lang;
export const numberLocale = () => (lang === "en" ? "en-US" : "id-ID");

export function t(key, ...args) {
  const value = dictionary[lang][key] ?? dictionary.id[key];
  if (value === undefined) {
    console.warn(`Missing UI text: ${key}`);
    return key;
  }
  return typeof value === "function" ? value(...args) : value;
}

export function changeLabel(entry, index) {
  return changeLabels[lang]?.[index] ?? entry.label;
}

// Same rounding as before (maximumFractionDigits 2 unless given); only the locale changes.
export function formatNumber(value, options = {maximumFractionDigits: 2}) {
  return new Intl.NumberFormat(numberLocale(), options).format(value);
}

// Remember a translatable text on an element so a language switch can re-render it.
export function setText(element, key, ...args) {
  element.dataset.i18nDynamic = JSON.stringify([key, ...args]);
  element.textContent = t(key, ...args);
}

export function clearText(element) {
  delete element.dataset.i18nDynamic;
  element.textContent = "";
}

export function translatePage(root = document) {
  for (const element of root.querySelectorAll("[data-i18n]")) element.textContent = t(element.dataset.i18n);
  // HTML strings come only from the dictionary above, never from data or user input.
  for (const element of root.querySelectorAll("[data-i18n-html]")) element.innerHTML = t(element.dataset.i18nHtml);
  for (const element of root.querySelectorAll("[data-i18n-attr]")) {
    for (const pair of element.dataset.i18nAttr.split(";")) {
      const [attribute, key] = pair.split(":");
      element.setAttribute(attribute.trim(), t(key.trim()));
    }
  }
  for (const element of root.querySelectorAll("[data-i18n-dynamic]")) {
    const [key, ...args] = JSON.parse(element.dataset.i18nDynamic);
    element.textContent = t(key, ...args);
  }
  for (const button of root.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
}

export function setLanguage(next, {persist = true} = {}) {
  if (!languages.includes(next)) return;
  const changed = next !== lang;
  lang = next;
  document.documentElement.lang = next;
  translatePage();
  if (persist) {
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable: keep the choice for this page only */ }
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      history.replaceState(history.state, "", url);
    }
  }
  if (changed) for (const listener of listeners) listener(next);
}

export function onLanguageChange(listener) {
  listeners.add(listener);
}

// Priority: ?lang= in the URL, then the saved choice, then Indonesian.
export function initLanguage() {
  let initial = new URL(location.href).searchParams.get("lang");
  if (!languages.includes(initial)) {
    try { initial = localStorage.getItem(STORAGE_KEY); } catch { initial = null; }
  }
  if (!languages.includes(initial)) initial = "id";
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  }
  // The HTML is already Indonesian; only switch the page text when another language is chosen.
  if (initial === "id") {
    document.documentElement.lang = "id";
    for (const button of document.querySelectorAll("[data-lang]")) button.setAttribute("aria-pressed", String(button.dataset.lang === "id"));
    return;
  }
  setLanguage(initial, {persist: false});
}
