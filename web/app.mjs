import {loadExplorer} from "./explorer-data.mjs?v=perf-3";
import {renderTrend} from "./trend-chart.mjs?v=perf-7";
import {createMap} from "./raster-map.mjs?v=perf-3";
import {areaUnit, formatArea} from "./area-units.mjs?v=perf-7";
import {changeLabel, classLabel, clearText, formatNumber, initLanguage, onLanguageChange, setText, t} from "./i18n.mjs?v=perf-7";

const $ = id => document.getElementById(id);
const ha = area => formatArea(area, $("area-unit").value);
const percent = (area, total) => total > 0 ? `${formatNumber(100 * area / total)}%` : "—";
const invalidColor = "#747b86";
const highlight = "#a22677";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function addOptions(id, options) {
  $(id).replaceChildren(...options.map(([value, label]) => new Option(label, value)));
}

function showRetry(id, messageKey, retry) {
  const message = element("span");
  setText(message, messageKey);
  const button = element("button");
  button.dataset.i18n = "retry";
  button.textContent = t("retry");
  button.addEventListener("click", retry);
  delete $(id).dataset.i18nDynamic;
  $(id).replaceChildren(message, document.createTextNode(" "), button);
}

function swatch(color) {
  const mark = element("span", undefined, "swatch");
  mark.style.backgroundColor = color;
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

async function initialize() {
  setText($("startup"), "startup");
  try {
    const data = await loadExplorer();
    const {manifest} = data;
    // District outlines load only when a district can be chosen; AOI and provinces draw the first view.
    const loadLevels = levels => Promise.all(levels.map(level => data.getBoundaries(level).then(({features}) =>
      features.map(({geometry, properties}) => ({level, geometry, id: properties[manifest.boundaries[level].id_field]})))))
      .then(groups => groups.flat());
    const initialLevels = Object.keys(manifest.boundaries).filter(level => level !== "district");
    let mapPromise;
    const mapReady = () => mapPromise ??= loadLevels(initialLevels)
      .then(boundaries => createMap($("map"), manifest.raster, null, boundaries))
      .catch(error => { mapPromise = undefined; throw error; });
    mapReady().catch(() => {});
    let districts;
    const loadDistricts = () => {
      if (!Object.hasOwn(manifest.boundaries, "district")) return mapReady();
      districts ??= Promise.all([mapReady(), loadLevels(["district"])])
        .then(([map, boundaries]) => { map.addBoundaries(boundaries); return map; })
        .catch(error => { districts = undefined; throw error; });
      return districts;
    };
    let basemapRequested = false;
    const loadBasemap = map => {
      if (basemapRequested) return;
      basemapRequested = true;
      fetch(new URL("./public/context/regional-land.geojson", import.meta.url))
        .then(response => { if (!response.ok) throw new Error("Basemap tidak tersedia"); return response.json(); })
        .then(context => { map.setBasemap(context); setText($("basemap-status"), "basemap.ok"); })
        .catch(() => { setText($("basemap-status"), "basemap.fail"); });
    };
    connect(data, {mapReady, loadDistricts, loadBasemap});
    $("startup").hidden = true;
  } catch (error) {
    // The layout shell is visible from the first paint; hide it when the data package cannot load.
    $("filters").hidden = true;
    $("explorer").hidden = true;
    console.error(error);
    showRetry("startup", "startup.fail", initialize);
  }
}

function connect(data, {mapReady, loadDistricts, loadBasemap}) {
  let map;
  const {manifest} = data;
  setText($("data-release"), manifest.release === "R1" ? "release.r1" : "release.r2");
  $("data-availability").hidden = manifest.release !== "R1";
  if (manifest.release === "R1") setText($("trend-scope"), "trend.scope.r1");
  else clearText($("trend-scope"));
  // Region names stay as in the manifest; class names use classLabel() (English by pixel code in EN mode).
  const classes = manifest.class_order.map(code => manifest.classes.find(item => item.code === code));
  const nameOf = item => classLabel(item.code, item.label);
  const classByCode = new Map(classes.map(item => [item.code, item]));
  const regionById = new Map(manifest.region_index.map(region => [region.region_id, region]));
  const provinces = manifest.region_index.filter(region => region.region_level === "province");
  const districts = manifest.region_index.filter(region => region.region_level === "district");
  const classOptions = () => [["", t("class.all")], ...classes.map(item => [item.code, nameOf(item)])];
  const statsCache = new Map();
  const pairsCache = new Map();
  let request = 0;
  let regionId;
  let mapRegionId;
  let activeStats;
  let paletteKey;
  let activeRegion;
  let pixelsReady = false;
  addOptions("province", [["", t("province.all")], ...provinces.map(r => [r.region_id, r.region_name])]);
  addOptions("district", [["", t("district.all")]]);
  addOptions("year", manifest.years.map(year => [year, year]));
  addOptions("from", classOptions());
  addOptions("to", classOptions());
  $("year").value = manifest.default_year;
  addOptions("year-from", manifest.years.slice(0, -1).map(year => [year, year]));
  $("year-from").value = "2010";
  function updateEndYears() {
    const previous = Number($("year-to").value) || 2024;
    const available = manifest.years.filter(year => year > Number($("year-from").value));
    addOptions("year-to", available.map(year => [year, year]));
    $("year-to").value = available.includes(previous) ? previous : available[0];
  }
  updateEndYears();
  addOptions("chart-class", classes.map(item => [item.code, nameOf(item)]));
  $("chart-class").value = "35";
  setText($("district-hint"), "district.hint.none");
  $("metadata").hidden = false;
  $("filters").hidden = false;
  $("explorer").hidden = false;
  $("explorer").removeAttribute("aria-busy");

  // Returns the pending map paint (if a new colouring was requested) so callers can wait for it.
  function refresh() {
    let painting;
    const annual = $("mode").value === "annual";
    const year = Number($("year").value);
    const from = Number($("from").value);
    const to = Number($("to").value);
    const filtered = !annual && Boolean(from || to);
    const matches = (before, after) => before && after && (!from || before === from) && (!to || after === to);
    const filterTitle = `${classByCode.has(from) ? nameOf(classByCode.get(from)) : t("class.all")} → ${classByCode.has(to) ? nameOf(classByCode.get(to)) : t("class.all")}`;
    const first = Number($("year-from").value), last = Number($("year-to").value);
    const modeLabel = annual ? t("modeLabel.annual", year) : t("modeLabel.change", first, last);
    const region = regionById.get(regionId);
    const invalid = {label: t("invalid"), color: invalidColor};
    $("annual-controls").hidden = !annual;
    $("transition-controls").hidden = annual;
    setText($("mode-help"), annual ? "mode.help.annual" : "mode.help.change");
    $("year-prev").disabled = year === manifest.years[0];
    $("year-next").disabled = year === manifest.years.at(-1);
    $("map-title").textContent = region.region_name;
    $("map-mode").textContent = modeLabel;
    $("stats-title").textContent = `${modeLabel} · ${region.region_name}`;
    $("selection-caption").textContent = region.region_name;
    $("map").setAttribute("aria-label", t("map.aria", modeLabel, region.region_name, filtered ? filterTitle : ""));

    const change = manifest.change_legend.map((entry, index) => ({...entry, label: changeLabel(entry, index)}));
    const filterLegend = [{label: filterTitle, color: highlight}, {label: t("legend.otherTransitions"), color: "#b8c8bb"}, change[2]];
    const legend = annual ? [...classes.map(item => ({...item, label: nameOf(item)})), invalid] : filtered ? filterLegend : change;
    $("legend").replaceChildren(...legend.map(({label, color}) => {
      const item = element("li", label);
      item.prepend(swatch(color));
      return item;
    }));
    const key = annual ? String(year) : `${first}/${last}/${from}/${to}`;
    if (activeStats && pixelsReady && key !== paletteKey) {
      const colors = [];
      const codes = [manifest.raster.invalid_class, ...manifest.class_order];
      for (const before of codes) {
        for (const after of codes) {
          let color;
          if (annual) color = (classByCode.get(before) ?? invalid).color;
          else if (!before || !after) color = change[2].color;
          else if (filtered) color = matches(before, after) ? highlight : filterLegend[1].color;
          else color = change[Number(before !== after)].color;
          colors.push([100 * before + after, color]);
        }
      }
      painting = map.paint(colors);
      paletteKey = key;
    }

    $("cards").replaceChildren();
    $("insight").hidden = true;
    $("rows").replaceChildren();
    $("composition-bars").replaceChildren();
    clearText($("chart-note"));
    $("stats-table").hidden = true;
    if (!activeStats) return painting;
    const {summary, annual_area_ha: areas, transition_area_ha: matrix} = activeStats;
    const total = annual ? summary[`valid_${year}_ha`] : summary.valid_common_ha;
    const list = [];
    const cards = annual
      ? [[t("card.aoi"), ha(summary.aoi_ha)], [t("card.valid", year), ha(total)]]
      : [[t("card.validCommon"), ha(total)], [t("card.notComparable"), ha(summary.not_comparable_ha)]];
    if (annual) {
      classes.forEach((item, index) => list.push([`${nameOf(item)} (${item.code})`, areas[year][index], item.color]));
    } else if (filtered) {
      let area = 0;
      classes.forEach((a, row) => classes.forEach((b, col) => {
        if (matches(a.code, b.code)) area += matrix[row][col];
      }));
      cards.unshift([t("card.selectedArea"), ha(area)], [t("card.selectedShare"), percent(area, total)]);
      list.push([filterTitle, area, highlight]);
      if (total > 0 && area === 0) setText($("stats-status"), "status.noPixels");
    } else {
      cards.unshift([t("card.changedArea"), ha(summary.changed_ha)], [t("card.changedShare"), percent(summary.changed_ha, total)]);
      list.push([change[0].label, summary.stable_ha, change[0].color], [change[1].label, summary.changed_ha, change[1].color],
        [change[2].label, summary.not_comparable_ha, change[2].color, true]);
    }
    if (!total) setText($("stats-status"), "status.noValid");
    if (annual) setText($("chart-note"), "note.annual", year);
    else setText($("chart-note"), "note.change");
    $("composition-title").textContent = t(annual ? "composition.title.annual" : filtered ? "composition.title.filtered" : "composition.title.change");
    const dominant = annual ? list.reduce((largest, item) => item[1] > largest[1] ? item : largest, list[0]) : null;
    $("insight").textContent = annual
      ? t("insight.annual", dominant[0].replace(/ \(\d+\)$/, ""), percent(dominant[1], total), year)
      : filtered ? t("insight.filtered", filterTitle, percent(list[0][1], total))
      : t("insight.change", percent(summary.changed_ha, total), first, last);
    $("insight").hidden = false;
    $("table-label").textContent = t(annual ? "table.class" : filtered ? "table.transition" : "table.status");
    // Shares use one common denominator; excluded records have no percentage.
    list.sort((a, b) => Number(Boolean(a[3])) - Number(Boolean(b[3])) || b[1] - a[1]);
    const unit = areaUnit($("area-unit").value);
    $("area-column").textContent = t("table.area", unit.label);
    $("composition-bars").replaceChildren(...list.filter(([, area, , excluded]) => area > 0 && !excluded).map(([label, area, color]) => {
      const segment = element("span");
      segment.style.width = total > 0 ? `${100 * area / total}%` : "0%";
      segment.style.backgroundColor = color;
      segment.title = `${label}: ${percent(area, total)}`;
      return segment;
    }));
    $("cards").replaceChildren(...cards.map(([label, value]) => {
      const card = element("div", undefined, "card");
      const strong = element("strong");
      const match = value.match(/^(.*) (km²|ha)$/);
      if (match) strong.append(document.createTextNode(match[1]), element("span", ` ${match[2]}`, "value-unit"));
      else strong.textContent = value;
      card.append(element("p", label), strong);
      return card;
    }));
    $("rows").replaceChildren(...list.map(([label, area, color, excluded]) => {
      const row = element("tr");
      row.dataset.areaHa = area;
      const name = element("td", label);
      name.prepend(swatch(color));
      if (!excluded && total > 0) {
        name.className = "area-cell";
        name.style.setProperty("--area-share", `${100 * area / total}%`);
        name.style.setProperty("--area-color", color);
      }
      const areaCell = element("td", formatNumber(area / unit.divisor));
      areaCell.dataset.unit = unit.label;
      row.append(name, areaCell, element("td", excluded ? "—" : percent(area, total)));
      return row;
    }));
    $("stats-table").hidden = false;
    return painting;
  }

  async function selectRegion() {
    const id = $("district").value || $("province").value || manifest.default_region_id;
    const annual = $("mode").value === "annual";
    const before = Number(annual ? $("year").value : $("year-from").value);
    const after = Number(annual ? $("year").value : $("year-to").value);
    const token = ++request;
    const changedRegion = mapRegionId !== id;
    regionId = id;
    activeStats = null;
    activeRegion = null;
    pixelsReady = false;
    setText($("stats-status"), "status.loading");
    $("map").style.visibility = "hidden";
    $("trend-chart").replaceChildren();
    $("trend-rows").replaceChildren();
    refresh();
    // Start the map download now, but show statistics as soon as they arrive.
    const level = regionById.get(id)?.region_level;
    const mapLoad = Promise.all([level === "district" ? loadDistricts() : mapReady(), data.getRasterPair(before, after)]);
    mapLoad.catch(() => {});
    try {
      const [stats, pairs] = await Promise.all([statsCache.get(id) ?? data.getStats(id),
        annual ? null : pairsCache.get(id) ?? data.getPairs(id)]);
      if (token !== request) return;
      statsCache.set(id, stats);
      if (pairs) pairsCache.set(id, pairs);
      activeRegion = stats;
      const paired = annual ? null : pairs[`${before}_${after}`];
      if (!annual && !paired) throw new Error("Statistik pasangan tahun tidak tersedia.");
      activeStats = {
        ...stats,
        summary: annual ? {...stats.summary, [`valid_${before}_ha`]: stats.annual_valid_ha[before]} : paired.summary,
        transition_area_ha: paired?.transition_area_ha,
      };
      setText($("stats-status"), "status.loadingMap");
      refresh();
      drawTrend();
      const [readyMap, pixels] = await mapLoad;
      if (token !== request) return;
      map = readyMap;
      map.setPairs(pixels);
      pixelsReady = true;
      if (changedRegion) {
        map.selectRegion(id);
        mapRegionId = id;
      }
      paletteKey = null;
      clearText($("stats-status"));
      await refresh();
      if (token !== request) return;
      $("map").style.visibility = "visible";
      loadBasemap(map);
    } catch (error) {
      if (token !== request) return;
      activeStats = null;
      activeRegion = null;
      pixelsReady = false;
      $("map").style.visibility = "hidden";
      $("trend-chart").replaceChildren();
      $("trend-rows").replaceChildren();
      refresh();
      console.error(error);
      showRetry("stats-status", "status.failed", selectRegion);
    }
  }

  function drawTrend() {
    renderTrend($("trend-chart"), $("trend-rows"), manifest, activeRegion,
      Number($("chart-class").value), $("mode").value === "annual" ? Number($("year").value)
        : [Number($("year-from").value), Number($("year-to").value)], year => {
        $("year").value = year;
        $("mode").value = "annual";
        selectRegion();
      }, $("area-unit").value);
  }

  // Switching language re-renders text, table, legend and chart from data already in memory.
  onLanguageChange(() => {
    for (const id of ["province", "district", "from", "to"]) {
      const option = $(id).querySelector('option[value=""]');
      if (option) option.textContent = t(id === "province" ? "province.all" : id === "district" ? "district.all" : "class.all");
    }
    for (const id of ["from", "to", "chart-class"]) {
      for (const option of $(id).options) {
        const item = classByCode.get(Number(option.value));
        if (item) option.textContent = nameOf(item);
      }
    }
    refresh();
    if (activeRegion) drawTrend();
  });

  $("province").addEventListener("change", () => {
    const province = $("province").value;
    addOptions("district", [["", t("district.all")],
      ...districts.filter(r => r.province_id === province).map(r => [r.region_id, r.region_name])]);
    $("district").disabled = !province;
    setText($("district-hint"), province ? "district.hint.some" : "district.hint.none");
    if (province) loadDistricts().catch(() => {});
    selectRegion();
  });
  $("district").addEventListener("change", selectRegion);
  for (const id of ["mode", "year", "from", "to", "year-from", "year-to"]) {
    $(id).addEventListener("change", () => {
      if (id === "year-from") updateEndYears();
      selectRegion();
    });
  }
  $("chart-class").addEventListener("change", drawTrend);
  $("area-unit").addEventListener("change", () => { refresh(); drawTrend(); });
  let chartWidth = 0;
  new ResizeObserver(entries => {
    const nextWidth = Math.round(entries[0].contentRect.width);
    if (nextWidth !== chartWidth) {
      chartWidth = nextWidth;
      if (activeRegion) drawTrend();
    }
  }).observe($("trend-chart"));
  for (const [id, step] of [["year-prev", -1], ["year-next", 1]]) {
    $(id).addEventListener("click", () => {
      const next = manifest.years[manifest.years.indexOf(Number($("year").value)) + step];
      if (next === undefined) return;
      $("year").value = next;
      selectRegion();
    });
  }
  $("fit").addEventListener("click", () => map?.fit());
  $("reset").addEventListener("click", () => {
    $("province").value = "";
    addOptions("district", [["", t("district.all")]]);
    $("district").disabled = true;
    setText($("district-hint"), "district.hint.none");
    $("mode").value = "annual";
    $("year").value = manifest.default_year;
    $("year-from").value = manifest.years[0];
    updateEndYears();
    $("year-to").value = manifest.years.at(-1);
    $("from").value = "";
    $("to").value = "";
    $("chart-class").value = "35";
    selectRegion();
    map?.fit();
  });
  $("zoom-in").addEventListener("click", () => map?.zoom(1.3));
  $("zoom-out").addEventListener("click", () => map?.zoom(1 / 1.3));
  selectRegion();
}

initLanguage();
initialize();
// Floating popups: the methods panel (opened by the header button) and the footer popovers.
// Inline disclosures (legend, composition table, chart data) are page sections, not popups.
// Each popup lists the elements that toggle it; focus returns to `focus` when Escape closes it.
const popups = [
  {panel: $("metadata"), toggles: [$("about-link")], focus: $("about-link")},
  ...[...document.querySelectorAll(".footer-popover")].map(panel => ({panel, toggles: [], focus: panel.querySelector("summary")})),
];
$("about-link").addEventListener("click", () => { $("metadata").open = !$("metadata").open; });
$("metadata").addEventListener("toggle", () => $("about-link").setAttribute("aria-expanded", String($("metadata").open)));
// One shared listener: a press outside an open popup and outside its toggles closes it. The press is not
// cancelled, so whatever was pressed (map, buttons, selects) still works; focus is not moved.
document.addEventListener("pointerdown", event => {
  for (const {panel, toggles} of popups) {
    if (panel.open && !panel.contains(event.target) && !toggles.some(toggle => toggle.contains(event.target))) panel.open = false;
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  for (const {panel, focus} of popups) {
    if (!panel.open) continue;
    panel.open = false;
    focus.focus();
  }
});
for (const {panel} of popups.slice(1)) {
  panel.addEventListener("toggle", () => {
    if (!panel.open) return;
    for (const {panel: other} of popups.slice(1)) if (other !== panel) other.open = false;
  });
}

