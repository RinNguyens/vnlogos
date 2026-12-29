// Whether a logo can be seen on a ground, how small it can go, and where on a photo it reads best: the
// maths of /backdrop/. No DOM, so Node measures it too (scripts/test-logo-ground.mjs).
//
// A logo is seen by its outline: a blue disc with white letters reads on white because its edge is blue,
// and is lost on blue though the letters stay white. So only the pixels beside a clear one (its skin) are
// held against the ground, with WCAG's contrast ratio. 3 is what WCAG 1.4.11 asks of a graphic; it lets
// logos off, but the eye does not. Under 1.5 an edge is as good as gone.
import { lum, ratioOf } from "./logo-check.ts"
import type { Mark, Pixels } from "./logo-print.ts"

export const CLEAR = 3, GONE = 1.5

/** A version of a logo, ready to be held against grounds. */
export type Art = {
  w: number; h: number
  /** Share of each pixel the logo covers. */
  alpha: Float32Array
  /** Relative luminance of each pixel, 0 to 1. */
  light: Float32Array
  /** The outline: the pixels with a clear one within reach. */
  skin: Uint8Array
  /** The piece each covered pixel belongs to, from 1; 0 where it is clear. Letters are pieces of their own. */
  piece: Uint32Array
  pieces: number
  reach: number
  /** It brings its own ground, as an app icon or a round avatar does: only what is drawn on it has to be seen. */
  tile: boolean
}

/** The pixels of a shape that have a pixel outside it within reach. The rim of the picture counts as outside: many files are cut tight to the logo. */
function edgeOf(solid: Uint8Array, w: number, h: number, reach: number): Uint8Array {
  const out = new Uint8Array(w * h)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (solid[i] && (x < reach || y < reach || x >= w - reach || y >= h - reach || !solid[i - reach] || !solid[i + reach] || !solid[i - reach * w] || !solid[i + reach * w])) out[i] = 1
    }
  }
  return out
}

/** `tile` is set for the round and square versions; a picture filled from rim to rim is one whatever its name. */
export function artOf(p: Pixels, tile = false): Art {
  const n = p.w * p.h, alpha = new Float32Array(n), light = new Float32Array(n), solid = new Uint8Array(n), piece = new Uint32Array(n)
  for (let i = 0; i < n; i++) {
    alpha[i] = p.data[i * 4 + 3] / 255
    light[i] = lum(p.data[i * 4], p.data[i * 4 + 1], p.data[i * 4 + 2])
    if (alpha[i] >= 0.9) solid[i] = 1
  }
  const reach = Math.max(1, Math.round(Math.min(p.w, p.h) / 48))
  let pieces = 0, full = 0
  for (let i = 0; i < n; i++) full += solid[i]
  const stack: number[] = []
  for (let from = 0; from < n; from++) {
    if (!solid[from] || piece[from]) continue
    piece[from] = ++pieces; stack.push(from)
    while (stack.length) {
      const i = stack.pop()!, x = i % p.w
      for (const j of [x > 0 ? i - 1 : -1, x < p.w - 1 ? i + 1 : -1, i - p.w, i + p.w]) if (j >= 0 && j < n && solid[j] && !piece[j]) { piece[j] = pieces; stack.push(j) }
    }
  }
  return { w: p.w, h: p.h, alpha, light, skin: edgeOf(solid, p.w, p.h, reach), piece, pieces, reach, tile: tile || full >= n * 0.9 }
}

export type Verdict = "good" | "weak" | "lost"
/** `clear` and `gone`: the shares of the outline over CLEAR and under GONE. `ratio`: the contrast half of it reaches. */
export type Reading = { verdict: Verdict; clear: number; gone: number; ratio: number }
export const verdictOf = (clear: number, gone: number): Verdict => (gone >= 0.25 ? "lost" : clear >= 0.85 ? "good" : "weak")

/**
 * A version on one flat colour of luminance `ground`. A piece with a rim in the ground's own colour (a white
 * line round a blue badge, on white) loses the rim and keeps its shape, so it is read by what is inside.
 */
export function readOn(a: Art, ground: number): Reading {
  const n = a.piece.length, size = new Uint32Array(a.pieces + 1), seen = new Uint32Array(a.pieces + 1), shown = new Uint8Array(n)
  for (let i = 0; i < n; i++) {
    const k = a.piece[i]
    if (!k) continue
    size[k]++
    if (ratioOf(a.light[i], ground) >= GONE) { seen[k]++; shown[i] = 1 }
  }
  const inner = edgeOf(shown, a.w, a.h, a.reach)
  let clear = 0, gone = 0
  const got: number[] = []
  for (let i = 0; i < n; i++) {
    const k = a.piece[i]
    if (!k || !(seen[k] >= size[k] * (a.tile ? 0.03 : 0.5) ? inner[i] : a.skin[i])) continue
    const r = ratioOf(a.light[i], ground)
    if (r >= CLEAR) clear++
    else if (r < GONE) gone++
    got.push(r)
  }
  if (!got.length) return { verdict: "lost", clear: 0, gone: 1, ratio: 1 }
  got.sort((x, y) => x - y)
  clear /= got.length; gone /= got.length
  return { verdict: verdictOf(clear, gone), clear, gone, ratio: got[got.length >> 1] }
}

/** The heights tried for the smallest size, in pixels. */
export const HEIGHTS = [10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 128]
/** This much of a logo's strokes, and of the gaps between them, has to survive. */
const HOLD = 0.9, SHOW = 0.45
/**
 * How much of a mark holds when it is drawn `height` pixels high. Every point is given the average ink of
 * the pixel round it, wherever the pixel grid happens to fall: a stroke thinner than a pixel still shows at
 * just under half its ink, and a gap shows until just over half of it fills in. The smaller of the two shares.
 */
export function holds(m: Mark, height: number): number {
  const { box, ink, w } = m
  const x0 = Math.round(box.x), x1 = Math.min(w, Math.round(box.x + box.w)), y0 = Math.round(box.y), y1 = Math.min(m.h, Math.round(box.y + box.h))
  const cols = x1 - x0, rows = y1 - y0, W = cols + 1, sum = new Float64Array(W * (rows + 1))
  for (let y = 0; y < rows; y++) {
    let line = 0
    for (let x = 0; x < cols; x++) { line += ink[(y0 + y) * w + x0 + x]; sum[(y + 1) * W + x + 1] = sum[y * W + x + 1] + line }
  }
  const half = Math.max(0, Math.round(box.h / height / 2 - 0.5)), area = (half * 2 + 1) ** 2
  // Only the gaps between strokes are read: the empty field round a logo holds at any size.
  const near = Math.max(1, Math.round(box.h / 24))
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows && ink[(y0 + y) * w + x0 + x] >= 0.5
  let strokes = 0, kept = 0, gaps = 0, open = 0
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = Math.max(0, x - half), b = Math.min(cols, x + half + 1), c = Math.max(0, y - half), d = Math.min(rows, y + half + 1)
      const v = (sum[d * W + b] - sum[c * W + b] - sum[d * W + a] + sum[c * W + a]) / area
      if (on(x, y)) { strokes++; if (v >= SHOW) kept++ }
      else if ((on(x - near, y) && on(x + near, y)) || (on(x, y - near) && on(x, y + near))) { gaps++; if (v < 1 - SHOW) open++ }
    }
  }
  return Math.min(strokes ? kept / strokes : 0, gaps > strokes * 0.01 ? open / gaps : 1)
}
/** The smallest height a mark still holds at, and at every size above it. */
export function smallest(m: Mark): number {
  let least = HEIGHTS[HEIGHTS.length - 1]
  for (let i = HEIGHTS.length - 1; i >= 0; i--) {
    if (HEIGHTS[i] > m.box.h) continue
    if (holds(m, HEIGHTS[i]) < HOLD) break
    least = HEIGHTS[i]
  }
  return least
}

/**
 * The smallest height of a whole file, `height` pixels as it was read, from the marks found in it: the one
 * that needs the most, leaving out readings that caught only a trace (a white logo read on white). A tile's
 * mark is only the middle of it, so the tile has to be that much larger; readings of the bare tile say nothing.
 */
export function smallestFile(marks: Mark[], height: number, tile = false): number {
  const inside = tile ? marks.filter((m) => m.box.w < m.w * 0.95 || m.box.h < m.h * 0.95) : marks
  const sized = (inside.length ? inside : marks).map((m) => ({ m, ink: m.ink.reduce((a, b) => a + b, 0) })), most = Math.max(0, ...sized.map((x) => x.ink))
  const need = sized.filter((x) => x.ink >= most * 0.5).map(({ m }) => smallest(m) * (height / m.box.h))
  return need.length ? Math.ceil(Math.max(...need)) : HEIGHTS[HEIGHTS.length - 1]
}

// ---- On a photo
/** A photo as a small map of luminance. */
export type Field = { w: number; h: number; light: Float32Array }
export function fieldOf(p: Pixels): Field {
  const light = new Float32Array(p.w * p.h)
  for (let i = 0; i < light.length; i++) light[i] = lum(p.data[i * 4], p.data[i * 4 + 1], p.data[i * 4 + 2])
  return { w: p.w, h: p.h, light }
}

/** A version's outline on a grid of the field's cells: how much of it is in each cell, and how light it is there. */
export type Stamp = { w: number; h: number; weight: Float32Array; light: Float32Array; total: number; tile: boolean }
export function stampOf(a: Art, w: number): Stamp {
  const h = Math.max(1, Math.round((w * a.h) / a.w))
  const weight = new Float32Array(w * h), light = new Float32Array(w * h)
  let total = 0
  for (let y = 0; y < a.h; y++) {
    for (let x = 0; x < a.w; x++) {
      const i = y * a.w + x
      if (!a.skin[i]) continue
      const k = Math.min(h - 1, Math.floor((y / a.h) * h)) * w + Math.min(w - 1, Math.floor((x / a.w) * w))
      weight[k]++; light[k] += a.light[i]; total++
    }
  }
  for (let k = 0; k < weight.length; k++) if (weight[k]) light[k] /= weight[k]
  return { w, h, weight, light, total, tile: a.tile }
}

/** Sums over any box of the field in four reads. */
function tables(f: Field) {
  const W = f.w + 1, one = new Float64Array(W * (f.h + 1)), two = new Float64Array(W * (f.h + 1))
  for (let y = 0; y < f.h; y++) {
    let a = 0, b = 0
    for (let x = 0; x < f.w; x++) {
      const v = Math.cbrt(f.light[y * f.w + x])
      a += v; b += v * v
      one[(y + 1) * W + x + 1] = one[y * W + x + 1] + a
      two[(y + 1) * W + x + 1] = two[y * W + x + 1] + b
    }
  }
  /** How uneven the field is in a box, 0 flat to about 0.5. */
  return (x0: number, y0: number, x1: number, y1: number) => {
    const n = (x1 - x0) * (y1 - y0)
    const sum = (t: Float64Array) => t[y1 * W + x1] - t[y0 * W + x1] - t[y1 * W + x0] + t[y0 * W + x0]
    const mean = sum(one) / n
    return Math.sqrt(Math.max(0, sum(two) / n - mean * mean))
  }
}

export type Spot = Reading & {
  /** Top left corner, in shares of the field. */
  x: number; y: number
  /** How uneven the photo is behind the logo and its clear space. */
  busy: number
  score: number
}
/** A quarter of the logo's height is left free on every side: the usual rule when a brand gives none of its own. */
export const SPACE = 0.25

function readAt(f: Field, s: Stamp, x: number, y: number): [clear: number, gone: number, ratio: number] {
  if (s.tile) return [1, 0, 21]
  let clear = 0, gone = 0, sum = 0
  for (let v = 0; v < s.h; v++) {
    for (let u = 0; u < s.w; u++) {
      const k = v * s.w + u, m = s.weight[k]
      if (!m) continue
      const r = ratioOf(s.light[k], f.light[(y + v) * f.w + x + u])
      if (r >= CLEAR) clear += m
      else if (r < GONE) gone += m
      sum += m * Math.log(r)
    }
  }
  return s.total ? [clear / s.total, gone / s.total, Math.exp(sum / s.total)] : [0, 1, 1]
}

/** A placement's worth: a clear outline on an even ground. */
const scoreOf = (clear: number, gone: number, ratio: number, busy: number) => clear - gone * 0.6 - busy * 1.6 + Math.min(1, Math.log(ratio) / 3) * 0.25

/** Over this much unevenness behind it, a logo with every edge clear is still hard to find: a crowd, leaves, a pattern. */
export const BUSY = 0.11
const onPhoto = (s: Stamp, clear: number, gone: number, busy: number): Verdict => { const v = verdictOf(clear, gone); return v === "good" && busy > BUSY && !s.tile ? "weak" : v }

/** One placement, `x` and `y` in shares of the field. */
export function readSpot(f: Field, s: Stamp, x: number, y: number): Spot {
  const X = Math.max(0, Math.min(f.w - s.w, Math.round(x * f.w))), Y = Math.max(0, Math.min(f.h - s.h, Math.round(y * f.h)))
  const [clear, gone, ratio] = readAt(f, s, X, Y)
  const pad = Math.round(s.h * SPACE)
  const busy = tables(f)(Math.max(0, X - pad), Math.max(0, Y - pad), Math.min(f.w, X + s.w + pad), Math.min(f.h, Y + s.h + pad))
  return { x, y, clear, gone, ratio, busy, verdict: onPhoto(s, clear, gone, busy), score: scoreOf(clear, gone, ratio, busy) }
}

/**
 * Every placement that leaves the clear space free, and the best of them. Near equals go to the one
 * nearer a corner or the middle line, where a designer would put it.
 */
export function bestSpot(f: Field, s: Stamp): { best: Spot | null; map: { x: number; y: number; score: number }[]; step: number } {
  const pad = Math.max(1, Math.round(s.h * SPACE)), uneven = tables(f)
  const spanX = f.w - s.w - pad * 2, spanY = f.h - s.h - pad * 2
  const map: { x: number; y: number; score: number }[] = []
  if (spanX < 0 || spanY < 0) return { best: null, map, step: 1 }
  const step = Math.max(1, Math.ceil(Math.sqrt(((spanX + 1) * (spanY + 1)) / 1600)))
  let best: Spot | null = null, top = -Infinity
  // The last row and column are always tried, whatever the step.
  const along = (span: number) => [...new Set([...Array.from({ length: Math.floor(span / step) + 1 }, (_, i) => i * step), span])]
  for (const gy of along(spanY)) {
    for (const gx of along(spanX)) {
      const X = pad + gx, Y = pad + gy
      const [clear, gone, ratio] = readAt(f, s, X, Y)
      const busy = uneven(X - pad, Y - pad, X + s.w + pad, Y + s.h + pad)
      const score = scoreOf(clear, gone, ratio, busy)
      map.push({ x: X / f.w, y: Y / f.h, score })
      const px = spanX ? gx / spanX : 0.5, py = spanY ? gy / spanY : 0.5
      const off = Math.min(px, 1 - px, Math.abs(px - 0.5)) + Math.min(py, 1 - py)
      const worth = score - off * 0.12
      if (worth > top) { top = worth; best = { x: X / f.w, y: Y / f.h, clear, gone, ratio, busy, verdict: onPhoto(s, clear, gone, busy), score } }
    }
  }
  return { best, map, step }
}
