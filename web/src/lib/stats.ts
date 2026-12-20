// The private stats page: shapes returned by /stats/api (worker/index.js), and helpers to read them.
import { bankById, brandById, dishById, shortProvince, type Kind } from "@/lib/data"
import { lineById } from "@/lib/lines"

export type Row = { k: string; n: number }
/** n is null for a day the source has not counted yet. */
export type Day = { d: string; n: number | null }
export type Failed = { error: string }
type DayCount = { d: string; n: number }
export const failed = (x: unknown): x is Failed => Boolean(x && typeof x === "object" && "error" in x)

export type Action = "view" | "copy-svg" | "copy-url" | "copy-hex" | "copy-code" | "download"
/** Page views of a window, by page, referrer and country (the first 30, 20 and 20). */
export type Lists = { views?: number; pages: Row[]; refs: Row[]; countries: Row[] }
export type Events = Lists & {
  daily: { d: string; a: Action; n: number }[]
  items: { id: string; a: Action; n: number }[]
  /** Since when the lists count; `week` is the same lists for the last 7 days. */
  from?: string
  week?: Lists
}
export type ZoneDay = { d: string; requests: number; pageViews: number; bytes: number; uniques: number }
export type Cdn = {
  total: number; daily: DayCount[]; versions: Row[]; files: Row[]; through?: string
  /** Bytes a day; rank is among npm packages on jsDelivr. `period` is the jsDelivr window the versions and files cover. */
  bandwidth?: { total: number; daily: DayCount[]; rank: number | null }
  rank?: number | null
  period?: string
}
export type Pypi = { total: number; daily: DayCount[]; through?: string }
export type Release = { k: string; at: string }
export type GhDay = { d: string; n: number; people: number }
/** `stale`: npm was failing, so these are the last good numbers, fetched at that time. */
export type Npm = { total: number; daily: DayCount[]; note?: string; through?: string; stale?: string }
export type GitHub = {
  views: number; uniques: number; clones: number; cloners?: number; paths: Row[]; refs: Row[]
  viewsDaily?: GhDay[]; clonesDaily?: GhDay[]; stars?: number | null; forks?: number | null
} | { note: string }

export type Stats = {
  days: number
  launch?: string
  generated: string
  sample?: boolean
  events: Events | Failed
  zone: ZoneDay[] | Failed
  cdn: Cdn | Failed
  npm: Npm | Failed
  github: GitHub | Failed
  pypi?: Pypi | Failed
  releases?: Release[] | Failed
}

export async function fetchStats(days: number | "all"): Promise<Stats> {
  const r = await fetch(`/stats/api?days=${days}`, { credentials: "same-origin" })
  // The session ran out: back to the sign-in page.
  if (r.status === 401) location.assign("/stats/login/")
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
}

export const fmt = (n: number | null | undefined) => (n == null ? "–" : n.toLocaleString("vi-VN"))
export const dayLabel = (d: string) => d.slice(5).split("-").reverse().join("/")

/** The day vnlogos.com went public and npm first published the package (UTC). Days before it
 *  are left off every chart and total. Same date as LAUNCH in worker/index.js. */
export const LAUNCH = "2026-11-29"

/** Every day of the period, so a quiet day shows as 0 instead of disappearing. Days after
 *  `through` (the last day the source has counted) are null: not counted yet, not zero. */
export function series(days: number, list: DayCount[], through?: string): Day[] {
  const len = days === 1 ? 2 : days
  const m = new Map<string, number>()
  for (const r of list) m.set(r.d, (m.get(r.d) || 0) + r.n)
  return Array.from({ length: len }, (_, i) => new Date(Date.now() - (len - 1 - i) * 864e5).toISOString().slice(0, 10))
    .filter((d) => d >= LAUNCH)
    .map((d) => ({ d, n: through && d > through ? null : m.get(d) || 0 }))
}

let region: Intl.DisplayNames | null = null
export function countryName(c: string) {
  try { region ||= new Intl.DisplayNames(["vi"], { type: "region" }) } catch { /* old browser */ }
  return c && c !== "?" && region ? `${region.of(c)} (${c})` : "Không rõ"
}

// ---- Logos and icons by id ("line:<id>" for line icons, "tech:<id>" for the Công nghệ set)
export const KIND_LABEL: Record<Kind, string> = { brand: "Thương hiệu", bank: "Ngân hàng", dish: "Món ăn", line: "Icon nét" }
export type Meta = { kind: Kind; name: string; img?: string; line?: string; bg?: string; wordmark?: boolean; sub?: string }

export function metaOf(id: string): Meta | undefined {
  if (id.startsWith("line:")) {
    const l = lineById.get(id.slice(5))
    return l && { kind: "line", name: l.name, line: `/logos/${l.logo.file}`, sub: shortProvince(l) }
  }
  const b = brandById.get(id)
  if (b) return { kind: "brand", name: b.name, img: `/thumbs/brands/${b.id}.png`, bg: b.background }
  const k = bankById.get(id)
  if (k) return { kind: "bank", name: k.name, img: k.logos.color && `/logos/${k.logos.color.file}`, wordmark: true }
  const d = dishById.get(id)
  if (d) return { kind: "dish", name: d.name, img: `/logos/${d.logos.icon.file}`, bg: d.background }
  return undefined
}

/** A jsDelivr file path (/logos/brands/gs25.png) to the logo id it belongs to. */
export function fileId(path: string): string | null {
  const m = path.replace(/^\/logos\//, "").match(/^(brands|banks|dishes|lines|seals|wordmarks)\/([a-z0-9-]+?)(-(mono|color|seal|wordmark|white|black))?\.(png|svg|webp)$/)
  if (!m) return null
  if (m[1] === "lines") return lineById.has(m[2]) ? `line:${m[2]}` : null
  return metaOf(m[2]) ? m[2] : null
}
export const itemHref = (id: string) =>
  id.startsWith("line:") ? `/icons/${id.slice(5)}/` : id.startsWith("tech:") ? `/tech/${id.slice(5)}/` : `/logo/${id}/`

export type ItemRow = { id: string; meta?: Meta; view: number; svg: number; url: number; dl: number; cdn: number; use: number }

/** Site events and jsDelivr hits, merged per logo or icon. */
export function itemRows(events: Events | Failed, cdn: Cdn | Failed): ItemRow[] {
  const rows = new Map<string, ItemRow>()
  const row = (id: string) => {
    if (!rows.has(id)) rows.set(id, { id, meta: metaOf(id), view: 0, svg: 0, url: 0, dl: 0, cdn: 0, use: 0 })
    return rows.get(id)!
  }
  if (!failed(events)) for (const x of events.items) {
    const r = row(x.id)
    if (x.a === "view") r.view += x.n
    else if (x.a === "copy-svg") r.svg += x.n
    else if (x.a === "download") r.dl += x.n
    else r.url += x.n
  }
  if (!failed(cdn)) for (const f of cdn.files) { const id = fileId(f.k); if (id) row(id).cdn += f.n }
  for (const r of rows.values()) r.use = r.svg + r.url + r.dl + r.cdn
  return [...rows.values()]
}
