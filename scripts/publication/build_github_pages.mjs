import {cp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';

const root = fileURLToPath(new URL('../../', import.meta.url));
const web = path.join(root, 'web');
const out = path.join(root, 'dist/pages');
const dataRoot = path.join(web, 'public/data/r2');
const manifest = JSON.parse(await readFile(path.join(dataRoot, 'manifest.json'), 'utf8'));
if (manifest.release !== 'R2' || manifest.years.length !== 15 || manifest.region_index.length !== 62) {
  throw new Error('Paket R2 belum lengkap.');
}
// Include only referenced display data, never local credentials or original rasters.
const referenced = new Set([
  ...Object.values(manifest.boundaries).map(item => item.path),
  ...Object.values(manifest.raster.year_paths),
  ...manifest.region_index.map(item => item.stats),
  ...manifest.region_index.filter(item => item.pairs).map(item => item.pairs),
]);
// Start from an empty folder so files from earlier builds (old stats/, backups) are never published.
await rm(out, {recursive: true, force: true});
await mkdir(out, {recursive: true});
for (const entry of await readdir(web, {withFileTypes: true})) {
  if (entry.isFile() && /\.(html|mjs|css|svg)$/.test(entry.name)) {
    const content = await readFile(path.join(web, entry.name), 'utf8');
    await writeFile(path.join(out, entry.name), content.trimEnd() + '\n');
  } else if (entry.isFile() && /\.(png|ico)$/.test(entry.name)) {
    await cp(path.join(web, entry.name), path.join(out, entry.name));
  }
}
await cp(path.join(web, 'public/context'), path.join(out, 'public/context'), {recursive: true, filter: source => !source.includes('.before_')});
let bytes = 0;
for (const relative of referenced) {
  const source = path.resolve(dataRoot, relative);
  if (!source.startsWith(dataRoot + path.sep)) throw new Error('Jalur di luar paket R2.');
  const buffer = await readFile(source);
  bytes += buffer.length;
  if (relative.endsWith('.gz')) {
    const pixels = gunzipSync(buffer);
    const [width, height] = manifest.raster.dimensions;
    if (pixels.length !== width * height) throw new Error(`Ukuran raster salah: ${relative}`);
    const codes = new Set([0, 255, ...manifest.class_order]);
    for (const value of pixels) if (!codes.has(value)) throw new Error(`Kode raster salah: ${relative}`);
  } else {
    const value = JSON.parse(buffer.toString('utf8'));
    const region = manifest.region_index.find(item => item.stats === relative || item.pairs === relative);
    if (region && value.region_id !== region.region_id) throw new Error(`ID statistik salah: ${relative}`);
  }
  const target = path.join(out, 'public/data/r2', relative);
  await mkdir(path.dirname(target), {recursive: true});
  await writeFile(target, buffer);
}
await writeFile(path.join(out, 'public/data/r2/manifest.json'), JSON.stringify({...manifest,
  publication_status: 'Public exploratory dashboard; source-version, accuracy and boundary-distribution limitations remain documented in the data panel.',
}) + '\n');
await writeFile(path.join(out, '.nojekyll'), '');
await writeFile(path.join(out, 'SOURCE.md'),
  '# Kalimantan Land Cover Explorer\n\n' +
  'Dashboard R2: dibuat dari main dengan scripts/publication/build_github_pages.mjs.\n\n' +
  'Kode: https://github.com/adityarahman7/Kalimantan_Land_Cover_Explorer\n\n' +
  'Tutupan lahan: MapBiomas Indonesia (CC-BY-SA menurut penyedia; versi aset dan akurasi belum terkonfirmasi). ' +
  'Batas: BIG, disederhanakan; kelengkapan dan ketentuan distribusi belum terverifikasi. ' +
  'Basemap: Natural Earth, public domain. Rincian sumber tersedia di panel Tentang data.\n');
// Preloaded first-view files must exist in the output, and the default region's statistics path must match
// the manifest, so a data rebuild with a new hash cannot silently break the preload.
const page = await readFile(path.join(out, 'index.html'), 'utf8');
const preloads = [...page.matchAll(/<link\b[^>]*\brel="preload"[^>]*>/g)]
  .map(([tag]) => tag.match(/\bhref="([^"]+)"/)?.[1]).filter(Boolean)
  .map(href => path.posix.normalize(href.replace(/^\.\//, '')));
for (const href of preloads) {
  try {
    await readFile(path.join(out, href));
  } catch {
    throw new Error(`Preload di index.html merujuk file yang tidak ada di dist/pages: ${href}`);
  }
}
const defaultRegion = manifest.region_index.find(item => item.region_id === manifest.default_region_id);
const defaultStats = path.posix.join('public/data/r2', defaultRegion.stats);
for (const required of ['public/data/r2/manifest.json', defaultStats]) {
  if (!preloads.includes(required)) {
    throw new Error(`index.html harus mem-preload ${required} (statistik wilayah default dari manifest). Preload saat ini: ${preloads.join(', ') || 'tidak ada'}`);
  }
}
console.log(JSON.stringify({output: out, dataFiles: referenced.size + 1, dataBytes: bytes,
  years: manifest.years.length, regions: manifest.region_index.length}));
