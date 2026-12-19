// What the components in vnlogos/react, vnlogos/vue and vnlogos/svelte draw a tech logo with: its name
// and which files it has. scripts/build.mjs injects `techDraw` into dist/draw.js as
// { id: [name, flags] }, where flags holds "m" when there is a -mono file and "d" when there is a -dark
// one (every logo has its colour icon). The entries `tech` and `getTech` give carry much more (sizes,
// categories, aliases, links): ten times the bytes, which an app showing one <TechLogo> should not ship.
// build.mjs checks that every tech file is named as `drawTech` rebuilds it.

let cache;

/** Like `getTech(id)`, with only what a component needs: { id, name, logos: { icon, mono?, dark? } }. */
export function drawTech(id) {
  cache ??= new Map();
  if (cache.has(id)) return cache.get(id);
  const row = typeof id === "string" && Object.hasOwn(techDraw, id) ? techDraw[id] : undefined;
  let entry;
  if (row) {
    const [name, flags] = row;
    const logos = { icon: { file: `tech/${id}.svg` } };
    if (flags.includes("m")) logos.mono = { file: `tech/${id}-mono.svg` };
    if (flags.includes("d")) logos.dark = { file: `tech/${id}-dark.svg` };
    entry = Object.freeze({ id, name, logos: Object.freeze(logos) });
  }
  cache.set(id, entry);
  return entry;
}
