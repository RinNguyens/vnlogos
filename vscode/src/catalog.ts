// The vnlogos catalogue as the extension sees it: dist/meta.json from the npm package on
// jsDelivr, turned into one flat list of items. The same parsing as raycast/src/catalog.ts.
// No VS Code imports here, so the tests run it in plain Node.

/** Major 0 on jsDelivr: the newest 0.x release, so new logos show up without an update here. */
export const DATA_URL = "https://cdn.jsdelivr.net/npm/vnlogos@0/dist/meta.json";
/** jsDelivr's answer to "which version is vnlogos@0 now", a few bytes instead of the whole catalogue. */
export const RESOLVE_URL = "https://data.jsdelivr.com/v1/packages/npm/vnlogos/resolved?specifier=0";
export const SITE = "https://vnlogos.com";

export type Kind = "bank" | "brand" | "dish" | "line" | "tech" | "flag";

export const KINDS: { kind: Kind; title: string }[] = [
  { kind: "bank", title: "Banks" },
  { kind: "brand", title: "Brands" },
  { kind: "dish", title: "Dishes" },
  { kind: "line", title: "Line Icons" },
  { kind: "tech", title: "Tech" },
  { kind: "flag", title: "Country Flags" },
];

export const KIND_TITLE: Record<Kind, string> = {
  bank: "Bank",
  brand: "Brand",
  dish: "Dish",
  line: "Line icon",
  tech: "Tech",
  flag: "Country flag",
};

export type Variant = { name: string; file: string; url: string; format: string };

export type Item = {
  key: string;
  kind: Kind;
  /** What goes in the component: a flag's is its code ("vn"), as <FlagIcon flag="vn"> takes it. */
  id: string;
  name: string;
  subtitle: string;
  /** " pho bo ha noi …": the words of the id, name, aliases, groups and places, lower case without accents. */
  haystack: string;
  /** First is the one previews use. */
  variants: Variant[];
  color?: string;
  page: string;
};

type File = { file: string; format: string };
type Entry = {
  id: string;
  name: string;
  aliases?: string[];
  category?: string;
  categories?: string[];
  english?: string;
  place?: string;
  provinceName?: string;
  oldProvince?: string;
  color?: string;
  background?: string;
  hex?: string;
  /** Flags: the ISO code ("vn"), and the name in the site's other languages. */
  code?: string;
  names?: Record<string, string>;
  capital?: string;
  logo?: File;
  logos?: Record<string, File>;
};
export type Meta = {
  version: string;
  banks: Entry[];
  brands: Entry[];
  dishes: Entry[];
  lines?: Entry[];
  tech?: Entry[];
  techCategories?: { slug: string; name: string }[];
  flags?: Entry[];
};

export type Catalog = {
  version: string;
  items: Item[];
  /** "bank:vcb" → item. */
  byKey: Map<string, Item>;
  /** "banks/vcb.svg" → item, for CDN URLs already in a file. */
  byFile: Map<string, Item>;
};

/** "Phở Bò" → "pho bo": what search compares, so typing without accents finds everything. */
export const fold = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d");

/** " phở-bò (Hà Nội)" → " pho bo ha noi": a leading space so " " + word finds the start of a word. */
const words = (s: string) =>
  " " +
  fold(s)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join(" ");

/** The site's page for each kind: banks, brands and dishes share /logo/<id>/. */
const PAGE: Record<Kind, string> = { bank: "logo", brand: "logo", dish: "logo", line: "icons", tech: "tech", flag: "flags" };

/** The meta.json shape this extension needs, so a broken or foreign cache file is not used. */
export function isMeta(x: unknown): x is Meta {
  const m = x as Meta;
  return !!m && typeof m.version === "string" && Array.isArray(m.banks) && Array.isArray(m.brands) && Array.isArray(m.dishes);
}

export const cdnUrl = (version: string, file: string) => `https://cdn.jsdelivr.net/npm/vnlogos@${version}/logos/${file}`;

export function parseMeta(meta: Meta): Catalog {
  // Files are pinned to the release the data came from, so a preview or copied URL never changes under you.
  const groups = new Map((meta.techCategories || []).map((c) => [c.slug, c.name]));
  const lists: [Kind, Entry[]][] = [
    ["bank", meta.banks],
    ["brand", meta.brands],
    ["dish", meta.dishes],
    ["line", meta.lines || []],
    ["tech", meta.tech || []],
    ["flag", meta.flags || []],
  ];
  const items: Item[] = [];
  const byKey = new Map<string, Item>();
  const byFile = new Map<string, Item>();
  for (const [kind, entries] of lists) {
    for (const e of entries) {
      const files = e.logo ? [["logo", e.logo] as const] : Object.entries(e.logos || {});
      if (!files.length) continue;
      const variants = files.map(([name, f]) => ({ name, file: f.file, url: cdnUrl(meta.version, f.file), format: f.format }));
      const techGroups = (e.categories || []).map((c) => groups.get(c) || c);
      const subtitle =
        kind === "line"
          ? e.provinceName || e.place || ""
          : kind === "dish"
            ? e.place || ""
            : kind === "tech"
              ? techGroups[0] || ""
              : kind === "brand"
                ? e.category || ""
                : kind === "flag"
                  ? e.capital || ""
                  : "";
      const id = e.code || e.id;
      const item: Item = {
        key: `${kind}:${id}`,
        kind,
        id,
        name: e.name,
        subtitle,
        haystack: words(
          [id, e.id, e.name, ...(e.aliases || []), ...Object.values(e.names || {}), e.category, ...techGroups, e.english, e.place, e.provinceName, e.oldProvince, e.capital]
            .filter(Boolean)
            .join(" "),
        ),
        variants,
        color: kind === "bank" ? e.color : kind === "brand" ? e.background : kind === "dish" ? e.color : e.hex,
        page: `${SITE}/${PAGE[kind]}/${id}/`,
      };
      items.push(item);
      byKey.set(item.key, item);
      for (const v of variants) byFile.set(v.file, item);
    }
  }
  return { version: meta.version, items, byKey, byFile };
}

/** Items with a word starting with each word of the query; an exact id or a name that starts with it comes first. */
export function searchItems(items: Item[], query: string, kind: Kind | "all" = "all"): Item[] {
  const pool = kind === "all" ? items : items.filter((i) => i.kind === kind);
  const q = fold(query.trim());
  if (!q) return pool;
  const parts = words(q).split(" ").slice(1);
  const rank = (i: Item) => {
    const name = fold(i.name);
    if (i.id === q || name === q) return 0;
    if (name.startsWith(q) || i.id.startsWith(q)) return 1;
    return 2;
  };
  return pool
    .filter((i) => parts.every((w) => i.haystack.includes(" " + w)))
    .map((i, n) => ({ i, n, r: rank(i) }))
    .sort((a, b) => a.r - b.r || a.n - b.n)
    .map(({ i }) => i);
}

/** Items in sections by kind, the kind of the best match first; without a query that is the order of KINDS. */
export function byKind(items: Item[]): { kind: Kind; title: string; items: Item[] }[] {
  return [...new Set(items.map((i) => i.kind))].map((kind) => ({
    kind,
    title: KINDS.find((k) => k.kind === kind)?.title || kind,
    items: items.filter((i) => i.kind === kind),
  }));
}

/** What VS Code's completion filter matches against: the id first, then the name and aliases without accents. */
export const filterText = (item: Item) => `${item.id}${item.haystack}`;
