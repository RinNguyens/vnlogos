// The library's files as the two logo tools use them: /check/ (which logo is this file?) and /backdrop/
// (which version reads on this ground?). A logo is named by a reference, "bank:vcb", "brand:momo" or
// "tech:github": ids alone repeat ("go" is a language and a supermarket).
import { bankById, brandById, fold, items, svgSrc, wordmarkOf, type Item } from "@/lib/data"
import { siteFile } from "@/lib/tech-file"
import { techById, techItems, techUrl } from "@/lib/tech"
import { GRID, alike, marksOf, printOf, unpackPrint, type Mark, type Pixels } from "@/lib/logo-print"
import { blownUp, checkColours, coloursOf, isSure, lum, stretchOf, type ColourCheck } from "@/lib/logo-check"

export type Version = {
  /** "color", "wordmark", "cut", "tile", "white", "black", "round", "icon", "dark". */
  key: string
  /** Where the site loads it from. */
  src: string
  svg: boolean
  /** It brings its own ground: an app tile or a round icon. */
  tile: boolean
  /** Drawn in one flat colour, from the file's shape. */
  paint?: string
  /** The tile with its ground taken out in the browser (lib/cutout.ts). */
  cut?: true
  /** What a saved copy is called, without its extension. */
  file: string
}
export type Entry = { ref: string; id: string; name: string; to: string; hex: string; versions: Version[]; item: Item }

export const refOf = (it: Item) => `${it.kind}:${it.id}`
/** Every logo the tools take. */
export const POOL: Item[] = [...items.filter((it) => (it.kind === "bank" && it.img) || it.kind === "brand"), ...techItems]
const itemByRef = new Map(POOL.map((it) => [refOf(it), it]))

/** A reference, or a bare id as the logo pages link it: a bank's or a brand's first, then a tech logo's. */
export function readRef(text: string): string | null {
  const s = fold(text).trim()
  return [s, `bank:${s}`, `brand:${s}`, `tech:${s}`].find((r) => itemByRef.has(r)) ?? null
}

export function entryOf(ref: string): Entry | null {
  const item = itemByRef.get(ref)
  if (!item) return null
  const id = item.id, versions: Version[] = []
  const add = (key: string, src: string, tile: boolean, paint?: string) => versions.push({ key, src: /^(https?:)?\//.test(src) ? src : `/${src}`, svg: /\.svg$/.test(src), tile, paint, file: key === "color" || key === "icon" ? id : `${id}-${key}` })
  if (item.kind === "bank") {
    const b = bankById.get(id)!
    add("color", svgSrc("bank", b) ?? `logos/${b.logos.color!.file}`, false)
    const one = b.logos.mono ? svgSrc("bank", b, "mono") ?? `logos/${b.logos.mono.file}` : b.oneColour ? svgSrc("bank", b) ?? `logos/${b.logos.color!.file}` : null
    if (one) { add("white", one, false, "#ffffff"); add("black", one, false, "#000000") }
    if (b.logos.round) add("round", `logos/${b.logos.round.file}`, true)
    return { ref, id, name: b.name, to: `logo/${id}/`, hex: b.color, versions, item }
  }
  if (item.kind === "brand") {
    const b = brandById.get(id)!, word = wordmarkOf(b)
    if (word) add("wordmark", word.src, false)
    else { add("cut", siteFile(`/logos/${b.logo.file}`), false); versions[0].cut = true }
    add("tile", svgSrc("brand", b) ?? siteFile(`/logos/${b.logo.file}`), true)
    return { ref, id, name: b.name, to: `logo/${id}/`, hex: b.background, versions, item }
  }
  const l = techById.get(id)!
  add("icon", techUrl(l), false)
  if (l.dark) add("dark", techUrl(l, "dark"), false)
  if (l.mono) { add("white", techUrl(l, "mono"), false, "#ffffff"); add("black", techUrl(l, "mono"), false, "#000000") }
  add("round", techUrl(l, "round"), true)
  return { ref, id, name: l.name, to: `tech/${id}/`, hex: l.hex ?? "#71717a", versions, item }
}

// ---- Pictures
const blobs = new Map<string, Promise<Blob>>()
/** A file of the library, fetched once. One that fails is asked for again the next time. */
export function libraryBlob(src: string): Promise<Blob> {
  let p = blobs.get(src)
  if (!p) {
    p = fetch(src).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status))))).then((b) => (/\.svg$/.test(src) ? new Blob([b], { type: "image/svg+xml" }) : b))
    p.catch(() => blobs.delete(src))
    blobs.set(src, p)
  }
  return p
}

export type Picture = { img: HTMLImageElement; w: number; h: number; svg: boolean }
/**
 * A picture from a file, with its true size in pixels (an SVG's own units). An SVG with no size of its
 * own is given its viewBox's: Firefox draws nothing without one.
 */
export async function openPicture(file: Blob): Promise<Picture> {
  const svg = file.type === "image/svg+xml"
  let blob = file, size: [number, number] | null = null
  if (svg) {
    const doc = new DOMParser().parseFromString(await file.text(), "image/svg+xml"), root = doc.documentElement
    if (root.localName !== "svg") throw new Error("not an SVG")
    const box = (root.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number)
    const own = ["width", "height"].map((k) => { const v = root.getAttribute(k) ?? ""; return /%$/.test(v) ? NaN : parseFloat(v) })
    size = own[0] > 0 && own[1] > 0 ? [own[0], own[1]] : box.length === 4 && box[2] > 0 && box[3] > 0 ? [box[2], box[3]] : [512, 512]
    root.setAttribute("width", String(size[0])); root.setAttribute("height", String(size[1]))
    blob = new Blob([new XMLSerializer().serializeToString(doc)], { type: "image/svg+xml" })
  }
  const url = URL.createObjectURL(blob)
  const img = new Image()
  img.src = url
  try { await img.decode() } finally { setTimeout(() => URL.revokeObjectURL(url), 60_000) }
  return { img, w: size?.[0] ?? img.naturalWidth, h: size?.[1] ?? img.naturalHeight, svg }
}

export function canvasOf(w: number, h: number) {
  const c = document.createElement("canvas")
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h))
  const x = c.getContext("2d", { willReadFrequently: true })!
  x.imageSmoothingQuality = "high"
  return [c, x] as const
}
/** A picture's pixels, `side` at most on the long side; an SVG is always drawn at it. `paint` fills its shape with one colour. */
export function pixelsOf(p: Picture, side: number, paint?: string): Pixels {
  const k = p.svg ? side / Math.max(p.w, p.h) : Math.min(1, side / Math.max(p.w, p.h))
  const [c, x] = canvasOf(p.w * k, p.h * k)
  x.drawImage(p.img, 0, 0, c.width, c.height)
  if (paint) { x.globalCompositeOperation = "source-in"; x.fillStyle = paint; x.fillRect(0, 0, c.width, c.height) }
  return { data: x.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }
}
export const toBlob = (c: HTMLCanvasElement) => new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("no PNG"))), "image/png"))

const marks = new Map<string, Promise<Mark[]>>()
const libraryMarks = (src: string, side: number) => {
  const k = `${side}:${src}`
  let p = marks.get(k)
  if (!p) { p = libraryBlob(src).then(openPicture).then((q) => marksOf(pixelsOf(q, side))); p.catch(() => marks.delete(k)); marks.set(k, p) }
  return p
}

// ---- Naming a file
const FINE = 24
/** From here up a logo is worth asking about (isSure() says when it is given as the answer). */
export const MAYBE = 0.6
type Ref = [kind: string, id: string, variant: string]
let store: Promise<{ ref: Ref; print: ReturnType<typeof unpackPrint> }[]> | null = null
export function loadPrints() {
  store ??= import("@/generated/prints.json").then(({ default: f }) => {
    const { bytes, refs, data } = f as unknown as { bytes: number; refs: Ref[]; data: string }
    const raw = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
    return refs.map((ref, i) => ({ ref, print: unpackPrint(raw, i * bytes) }))
  })
  store.catch(() => { store = null })
  return store
}

/** The print's own version, among the ones entryOf() gives. */
const versionFor = (e: Entry, variant: string) => e.versions.find((v) => !v.paint && !v.cut && (v.key === variant || (variant === "" && v.key === "tile"))) ?? e.versions.find((v) => v.paint && variant === "mono") ?? e.versions[0]

export type Match = { entry: Entry; version: Version; score: number }
/** The best match, when it can be given as the answer. A twin of the same name (a bank's wallet listed twice) is no rival. */
export function sureMatch(list: Match[]): Match | null {
  const best = list.at(0), next = list.find((m) => best && fold(m.entry.name) !== fold(best.entry.name))
  return best && isSure(best.score, next?.score ?? 0) ? best : null
}

/** The logos a file may be, the likeliest first: the nearest dozen by their small prints, then read again from their own files. */
export async function matchesOf(mine: Mark[]): Promise<Match[]> {
  const prints = await loadPrints(), coarse = mine.map((m) => printOf(m, GRID))
  const seen = new Map<string, { s: number; ref: Ref }>()
  for (const { ref, print } of prints) {
    const k = ref.join(":"), s = Math.max(...coarse.map((c) => alike(c, print)))
    if (s > (seen.get(k)?.s ?? 0)) seen.set(k, { s, ref })
  }
  const close = [...seen.values()].sort((a, b) => b.s - a.s).slice(0, 12)
  const fine = mine.map((m) => printOf(m, FINE))
  const got = await Promise.all(close.map(async ({ ref }): Promise<Match | null> => {
    const entry = entryOf(`${ref[0]}:${ref[1]}`)
    if (!entry) return null
    const version = versionFor(entry, ref[2])
    try {
      const theirs = (await libraryMarks(version.src, 256)).map((m) => printOf(m, FINE))
      return { entry, version, score: Math.max(0, ...fine.flatMap((a) => theirs.map((b) => alike(a, b)))) }
    } catch { return null }
  }))
  const best = new Map<string, Match>()
  for (const m of got) if (m && m.score > (best.get(m.entry.ref)?.score ?? 0)) best.set(m.entry.ref, m)
  return [...best.values()].sort((a, b) => b.score - a.score)
}

// ---- Reading a file against a logo
export type Report = {
  match: Match
  /** The mark of the file that was read, and the library's beside it, both in shares of their pictures. */
  yours: Share; theirs: Share
  stretch: number
  colours: ColourCheck
  /** How many times it was blown up; 1 when it is sharp. */
  blown: number
  /** The most pixels across the logo that hold real detail. */
  detail: number
  /** The logo's own size in the file, in pixels. */
  across: number
  /** A flat box the file has and the library's version does not. */
  boxed: [number, number, number] | null
  /** The library's is a white logo: it only shows on a dark ground. */
  dark: boolean
}
type Share = { x: number; y: number; w: number; h: number }
/** Mostly near white: it needs a dark ground to be seen. */
const isPale = (m: Mark) => coloursOf(m).reduce((n, s) => n + (lum(...s.rgb) > 0.75 ? s.share : 0), 0) > 0.5
const shareOf = (m: Mark): Share => ({ x: m.box.x / m.w, y: m.box.y / m.h, w: m.box.w / m.w, h: m.box.h / m.h })

export async function reportOf(pic: Picture, read: Pixels, mine: Mark[], match: Match): Promise<Report> {
  const own = await libraryMarks(match.version.src, 512)
  let best: { m: Mark; o: Mark; s: number } | null = null
  const theirs = own.map((o) => [o, printOf(o, FINE)] as const)
  for (const m of mine) { const p = printOf(m, FINE); for (const [o, q] of theirs) { const s = alike(p, q); if (!best || s > best.s) best = { m, o, s } } }
  if (!best) throw new Error("nothing to read")
  const { m, o, s } = best
  // The library's other versions are its colours too: a white logo is not a wrong one.
  const others = await Promise.all(match.entry.versions.filter((v) => v !== match.version && !v.paint && !v.cut).map((v) => libraryMarks(v.src, 256).catch(() => [])))
  const blown = pic.svg ? 1 : blownUp(m, o)
  const across = m.box.w * (pic.w / read.w)
  return {
    match: { ...match, score: s }, yours: shareOf(m), theirs: shareOf(o),
    stretch: s >= MAYBE ? stretchOf(m, o, s) : 1,
    colours: checkColours(m, [...own, ...others.flat()], own),
    blown, detail: Math.round(blown === 1 ? across : m.box.w / blown), across: Math.round(across),
    boxed: m.ground && !match.version.tile ? m.ground : null, dark: !o.ground && isPale(o),
  }
}
