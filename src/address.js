// Vietnamese addresses since 1 July 2025: two levels, province (tỉnh, thành phố) then ward (phường,
// xã, đặc khu). Districts are gone. scripts/build.mjs injects `addressProvinces` (data/provinces.json),
// `addressWards` (data/wards.json, or null while that list is empty) and `addressAsOf` into
// dist/address.js and dist/address.cjs. python/src/vnlogos/address.py does the same in Python: keep
// the two in step. The components in vnlogos/react and vnlogos/vue use `comboboxKey` below.

/** The error every ward lookup throws while the build has no ward list. */
export const NO_WARDS =
  "vnlogos/address: this build has no ward list yet (data/wards.json is empty until the official list is imported). " +
  "Provinces work; for wards pass your own list to createAddress({ provinces, wards }).";

/** "Đắk Lắk" → "dak lak", "TP.HCM" → "tp hcm": lower case, no accents, words split by single spaces. */
export function fold(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const TITLE = { "tỉnh": "Tỉnh", "thành phố": "Thành phố", "phường": "Phường", "xã": "Xã", "đặc khu": "Đặc khu" };

/**
 * How well `q` (folded) matches `keys` (folded, best first): 0 is the best, Infinity no match.
 * Whole name, then start of the name, then start of a word, then anywhere, then every word of the
 * query at the start of some word ("ba dinh" in "phuong ba dinh", "hcm tp" in "tp hcm").
 */
function rank(q, keys) {
  let best = Infinity;
  const words = q.split(" ");
  keys.forEach((key, i) => {
    if (!key) return;
    const at = ` ${key}`.indexOf(` ${q}`);
    const r = key === q ? 0 : key.startsWith(q) ? 1 : at >= 0 ? 2 : key.includes(q) ? 3
      : words.every((w) => ` ${key}`.includes(` ${w}`)) ? 4 : Infinity;
    best = Math.min(best, r * 8 + i);
  });
  return best;
}

function freeze(o) {
  for (const v of Object.values(o)) if (v && typeof v === "object") Object.freeze(v);
  return Object.freeze(o);
}

/** 1 or "1" → "01" (n = 2); anything else as a string. */
const pad = (code, n) => {
  const s = String(code ?? "").trim();
  return /^\d+$/.test(s) ? s.padStart(n, "0") : s;
};

/**
 * An address book over the given lists. The package's own functions below use the built-in lists;
 * call this to bring a ward list of your own (or a test fixture).
 *   const a = createAddress({ provinces, wards }); a.wards("01"); a.search("ba dinh")
 */
export function createAddress({ provinces, wards = null } = {}) {
  if (!Array.isArray(provinces)) throw new TypeError("createAddress: provinces must be an array");
  const plist = Object.freeze(provinces.map((p) => freeze({ ...p })));
  const byCode = new Map(plist.map((p) => [p.code, p]));
  const byKey = new Map();
  for (const p of plist) for (const k of [p.slug, fold(p.name), fold(p.fullName), ...(p.aliases || []).map(fold)]) if (k && !byKey.has(k)) byKey.set(k, p);
  const pkeys = new Map(plist.map((p) => [p, [fold(p.name), fold(p.fullName), ...(p.aliases || []).map(fold), ...(p.mergedFrom || []).map(fold)]]));

  const hasWards = Array.isArray(wards) && wards.length > 0;
  const wlist = hasWards
    ? Object.freeze(wards.map((w) => freeze({ ...w, fullName: w.fullName || `${TITLE[w.type] || w.type} ${w.name}` })))
    : Object.freeze([]);
  const wardByCode = new Map(wlist.map((w) => [w.code, w]));
  const wardsOf = new Map(plist.map((p) => [p.code, []]));
  for (const w of wlist) wardsOf.get(w.provinceCode)?.push(w);
  for (const [code, list] of wardsOf) wardsOf.set(code, Object.freeze(list));
  const wkeys = new Map(wlist.map((w) => [w, [fold(w.name), fold(w.fullName)]]));
  const needWards = () => {
    if (!hasWards) throw new Error(NO_WARDS);
  };

  /** By code ("01" or 1), slug ("ha-noi"), name or full name in any case and accents, or an alias ("HCM"). */
  function province(key) {
    if (key && typeof key === "object") key = key.code;
    if (key === undefined || key === null || key === "") return null;
    return byCode.get(pad(key, 2)) || byKey.get(String(key)) || byKey.get(fold(key)) || null;
  }

  function searchProvinces(query, { limit = 34 } = {}) {
    const q = fold(query);
    if (!q) return plist.slice(0, limit);
    return plist
      .map((p) => [p, p.code === q.padStart(2, "0") && /^\d+$/.test(q) ? -1 : rank(q, pkeys.get(p))])
      .filter(([, r]) => r < Infinity)
      .sort((a, b) => a[1] - b[1])
      .slice(0, limit)
      .map(([p]) => p);
  }

  return Object.freeze({
    hasWards,
    /** The 34 provinces, by code. */
    provinces: () => plist.slice(),
    province,
    searchProvinces,
    /** The province's line icon id in vnlogos (`getLine`, `<LineIcon>`), or null while it has none. */
    lineIcon: (key) => province(key)?.icon ?? null,
    /** The wards of a province, by code. Throws while the build has no ward list. */
    wards(provinceKey) {
      needWards();
      const p = province(provinceKey);
      return p ? wardsOf.get(p.code).slice() : [];
    },
    /** A ward by its five-digit code ("00004" or 4). Throws while the build has no ward list. */
    ward(code) {
      needWards();
      return wardByCode.get(pad(code, 5)) || null;
    },
    /**
     * Wards whose name matches, best first, accents and case ignored: "ba dinh", "Phường Ba Đình",
     * "00004". `province` keeps to one province. Throws while the build has no ward list.
     */
    search(query, { province: within, limit = 20 } = {}) {
      needWards();
      const q = fold(query);
      const p = within === undefined || within === null || within === "" ? null : province(within);
      if (within && !p) return [];
      const pool = p ? wardsOf.get(p.code) : wlist;
      if (!q) return pool.slice(0, limit);
      const code = /^\d+$/.test(q) ? q.padStart(5, "0") : null;
      return pool
        .map((w) => [w, w.code === code ? -1 : rank(q, wkeys.get(w))])
        .filter(([, r]) => r < Infinity)
        .sort((a, b) => a[1] - b[1] || a[0].name.length - b[0].name.length)
        .slice(0, limit)
        .map(([w]) => w);
    },
  });
}

const builtIn = createAddress({ provinces: addressProvinces, wards: addressWards });

/** When the lists were checked: { provinces: "2026-12-12", wards: null until imported }. */
export const asOf = addressAsOf;
/** False until the build has the official ward list; ward lookups throw meanwhile. */
export const hasWards = builtIn.hasWards;
/** The 34 provinces since 1/7/2025, by code. */
export const provinces = builtIn.provinces;
/** By code ("01" or 1), slug ("ha-noi"), name in any case and accents, or an alias ("HCM"); null if none. */
export const province = builtIn.province;
/** Provinces matching a name, an alias or a province merged into it ("Bình Dương" → Hồ Chí Minh). */
export const searchProvinces = builtIn.searchProvinces;
/** The province's line icon id (`getLine`, `<LineIcon>`), or null while it has none. */
export const lineIcon = builtIn.lineIcon;
/** The wards of a province. Throws while the build has no ward list (see `hasWards`). */
export const wards = builtIn.wards;
/** A ward by its five-digit code. Throws while the build has no ward list. */
export const ward = builtIn.ward;
/** Wards matching a name or code, best first, accents ignored. Throws while the build has no ward list. */
export const search = builtIn.search;

/**
 * What a key does in a combobox (WAI-ARIA combobox with a list popup), as the React and Vue pickers
 * use it: { open, active, choose, clear, prevent } for the keys it handles, null for the rest (they
 * edit the text). `active` is the highlighted option, -1 for none; `count` the options shown.
 */
export function comboboxKey(key, { open, active, count, altKey = false }) {
  const to = (i) => (count > 0 ? Math.min(Math.max(i, 0), count - 1) : -1);
  switch (key) {
    case "ArrowDown":
      if (!open) return { open: true, active: altKey ? -1 : to(active), prevent: true };
      return { open: true, active: to(active + 1), prevent: true };
    case "ArrowUp":
      if (!open) return { open: true, active: to(count - 1), prevent: true };
      if (altKey) return { open: false, active: -1, prevent: true };
      return { open: true, active: to(active - 1), prevent: true };
    case "PageDown":
      return open ? { open, active: to(active + 10), prevent: true } : null;
    case "PageUp":
      return open ? { open, active: to(active - 10), prevent: true } : null;
    case "Enter":
      return open && active >= 0 && active < count ? { open: false, active: -1, choose: active, prevent: true } : null;
    case "Escape":
      return open ? { open: false, active: -1, prevent: true } : { clear: true, prevent: true };
    case "Tab":
      return open ? { open: false, active: -1 } : null;
    default:
      return null;
  }
}
