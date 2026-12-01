import {formatNumber} from "./i18n.mjs?v=perf-7";

export function areaUnit(unit = "km2") {
  return unit === "ha" ? {label: "ha", divisor: 1} : {label: "km²", divisor: 100};
}

export function formatArea(value, unit = "km2") {
  const {label, divisor} = areaUnit(unit);
  return `${formatNumber(value / divisor)} ${label}`;
}
