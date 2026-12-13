// The vnlogos catalog: the list in vnlogos.com/meta.json turned into one flat list of items, and the
// search over it. Same rules as the Figma panel (figma/ui.html): accents don't matter ("pho" finds Phở),
// every word must match, and the name itself beats a name that only starts with the query.

// VITE_VNLOGOS_BASE=http://127.0.0.1:4400/ npm run dev to try it against a local copy of web/public.
export const BASE: string = import.meta.env.VITE_VNLOGOS_BASE || "https://vnlogos.com/"

export type Kind = "bank" | "brand" | "tech" | "dish" | "line"

export const KINDS: readonly (readonly [Kind | "all", string])[] = [
  ["all", "All"],
  ["bank", "Banks"],
  ["brand", "Brands"],
  ["tech", "Tech"],
  ["dish", "Dishes"],
  ["line", "Icons"],
]

// Only the fields the plugin reads. The file has more (see dist/meta.json in the npm package).
interface LogoFile {
  file: string
  format: "svg" | "png"
}
interface Meta {
  version: string
  banks: { id: string; name: string; color?: string; logos: { color?: LogoFile } }[]
  brands: { id: string; name: string; background?: string; aliases: string[]; category: string; logo: LogoFile }[]
  dishes: { id: string; name: string; english: string; place: string; color?: string; logos: { icon: LogoFile } }[]
  lines: { id: string; name: string; provinceName: string; place?: string; logo: LogoFile }[]
  tech: { id: string; name: string; aliases: string[]; categories: string[]; hex?: string | null; logos: { icon: LogoFile } }[]
}

export interface Item {
  kind: Kind
  id: string
  /** Unique in the catalog: a dish and a line icon can share an id (bun-bo-hue, mi-quang). */
  key: string
  name: string
  /** The picture in the grid. */
  thumb: string
  /** The thumb fills its tile (brand tiles are square app icons). */
  full?: boolean
  /** Files to try for the canvas, best first: an SVG, then a PNG. */
  files: string[]
  /** The brand colour, for banks, brands, tech logos and dishes. Line icons have none. */
  color?: string
  /** What the search looks in, folded. */
  hay: string
}

export const fold = (s: string): string =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d")

const hex = (c: string | null | undefined): string | undefined =>
  c && /^#[0-9a-f]{3,8}$/i.test(c) ? c.toUpperCase() : undefined

export function toItems(meta: Meta): Item[] {
  const out: Omit<Item, "key">[] = []
  for (const b of meta.banks) {
    const f = b.logos.color
    if (!f) continue
    out.push({ kind: "bank", id: b.id, name: b.name, thumb: f.file, color: hex(b.color),
      files: [f.format === "svg" ? f.file : `../svg/banks/${b.id}.svg`, f.file], hay: `${b.id} ${b.name} ngan hang bank` })
  }
  for (const b of meta.brands)
    out.push({ kind: "brand", id: b.id, name: b.name, thumb: `../thumbs/brands/${b.id}.png`, full: true, color: hex(b.background),
      files: [`../svg/brands/${b.id}.svg`, b.logo.file], hay: [b.id, b.name, ...b.aliases, b.category, "brand"].join(" ") })
  for (const t of meta.tech)
    out.push({ kind: "tech", id: `tech-${t.id}`, name: t.name, thumb: t.logos.icon.file, color: hex(t.hex),
      files: [t.logos.icon.file], hay: [t.id, t.name, ...t.aliases, ...t.categories, "tech"].join(" ") })
  for (const d of meta.dishes)
    out.push({ kind: "dish", id: d.id, name: d.name, thumb: d.logos.icon.file, color: hex(d.color),
      files: [d.logos.icon.file], hay: `${d.id} ${d.name} ${d.english} ${d.place} mon an dish food` })
  for (const l of meta.lines)
    out.push({ kind: "line", id: l.id, name: l.name, thumb: l.logo.file,
      files: [l.logo.file], hay: `${l.id} ${l.name} ${l.provinceName} ${l.place ?? ""} line icon` })
  return out.map((it) => ({ ...it, key: `${it.kind}:${it.id}`, hay: fold(it.hay) }))
}

export async function loadCatalog(signal?: AbortSignal): Promise<Item[]> {
  const res = await fetch(new URL("meta.json", BASE), { signal })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return toItems((await res.json()) as Meta)
}

/** A file named in meta.json ("banks/vcb.svg", or "../svg/…" outside /logos) as a full URL. */
export const fileUrl = (file: string): string =>
  new URL(file.startsWith("../") ? file.slice(3) : `logos/${file}`, BASE).href

export function search(items: readonly Item[], query: string, kind: Kind | "all"): Item[] {
  const words = fold(query).trim().split(/\s+/).filter(Boolean)
  const q = words.join(" ")
  // Best first: the name itself, then names that start with it, then a word that does, then the rest.
  const score = (it: Item) => {
    const n = fold(it.name)
    return n === q ? 3 : n.startsWith(q) ? 2 : n.split(/[^a-z0-9]+/).some((w) => w.startsWith(words[0])) ? 1 : 0
  }
  return items
    .filter((it) => (kind === "all" || it.kind === kind) && words.every((w) => it.hay.includes(w)))
    .map((it, i) => [q ? score(it) : 0, i, it] as const)
    .sort((a, b) => b[0] - a[0] || a[1] - b[1])
    .map((x) => x[2])
}
