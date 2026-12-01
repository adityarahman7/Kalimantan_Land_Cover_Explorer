// One shared worker for raster decoding and painting.
let worker;
let sequence = 0;
const pending = new Map();

export function rasterCall(message, transfer = []) {
  if (!worker) {
    worker = new Worker(new URL("./raster-worker.mjs?v=perf-3", import.meta.url), {type: "module"});
    worker.onmessage = ({data}) => {
      const request = pending.get(data.id);
      if (!request) return;
      pending.delete(data.id);
      if (data.error) request.reject(new Error(data.error));
      else request.resolve(data);
    };
    worker.onerror = event => {
      event.preventDefault();
      for (const request of pending.values()) request.reject(new Error("Pemroses peta gagal dimuat."));
      pending.clear();
      worker = undefined;
    };
  }
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, {resolve, reject});
    worker.postMessage({...message, id}, transfer);
  });
}
