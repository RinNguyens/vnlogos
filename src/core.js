// Lookup helpers shared by the ESM and CommonJS builds. `brands`, `banks`, `dishes`, `lines`, `tech` and `flags` are
// injected by scripts/build.mjs from data/*.json.

/** Brand by id: `getBrand("gs25")`. */
export function getBrand(id) {
  return (brandById ??= byId(brands)).get(id);
}

/** Bank by id: `getBank("vcb")`. */
export function getBank(id) {
  return (bankById ??= byId(banks)).get(id);
}

/** Dish by id: `getDish("pho-bo")`. */
export function getDish(id) {
  return (dishById ??= byId(dishes)).get(id);
}

/** Line icon by id: `getLine("khue-van-cac")`. */
export function getLine(id) {
  return (lineById ??= byId(lines)).get(id);
}

/** Tech logo by id: `getTech("python")`. */
export function getTech(id) {
  return (techById ??= byId(tech)).get(id);
}

/** Flag by its code or id: `getFlag("vn")`, `getFlag("flag-vn")`. */
export function getFlag(code) {
  flagById ??= byId(flags);
  return flagById.get(code) ?? flagById.get(`flag-${code}`);
}

/**
 * Path or URL of a logo file. `entry` is a brand, a bank or a dish; `variant` picks a
 * bank's "color" or "mono" file, a dish's "icon" or "seal", or a tech logo's "icon", "mono", "dark" or "round",
 * or a flag's "icon" (4:3), "square" or "round".
 * `logoUrl(getBrand("gs25"), "/logos")` → "/logos/brands/gs25.png".
 * `logoUrl(getDish("pho-bo"), "/logos", "seal")` → "/logos/dishes/pho-bo-seal.svg".
 * `logoUrl(getTech("python"), "/logos", "mono")` → "/logos/tech/python-mono.svg".
 */
export function logoUrl(entry, baseUrl = "/logos", variant = "color") {
  if (!entry) return undefined;
  const pick = entry.logos && ((Object.hasOwn(entry.logos, variant) && entry.logos[variant]) || entry.logos.color || entry.logos.icon);
  const own = variant === "wordmark" && entry.wordmark ? entry.wordmark : entry.logo;
  const file = own ? own.file : pick ? pick.file : undefined;
  if (!file) return undefined;
  return String(baseUrl ?? "/logos").replace(/\/+$/, "") + "/" + file;
}

/** "Phở Thìn Lò Đúc" → ["pho", "thin", "lo", "duc"]; "Co.opmart" → ["co", "opmart"]. */
export function tokens(text) {
  if (text == null) return [];
  return String(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

// Built on the first lookup, not at load: a Map made at the top level is code a bundler must keep, and it
// would keep every list with it, so an app showing one bank logo would ship all the tech logos too.
let brandById, bankById, dishById, lineById, techById, flagById;

function byId(list) {
  return new Map(list.map((e) => [e.id, e]));
}
