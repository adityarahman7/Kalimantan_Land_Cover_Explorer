import {rasterCall} from "./raster-client.mjs?v=perf-3";

export async function loadR2(manifestUrl, preloaded) {
  const location = new URL(manifestUrl, globalThis.location?.href);
  async function json(path) {
    const response = await fetch(new URL(path, location));
    if (!response.ok) throw new Error(`Data R2 gagal dimuat (HTTP ${response.status}).`);
    return response.json();
  }
  const manifest = preloaded ?? await json(location);
  if (manifest.schema_version !== 1 || manifest.release !== "R2" || manifest.years.length !== 15) {
    throw new Error("Kontrak manifest R2 tidak didukung.");
  }
  const index = new Map(manifest.region_index.map(region => [region.region_id, region]));
  const validCodes = [0, 255, ...manifest.class_order];
  const yearUrl = year => {
    if (!Object.hasOwn(manifest.raster.year_paths, year)) throw new RangeError("Tahun tidak tersedia.");
    return new URL(manifest.raster.year_paths[year], location).href;
  };
  return {
    manifest,
    async getStats(regionId) {
      const region = index.get(regionId);
      if (!region) throw new RangeError("Wilayah tidak tersedia.");
      const stats = await json(region.stats);
      if (stats.region_id !== regionId) throw new Error("ID statistik berbeda dari manifest.");
      return stats;
    },
    // Year-pair matrices live in a separate file when the package is split; older packages embed them.
    async getPairs(regionId) {
      const region = index.get(regionId);
      if (!region) throw new RangeError("Wilayah tidak tersedia.");
      if (!region.pairs) return (await this.getStats(regionId)).pairs;
      const value = await json(region.pairs);
      if (value.region_id !== regionId) throw new Error("ID pasangan tahun berbeda dari manifest.");
      return value.pairs;
    },
    async getBoundaries(level) {
      if (!Object.hasOwn(manifest.boundaries, level)) throw new RangeError("Tingkat wilayah tidak tersedia.");
      return json(manifest.boundaries[level].path);
    },
    async getRasterPair(before, after) {
      if (before > after) throw new RangeError("Tahun awal harus lebih kecil dari tahun akhir.");
      // Decoding, validation and pairing run in the raster worker; the result stays there.
      const [width, height] = manifest.raster.dimensions;
      const {handle} = await rasterCall({type: "pair", before: yearUrl(before), after: yearUrl(after),
        size: width * height, validCodes});
      return {handle, byteLength: width * height * 2};
    },
  };
}
