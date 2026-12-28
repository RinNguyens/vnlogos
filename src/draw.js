// What the components in vnlogos/react, vnlogos/vue and vnlogos/svelte draw a logo with, by id.
// scripts/build.mjs injects six tables into dist/draw.js:
//   bankDraw   { id: [name, color, oneColour, colorLogo, monoLogo?, roundLogo?] }, a logo [format, width,
//              height] or 0 for none                        files banks/<id>.<format>, banks/<id>-mono.<format>,
//                                                           banks/<id>-round.<format>
//   brandDraw  { id: [name, mark, background, foreground, wordmark?] }  files brands/<id>.png, and
//                                                           brands/<id>-wordmark.svg when wordmark is 1
//   dishDraw   { id: [name, background] }                      files dishes/<id>.svg, dishes/<id>-seal.svg
//   lineDraw   { id: name }                                     file lines/<id>.svg
//   techDraw   { id: [name, flags] }                            files tech/<id>.svg, and -mono.svg when
//                                                                flags has "m", -dark.svg when it has "d", -round.svg when it has "r"
//   flagDraw   { code: name }                                   files flags/<code>.svg, -square.svg, -round.svg
// The entries `banks`, `brands`, `dishes`, `lines`, `tech`, `flags` and `getBank`… give carry much more (BINs,
// byte sizes, aliases, places, descriptions, categories, links): five to ten times the bytes, which an app showing one logo should not ship. Each
// table is a plain literal, so a bundler keeps only the ones the app's components use. build.mjs
// checks that every file is named as the functions below rebuild it.

const caches = new WeakMap();

function lookup(table, id, make) {
  let cache = caches.get(table);
  if (!cache) caches.set(table, (cache = new Map()));
  if (cache.has(id)) return cache.get(id);
  const entry = typeof id === "string" && Object.hasOwn(table, id) ? make(table[id], id) : undefined;
  cache.set(id, entry);
  return entry;
}

/** Like `getBank(id)`, with only what <BankLogo> needs: { id, name, color, oneColour, logos: { color?, mono?, round? } }. */
export function drawBank(id) {
  return lookup(bankDraw, id, ([name, color, oneColour, colorLogo, monoLogo, roundLogo]) => {
    const logo = (suffix, [format, width, height]) => Object.freeze({ file: `banks/${id}${suffix}.${format}`, format, width, height });
    const logos = {};
    if (colorLogo) logos.color = logo("", colorLogo);
    if (monoLogo) logos.mono = logo("-mono", monoLogo);
    if (roundLogo) logos.round = logo("-round", roundLogo);
    return Object.freeze({ id, name, color, oneColour: oneColour === 1, logos: Object.freeze(logos) });
  });
}

let allBanks;
/** Like the `banks` list, in the same order, with what `drawBank(id)` gives for each: for <BankMarquee>. */
export function drawBanks() {
  return (allBanks ??= Object.freeze(Object.keys(bankDraw).map(drawBank)));
}

/** Like `getBrand(id)`, with only what <BrandTile> and <BrandLogo> need: { id, name, mark, background, foreground, logo, wordmark? }. */
export function drawBrand(id) {
  return lookup(brandDraw, id, ([name, mark, background, foreground, wordmark]) =>
    Object.freeze({
      id, name, mark, background, foreground, logo: Object.freeze({ file: `brands/${id}.png` }),
      ...(wordmark && { wordmark: Object.freeze({ file: `brands/${id}-wordmark.svg` }) }),
    }),
  );
}

/** Like `getDish(id)`, with only what <DishLogo> needs: { id, name, background, logos: { icon, seal } }. */
export function drawDish(id) {
  return lookup(dishDraw, id, ([name, background]) =>
    Object.freeze({
      id, name, background,
      logos: Object.freeze({ icon: { file: `dishes/${id}.svg` }, seal: { file: `dishes/${id}-seal.svg` } }),
    }),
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
    if (flags.includes("r")) logos.round = { file: `tech/${id}-round.svg` };
    return Object.freeze({ id, name, logos: Object.freeze(logos) });
  });
}

/** Like `getFlag(code)`, with only what <FlagIcon> needs: { id, code, name, logos: { icon, square, round } }. */
export function drawFlag(code) {
  return lookup(flagDraw, typeof code === "string" ? code.replace(/^flag-/, "") : code, (name, own) =>
    Object.freeze({
      id: `flag-${own}`, code: own, name,
      logos: Object.freeze({ icon: { file: `flags/${own}.svg` }, square: { file: `flags/${own}-square.svg` }, round: { file: `flags/${own}-round.svg` } }),
    }),
  );
}
