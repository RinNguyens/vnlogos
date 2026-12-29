// What happened to a logo file: the measuring half of /check/. Takes the marks lib/logo-print.ts finds in
// the person's file and in the library's, and says whether the file was stretched, recoloured, blown up
// from a small one, or left on a box. No DOM, so Node measures it too (scripts/test-logo-print.mjs).
import type { Mark, Rgb } from "./logo-print.ts"

// ---- Colour, in OKLab: equal steps there look about equally far apart.
export type Lab = [number, number, number]
const lin = (v: number) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
/** Light a screen in a room adds to every colour: without it #010101 is as far from black as two clear shades of blue. */
const FLARE = 0.004
export function oklab([r, g, b]: Rgb): Lab {
  const R = lin(r) + FLARE, G = lin(g) + FLARE, B = lin(b) + FLARE
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}
export const apart = (a: Rgb, b: Rgb) => { const p = oklab(a), q = oklab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) }
const chroma = (c: Rgb) => { const [, a, b] = oklab(c); return Math.hypot(a, b) }
/** Black, white or a grey. */
export const isNeutral = (c: Rgb) => chroma(c) < 0.035
export const hexOf = (c: Rgb) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase()}`
/** WCAG's contrast ratio, 1 to 21. */
export const lum = (r: number, g: number, b: number) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
export const ratioOf = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)

export type Swatch = { rgb: Rgb; share: number }
/**
 * A mark's colours, the largest first. Only pixels inside a flat patch are read, so the blend along an
 * edge is not taken for a colour; a file too small to have any flat patch is read whole.
 */
export function coloursOf(m: Mark, limit = 6): Swatch[] {
  const { w, h, rgb, ink } = m
  const x0 = Math.max(1, Math.floor(m.box.x)), x1 = Math.min(w - 1, Math.ceil(m.box.x + m.box.w))
  const y0 = Math.max(1, Math.floor(m.box.y)), y1 = Math.min(h - 1, Math.ceil(m.box.y + m.box.h))
  const gather = (flat: boolean) => {
    const bins = new Map<number, [number, number, number, number]>()
    let n = 0
    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const p = y * w + x, i = p * 3
        if (ink[p] < (flat ? 0.12 : 0.6)) continue
        if (flat) {
          let rough = 0
          for (const j of [i - 3, i + 3, i - w * 3, i + w * 3]) rough = Math.max(rough, Math.abs(rgb[i] - rgb[j]), Math.abs(rgb[i + 1] - rgb[j + 1]), Math.abs(rgb[i + 2] - rgb[j + 2]))
          if (rough > 20) continue
        }
        const k = ((rgb[i] >> 4) << 8) | ((rgb[i + 1] >> 4) << 4) | (rgb[i + 2] >> 4), s = bins.get(k)
        if (s) { s[0]++; s[1] += rgb[i]; s[2] += rgb[i + 1]; s[3] += rgb[i + 2] } else bins.set(k, [1, rgb[i], rgb[i + 1], rgb[i + 2]])
        n++
      }
    }
    return { bins, n }
  }
  let { bins, n } = gather(true)
  if (n < 24) ({ bins, n } = gather(false))
  if (!n) return []
  // Neighbouring bins are one colour cut in two by the grid: each joins the largest it is close to.
  const out: { rgb: Rgb; n: number }[] = []
  for (const s of [...bins.values()].sort((a, b) => b[0] - a[0])) {
    const c: Rgb = [s[1] / s[0], s[2] / s[0], s[3] / s[0]]
    const near = out.find((o) => apart(o.rgb, c) < 0.05)
    if (near) near.n += s[0]
    else out.push({ rgb: c, n: s[0] })
  }
  return out.map((o) => ({ rgb: o.rgb.map(Math.round) as Rgb, share: o.n / n })).filter((o) => o.share >= 0.03).sort((a, b) => b.share - a.share).slice(0, limit)
}

export type ColourCheck = {
  /** `one`: all black, white or grey, where the library's has colour. */
  verdict: "ok" | "one" | "off"
  yours: Swatch[]
  /** The colours that are off, each with the library's nearest. */
  off: { yours: Rgb; library: Rgb; apart: number }[]
}
/** Two colours this far apart in OKLab are told apart at a glance; a JPEG alone moves one by about 0.02. */
const OFF = 0.055

/**
 * Every colour of the file against the library's own, its ground counted: a mark cut out of its tile is in
 * the tile's colour. `library` holds every version, all of them right; a colour that is off is sent back to
 * the nearest one in `main`, the version the file is compared with.
 */
export function checkColours(yours: Mark, library: Mark[], main = library): ColourCheck {
  const mine = coloursOf(yours)
  const all = (marks: Mark[]): Rgb[] => marks.flatMap((m) => [...coloursOf(m, 10).map((s) => s.rgb), ...(m.ground ? [m.ground] : [])])
  const own = all(library), first = main === library ? own : all(main)
  const coloured = own.some((c) => !isNeutral(c))
  if (coloured && mine.length && mine.every((s) => isNeutral(s.rgb))) {
    // White on the brand's own colour is the brand's own version, not a one-colour copy.
    const onOwn = yours.ground && !isNeutral(yours.ground) && own.some((c) => apart(c, yours.ground!) < OFF)
    if (!onOwn) return { verdict: "one", yours: mine, off: [] }
  }
  const allowed: Rgb[] = [...own, [255, 255, 255], [0, 0, 0]]
  const tested = [...mine.filter((s) => s.share >= 0.08).map((s) => s.rgb)]
  // The ground is held to the library's only when it was meant to be it: near, but not the same.
  if (yours.ground && !isNeutral(yours.ground)) {
    const near = Math.min(...library.filter((m) => m.ground).map((m) => apart(m.ground!, yours.ground!)), 9)
    if (near < 0.16) tested.push(yours.ground)
  }
  const nearest = (c: Rgb, from: Rgb[]) => from.map((a) => [apart(a, c), a] as const).sort((a, b) => a[0] - b[0])[0]
  const off = tested.map((c) => ({ yours: c, library: nearest(c, first.length ? first : allowed)[1], apart: nearest(c, allowed)[0] })).filter((x) => x.apart > OFF)
  return { verdict: off.length ? "off" : "ok", yours: mine, off }
}

/**
 * How much wider (above 1) or narrower (below 1) the file is than the library's, or 1 when the
 * difference is no more than its pixels can say. `score` is how alike the two prints are: the less
 * they agree, the less the edges of their boxes can be trusted to be the same edges.
 */
export function stretchOf(yours: Mark, library: Mark, score: number) {
  const k = yours.box.w / yours.box.h / (library.box.w / library.box.h)
  const slack = 0.015 + 1.5 / yours.box.w + 1.5 / yours.box.h + (1 - score) * 0.3
  return Math.abs(Math.log(k)) <= slack ? 1 : k
}

/** The usual width in pixels of the mark's edges, from a fifth to four fifths of full ink: about 0.6 in a clean file. */
export function edgeWidth(m: Mark): number {
  const { w, h, ink } = m
  const got: number[] = []
  const line = (at: (k: number) => number, len: number) => {
    let from = -1
    for (let k = 1; k < len; k++) {
      const a = ink[at(k - 1)], b = ink[at(k)]
      if (a < 0.2 && b >= 0.2) from = k - 1 + (0.2 - a) / (b - a)
      if (b < 0.2) from = -1
      if (from >= 0 && a < 0.8 && b >= 0.8) { got.push(k - 1 + (0.8 - a) / (b - a) - from); from = -1 }
    }
  }
  const lines = 90
  for (let i = 0; i < lines; i++) {
    const y = Math.floor(m.box.y + (m.box.h * (i + 0.5)) / lines), x = Math.floor(m.box.x + (m.box.w * (i + 0.5)) / lines)
    if (y >= 0 && y < h) { line((k) => y * w + k, w); line((k) => y * w + w - 1 - k, w) }
    if (x >= 0 && x < w) { line((k) => k * w + x, h); line((k) => (h - 1 - k) * w + x, h) }
  }
  if (got.length < 12) return 0.6
  got.sort((a, b) => a - b)
  return got[Math.floor(got.length * 0.4)]
}

/**
 * How many times the picture was blown up: its edges against the library's, drawn at the same size.
 * 1 when they are as sharp as they should be.
 */
export function blownUp(yours: Mark, library: Mark) {
  const k = edgeWidth(yours) / Math.max(0.6, edgeWidth(library))
  return k < 2 ? 1 : k
}

/**
 * Whether the best match may be given as the answer, not asked as a question: near perfect with no twin
 * beside it (two branches of one bank share a logo), or fair and far ahead of everything else. Of files
 * whose logo is not in the library, about one in twenty still passes (scripts/test-logo-print.mjs).
 */
export const isSure = (best: number, next: number) => (best >= 0.9 && best - next >= 0.03) || (best >= 0.6 && best - next >= 0.15)
