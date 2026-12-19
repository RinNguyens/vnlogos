// What the components in vnlogos/react, vnlogos/vue and vnlogos/svelte draw a logo with, by id.
// scripts/build.mjs injects three tables into dist/draw.js:
//   brandDraw  { id: [name, mark, background, foreground] }    file brands/<id>.png
//   lineDraw   { id: name }                                     file lines/<id>.svg
//   techDraw   { id: [name, flags] }                            files tech/<id>.svg, and -mono.svg when
//                                                                flags has "m", -dark.svg when it has "d"
// The entries `brands`, `lines`, `tech` and `getBrand`… give carry much more (sizes, aliases, places,
// categories, links): five to ten times the bytes, which an app showing one logo should not ship. Each
// table is a plain literal, so a bundler keeps only the ones the app's components use. build.mjs
// checks that every file is named as the functions below rebuild it.

const caches = new WeakMap();

function lookup(table, id, make) {
  let cache = caches.get(table);
  if (!cache) caches.set(table, (cache = new Map()));
  if (cache.has(id)) return cache.get(id);
  const entry = typeof id === "string" && Object.hasOwn(table, id) ? make(table[id]) : undefined;
  cache.set(id, entry);
  return entry;
}

/** Like `getBrand(id)`, with only what <BrandTile> needs: { id, name, mark, background, foreground, logo }. */
export function drawBrand(id) {
  return lookup(brandDraw, id, ([name, mark, background, foreground]) =>
    Object.freeze({ id, name, mark, background, foreground, logo: Object.freeze({ file: `brands/${id}.png` }) }),
  );
}

/** Like `getLine(id)`, with only what <LineIcon> needs: { id, name, logo }. */
export function drawLine(id) {
  return lookup(lineDraw, id, (name) => Object.freeze({ id, name, logo: Object.freeze({ file: `lines/${id}.svg` }) }));
}

/** Like `getTech(id)`, with only what <TechLogo> needs: { id, name, logos: { icon, mono?, dark? } }. */
export function drawTech(id) {
  return lookup(techDraw, id, ([name, flags]) => {
    const logos = { icon: { file: `tech/${id}.svg` } };
    if (flags.includes("m")) logos.mono = { file: `tech/${id}-mono.svg` };
    if (flags.includes("d")) logos.dark = { file: `tech/${id}-dark.svg` };
    return Object.freeze({ id, name, logos: Object.freeze(logos) });
  });
}
