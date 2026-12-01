// Decodes yearly rasters, builds class pairs and colours pixels off the main thread.
// Pair code per pixel: 100 * class_before + class_after, 65535 outside the AOI.
const years = new Map();
const pairs = new Map();
let nextHandle = 1;

async function getYear(url, size, validCodes) {
  if (years.has(url)) return years.get(url);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Peta gagal dimuat (HTTP ${response.status}).`);
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
  const values = new Uint8Array(await new Response(stream).arrayBuffer());
  if (values.length !== size) throw new Error("Ukuran raster tahunan salah.");
  const valid = new Uint8Array(256);
  for (const code of validCodes) valid[code] = 1;
  for (let i = 0; i < values.length; i++) {
    if (!valid[values[i]]) throw new Error("Kode raster tahunan tidak dikenal.");
  }
  years.set(url, values);
  while (years.size > 4) years.delete(years.keys().next().value);
  return values;
}

function keep(values) {
  const handle = nextHandle++;
  pairs.set(handle, values);
  while (pairs.size > 3) pairs.delete(pairs.keys().next().value);
  return handle;
}

async function pair({before, after, size, validCodes}) {
  const a = await getYear(before, size, validCodes);
  const b = before === after ? a : await getYear(after, size, validCodes);
  const values = new Uint16Array(size);
  for (let i = 0; i < size; i++) {
    if ((a[i] === 255) !== (b[i] === 255)) throw new Error("Cakupan raster tahunan berbeda.");
    values[i] = a[i] === 255 ? 65535 : 100 * a[i] + b[i];
  }
  return {handle: keep(values)};
}

function paint({handle, width, height, colors}) {
  const values = pairs.get(handle);
  if (!values) throw new Error("Pasangan raster tidak tersedia.");
  const palette = new Uint32Array(65536);
  const paletteBytes = new Uint8Array(palette.buffer);
  for (const [code, hex] of colors) {
    const color = Number.parseInt(hex.slice(1), 16);
    paletteBytes.set([color >> 16, (color >> 8) & 255, color & 255, 255], code * 4);
  }
  const rgba = new Uint32Array(width * height);
  for (let i = 0; i < rgba.length; i++) rgba[i] = palette[values[i]];
  const image = new ImageData(new Uint8ClampedArray(rgba.buffer), width, height);
  if (typeof OffscreenCanvas === "function") {
    const canvas = new OffscreenCanvas(width, height);
    canvas.getContext("2d").putImageData(image, 0, 0);
    const bitmap = canvas.transferToImageBitmap();
    return [{bitmap}, [bitmap]];
  }
  return [{buffer: rgba.buffer}, [rgba.buffer]];
}

self.onmessage = async ({data}) => {
  const {id, type} = data;
  try {
    if (type === "pair") self.postMessage({id, ...await pair(data)});
    else if (type === "register") self.postMessage({id, handle: keep(new Uint16Array(data.buffer))});
    else if (type === "paint") {
      const [result, transfer] = paint(data);
      self.postMessage({id, ...result}, transfer);
    } else throw new Error(`Perintah tidak dikenal: ${type}`);
  } catch (error) {
    self.postMessage({id, error: error.message});
  }
};
