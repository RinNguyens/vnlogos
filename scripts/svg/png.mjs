// Pack the PNGs in logos/ smaller without changing a pixel.
//
//   pnpm --dir scripts/svg install
//   pnpm --dir scripts/svg png                 packs logos/brands and logos/banks, in place
//   pnpm --dir scripts/svg png --check         fails if a file is left to pack
//   node scripts/svg/png.mjs logos/brands/gs25.png …   only these files (pack, or --check)
//
// A PNG holds the same picture in many ways. Each file is written with the plainest colour type that
// holds it (a palette up to 256 colours, grey, RGB, then RGBA) and with each row filter, and the
// smallest is kept. It is then read back: a file is written only if all of its RGBA values, those
// under clear pixels too, are the ones it had. packed.json records each file's hash once it is done,
// so the next run and --check only look at files that changed.
// The sRGB and gAMA chunks stay, as they say how the colours are meant; editor data (eXIf, pHYs, text)
// goes. A file with a colour profile, 16 bits a channel or an animation is left alone.
// Savings under 2 % or 256 bytes are skipped, so another zlib doesn't rewrite hundreds of files.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { availableParallelism } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { constants, crc32, deflateSync } from "node:zlib";
import { PNG } from "pngjs";

const self = fileURLToPath(import.meta.url), root = resolve(dirname(self), "../..");
const MIN_GAIN = 256, MIN_RATIO = 0.02;
const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const KEEP = ["sRGB", "gAMA"], LEAVE = ["iCCP", "cICP", "cHRM", "acTL"];

function chunksOf(png) {
  const out = [];
  for (let i = 8; i < png.length; ) {
    const n = png.readUInt32BE(i);
    out.push({ type: png.toString("latin1", i + 4, i + 8), data: png.subarray(i + 8, i + 8 + n) });
    i += 12 + n;
  }
  return out;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]), out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
}

/** The plainest way to hold these pixels: { type, depth, bpp, stride, raw, extra }. */
function plain(px, w, h) {
  const v = new Uint32Array(px.buffer, px.byteOffset, w * h), count = new Map();
  let opaque = true, grey = true;
  for (let i = 0; i < v.length; i++) {
    if (count.size <= 256) count.set(v[i], (count.get(v[i]) ?? 0) + 1);
    if (px[i * 4 + 3] !== 255) opaque = false;
    if (px[i * 4] !== px[i * 4 + 1] || px[i * 4] !== px[i * 4 + 2]) grey = false;
  }
  const pick = (type, at) => {
    const n = at.length, raw = Buffer.alloc(w * h * n);
    for (let i = 0; i < w * h; i++) for (let k = 0; k < n; k++) raw[i * n + k] = px[i * 4 + at[k]];
    return { type, depth: 8, bpp: n, stride: w * n, raw, extra: [] };
  };
  const forms = [opaque ? (grey ? pick(0, [0]) : pick(2, [0, 1, 2])) : grey ? pick(4, [0, 3]) : pick(6, [0, 1, 2, 3])];
  if (count.size <= 256) {
    const rgba = (c) => { const b = Buffer.alloc(4); new Uint32Array(b.buffer, b.byteOffset, 1)[0] = c; return b; };
    // Colours that are not solid first, so the alpha list stays short; then from dark to light.
    const colours = [...count.keys()].map(rgba).sort((a, b) => (a[3] === 255) - (b[3] === 255) || a[0] * 3 + a[1] * 6 + a[2] - (b[0] * 3 + b[1] * 6 + b[2]) || a.compare(b));
    const at = new Map(colours.map((c, i) => [c.readUInt32BE(0), i]));
    const depth = colours.length <= 2 ? 1 : colours.length <= 4 ? 2 : colours.length <= 16 ? 4 : 8;
    const stride = Math.ceil((w * depth) / 8), raw = Buffer.alloc(stride * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw[y * stride + ((x * depth) >> 3)] |= at.get(px.readUInt32BE((y * w + x) * 4)) << (8 - depth - ((x * depth) & 7));
    const alpha = colours.filter((c) => c[3] !== 255).map((c) => c[3]);
    forms.push({ type: 3, depth, bpp: 1, stride, raw, extra: [chunk("PLTE", Buffer.concat(colours.map((c) => c.subarray(0, 3)))), ...(alpha.length ? [chunk("tRNS", Buffer.from(alpha))] : [])] });
  }
  return forms;
}

/** The rows of a form under each filter, and one with the filter of the smallest sum per row. */
function filtered({ raw, stride, bpp }, h) {
  const all = Array.from({ length: 6 }, () => Buffer.alloc((stride + 1) * h));
  for (let y = 0; y < h; y++) {
    const at = y * (stride + 1), sums = [0, 0, 0, 0, 0];
    for (let f = 0; f < 5; f++) all[f][at] = f;
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x, v = raw[i];
      const a = x >= bpp ? raw[i - bpp] : 0, b = y ? raw[i - stride] : 0, c = x >= bpp && y ? raw[i - stride - bpp] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const by = [v, v - a, v - b, v - ((a + b) >> 1), v - (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)];
      for (let f = 0; f < 5; f++) { const d = by[f] & 255; all[f][at + 1 + x] = d; sums[f] += d < 128 ? d : 256 - d; }
    }
    const best = sums.indexOf(Math.min(...sums));
    all[best].copy(all[5], at, at, at + stride + 1);
  }
  return all;
}

/** The file packed, or null when it is left alone. */
export function pack(file) {
  const chunks = chunksOf(file), head = chunks[0].data;
  if (head[8] === 16 || chunks.some((c) => LEAVE.includes(c.type))) return null;
  const { width: w, height: h, data } = PNG.sync.read(file), px = Buffer.from(data);
  // A quick pass ranks the ways to hold it; only the two best are packed as far as zlib goes.
  const ways = plain(px, w, h).flatMap((form) => {
    const extra = form.extra.reduce((n, b) => n + b.length, 0);
    return filtered(form, h).map((rows) => ({ form, rows, extra, size: deflateSync(rows, { level: 4, memLevel: 9 }).length + extra }));
  }).sort((a, b) => a.size - b.size).slice(0, 2);
  let best = null;
  for (const { form, rows, extra } of ways) for (const strategy of [constants.Z_DEFAULT_STRATEGY, constants.Z_FILTERED]) {
    const idat = deflateSync(rows, { level: 9, memLevel: 9, strategy }), size = idat.length + extra;
    if (!best || size < best.size) best = { size, form, idat };
  }
  const ihdr = Buffer.from(head);
  ihdr[8] = best.form.depth; ihdr[9] = best.form.type; ihdr[12] = 0;
  const out = Buffer.concat([SIGNATURE, chunk("IHDR", ihdr), ...chunks.filter((c) => KEEP.includes(c.type)).map((c) => chunk(c.type, c.data)), ...best.form.extra, chunk("IDAT", best.idat), chunk("IEND", Buffer.alloc(0))]);
  const back = PNG.sync.read(out);
  if (back.width !== w || back.height !== h || !px.equals(back.data)) throw new Error("the packed file does not read back the same");
  return out;
}

if (!isMainThread) {
  parentPort.on("message", (file) => {
    const a = readFileSync(file), b = pack(a);
    const gain = b ? a.length - b.length : 0;
    parentPort.postMessage({ file, a, b: gain >= MIN_GAIN && gain / a.length >= MIN_RATIO ? b : null });
  });
} else {
  const args = process.argv.slice(2), check = args.includes("--check");
  const only = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));
  const todo = only.length ? only : ["banks", "brands"].flatMap((k) => readdirSync(join(root, "logos", k)).filter((f) => f.endsWith(".png")).sort().map((f) => join(root, "logos", k, f)));
  const hash = (b) => createHash("sha256").update(b).digest("hex").slice(0, 16), name = (f) => relative(root, f);
  const packedPath = join(dirname(self), "packed.json");
  const packed = existsSync(packedPath) ? JSON.parse(readFileSync(packedPath, "utf8")) : {};
  const done = [], queue = todo.filter((f) => packed[name(f)] !== hash(readFileSync(f)));
  await Promise.all(Array.from({ length: Math.min(queue.length, Math.max(1, availableParallelism() - 2), 8) }, () => new Promise((ok, fail) => {
    const worker = new Worker(self);
    const next = () => { const f = queue.shift(); if (f) worker.postMessage(f); else { worker.terminate(); ok(); } };
    worker.on("message", (r) => { if (r.b) done.push(r); next(); });
    worker.on("error", fail);
    next();
  })));
  const sum = (k) => done.reduce((n, r) => n + r[k].length, 0), kb = (n) => `${Math.round(n / 1000)} KB`;
  if (check) {
    for (const r of done) console.error(`${name(r.file)}: ${kb(r.a.length)}, packs to ${kb(r.b.length)}, run pnpm --dir scripts/svg png`);
    if (done.length) process.exit(1);
  } else {
    // As svg.mjs does: the picture is the same, so the old file is not out of date and not "redrawn".
    const blob = (b) => createHash("sha1").update(`blob ${b.length}\0`).update(b).digest("hex").slice(0, 12);
    const path = join(root, "data/reencoded.json"), { _note, ...pairs } = JSON.parse(readFileSync(path, "utf8"));
    for (const r of done) { writeFileSync(r.file, r.b); pairs[blob(r.a)] = blob(r.b); }
    for (const f of todo) if (!name(f).startsWith("..")) packed[name(f)] = hash(readFileSync(f));
    for (const n of Object.keys(packed)) if (!existsSync(join(root, n))) delete packed[n];
    writeFileSync(packedPath, JSON.stringify(Object.fromEntries(Object.entries(packed).sort(([a], [b]) => (a < b ? -1 : 1))), null, 2) + "\n");
    if (done.length) writeFileSync(path, `{\n  "_note": ${JSON.stringify(_note)},\n${Object.keys(pairs).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(pairs[k])}`).join(",\n")}\n}\n`);
  }
  console.log(check ? `ok · ${todo.length} PNGs, none left to pack` : `${done.length} of ${todo.length} PNGs packed · ${kb(sum("a"))} → ${kb(sum("b"))}`);
}
