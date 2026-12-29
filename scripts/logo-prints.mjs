// The prints of every logo in the library (web/src/lib/logo-print.ts), for /check/ to tell which logo a file is.
// scripts/web-assets.mjs writes them to web/src/generated/prints.json; scripts/test-logo-print.mjs measures them.
import { join } from "node:path";
import { PRINT_BYTES, GRID, alike, marksOf, packPrint, printOf } from "../web/src/lib/logo-print.ts";

/** The files that are printed: [kind, id, variant, file, name]. Drawings of vnlogos' own (dishes, line icons) and flags are not. */
export function printed(meta) {
  return [
    ...meta.brands.flatMap((b) => [["brand", b.id, "", b.logo.file, b.name], ...(b.wordmark ? [["brand", b.id, "wordmark", b.wordmark.file, b.name]] : [])]),
    ...meta.banks.flatMap((b) => Object.entries(b.logos).map(([v, f]) => ["bank", b.id, v, f.file, b.name])),
    ...meta.tech.map((l) => ["tech", l.id, "icon", l.logos.icon.file, l.name]),
  ];
}

/** A picture's pixels as marksOf() takes them. */
export async function pixels(img) {
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (info.channels === 4) return { data, w: info.width, h: info.height };
  // A grey picture keeps two channels.
  const rgba = new Uint8Array(info.width * info.height * 4);
  for (let i = 0, j = 0; j < rgba.length; i += 2, j += 4) { rgba[j] = rgba[j + 1] = rgba[j + 2] = data[i]; rgba[j + 3] = data[i + 1]; }
  return { data: rgba, w: info.width, h: info.height };
}

/** A library file `size` pixels on its long side; an SVG is drawn at that size, not blown up to it. */
export async function draw(sharp, path, size) {
  let density = 72;
  if (path.endsWith(".svg")) { const m = await sharp(path).metadata(); density = Math.min(4800, Math.max(8, (72 * size) / Math.max(m.width, m.height) * 1.02)); }
  return sharp(path, { density, limitInputPixels: false }).resize(size, size, { fit: "inside" });
}

/**
 * Every logo's prints, from its marks at 256px, `at` files at a time. Two readings that come out the same
 * are kept once. With `fine`, a second set on that finer grid (the tests' stand-in for the files the page opens).
 */
export async function libraryPrints(sharp, root, meta, { fine = 0, at = 8 } = {}) {
  const files = printed(meta), out = new Array(files.length), finer = fine ? new Array(files.length) : null;
  let next = 0;
  await Promise.all(Array.from({ length: at }, async () => {
    while (next < files.length) {
      const k = next++;
      const prints = [];
      if (finer) finer[k] = [];
      for (const m of marksOf(await pixels(await draw(sharp, join(root, "logos", files[k][3]), 256)))) {
        const p = printOf(m, GRID);
        if (prints.some((q) => alike(p, q) > 0.97)) continue;
        prints.push(p);
        if (finer) finer[k].push(printOf(m, fine));
      }
      out[k] = prints;
    }
  }));
  return { files, prints: out, fine: finer };
}

/** The file the site loads: who each print is ([kind letter, id, variant, name], one per print) and the prints themselves. */
export function packLibrary({ files, prints }) {
  const refs = [], bytes = [];
  files.forEach(([kind, id, variant, , name], k) => {
    for (const p of prints[k]) { refs.push([kind[0], id, variant, name]); bytes.push(packPrint(p)); }
  });
  return { bytes: PRINT_BYTES, refs, data: Buffer.concat(bytes).toString("base64") };
}
