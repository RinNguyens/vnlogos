// Logo prints: what tells one logo from another when the file has been stretched, recoloured, shrunk,
// put on a white box or saved as a JPEG. Used by /check/ (which logo is this file, and what happened to
// it) and by scripts/web-assets.mjs, which prints the whole library once per build.
//
// No imports and no DOM, so Node runs it as it is (scripts/test-logo-print.mjs measures it).
//
// How a picture becomes a print:
//   1. The ground is found on the rim, or taken as white (black for a white logo) when it is clear.
//   2. The mark is every pixel that is not ground, and its box is measured to a fraction of a pixel.
//   3. The box is read as a square grid, whatever its shape, so a stretched file has the same print as
//      the original. The box's own width over height is kept beside it, and gives the stretch away.
// A print has two layers: how much mark is in each cell, and how dark the mark is there (two round
// logos have the same outline; what is inside tells them apart).

export type Pixels = { data: Uint8ClampedArray | Uint8Array; w: number; h: number }
export type Rgb = [number, number, number]
/** The mark's box in pixels, to a fraction. */
export type Box = { x: number; y: number; w: number; h: number }

export type Mark = {
  box: Box
  /** The ground's colour, or null when the picture came in with a clear ground. */
  ground: Rgb | null
  /** What the mark was read against: the ground, or the white or black put under a clear picture. */
  under: Rgb
  /**
   * How much each pixel belongs to the mark, 0 to 1: its gap from the ground over the mark's own strongest
   * gap. In proportion, so a thin stroke that a small file has blurred over two pixels still adds up to
   * the same ink.
   */
  ink: Float32Array
  w: number
  h: number
  /** The picture on `under`, as RGB. */
  rgb: Uint8ClampedArray
}
export type Print = { n: number; ratio: number; ink: Float32Array; tone: Float32Array }

/** A pixel this close to the ground (largest channel gap) is ground; FULL further on, it is all mark. */
const NEAR = 18, FULL = 46
/** Under this gap a pixel is noise, not a faint edge. */
const NOISE = 8
/** How far a JPEG's ringing sets a blend back beside a hard edge. */
const RING = 24

const gap = (a: ArrayLike<number>, i: number, c: Rgb) => Math.max(Math.abs(a[i] - c[0]), Math.abs(a[i + 1] - c[1]), Math.abs(a[i + 2] - c[2]))

/** The most common colour in a list of pixels, and the share of them that have it. */
function common(rgb: Uint8ClampedArray, at: number[]): { colour: Rgb; share: number } {
  const seen = new Map<number, number[]>()
  for (const i of at) {
    const k = ((rgb[i] >> 4) << 8) | ((rgb[i + 1] >> 4) << 4) | (rgb[i + 2] >> 4)
    const s = seen.get(k) ?? [0, 0, 0, 0]
    s[0]++; s[1] += rgb[i]; s[2] += rgb[i + 1]; s[3] += rgb[i + 2]
    seen.set(k, s)
  }
  let best = [1, 255, 255, 255]
  let n = 0
  for (const s of seen.values()) if (s[0] > n) { best = s; n = s[0] }
  const colour: Rgb = [best[1] / best[0], best[2] / best[0], best[3] / best[0]].map(Math.round) as Rgb
  return { colour, share: at.length ? at.filter((i) => gap(rgb, i, colour) <= NEAR).length / at.length : 0 }
}

/** The pixels along the middle of each side of a box, a little inside it: a rounded corner is left out. */
function sides(w: number, b: { x0: number; y0: number; x1: number; y1: number }, inset: number): number[] {
  const at: number[] = []
  const bw = b.x1 - b.x0, bh = b.y1 - b.y0
  for (let x = Math.round(b.x0 + bw * 0.25); x < b.x0 + bw * 0.75; x++) at.push(((b.y0 + inset) * w + x) * 3, ((b.y1 - 1 - inset) * w + x) * 3)
  for (let y = Math.round(b.y0 + bh * 0.25); y < b.y0 + bh * 0.75; y++) at.push((y * w + b.x0 + inset) * 3, (y * w + b.x1 - 1 - inset) * 3)
  return at
}

const flatten = (p: Pixels, under: Rgb) => {
  const rgb = new Uint8ClampedArray(p.w * p.h * 3)
  for (let i = 0, j = 0; j < rgb.length; i += 4, j += 3) {
    const a = p.data[i + 3] / 255
    for (let c = 0; c < 3; c++) rgb[j + c] = p.data[i + c] * a + under[c] * (1 - a)
  }
  return rgb
}

/** The first and last place along an axis the mark reaches, to a fraction of a pixel; null when there is none. */
function reach(peak: Float32Array, from: number, to: number): [number, number] | null {
  let a = from, b = to - 1
  while (a <= b && peak[a] < 0.5) a++
  while (b >= a && peak[b] < 0.5) b--
  if (a > b) return null
  return [a - (a > from ? peak[a - 1] : 0), b + 1 + (b < to - 1 ? peak[b + 1] : 0)]
}

/** The mark inside a part of a picture, read against one ground colour. */
function read(rgb: Uint8ClampedArray, w: number, h: number, under: Rgb, ground: Rgb | null, part: { x0: number; y0: number; x1: number; y1: number }): Mark | null {
  const ink = new Float32Array(w * h), cols = new Float32Array(w), rows = new Float32Array(h)
  const count = new Uint32Array(256)
  let marked = 0
  for (let y = part.y0; y < part.y1; y++) {
    for (let x = part.x0; x < part.x1; x++) {
      const g = gap(rgb, (y * w + x) * 3, under)
      if (g <= NOISE) continue
      ink[y * w + x] = g
      const v = Math.min(1, Math.max(0, (g - NEAR) / FULL))
      if (v > cols[x]) cols[x] = v
      if (v > rows[y]) rows[y] = v
      if (g > NEAR) { count[Math.min(255, Math.round(g))]++; marked++ }
    }
  }
  // The strongest gap that a tenth of the mark reaches: one odd pixel does not set it.
  let strong = 255
  for (let left = marked * 0.1; strong > NEAR + 1 && (left -= count[strong]) > 0; strong--);
  for (let i = 0; i < ink.length; i++) if (ink[i]) ink[i] = Math.min(1, ink[i] / strong)
  const xs = reach(cols, part.x0, part.x1), ys = reach(rows, part.y0, part.y1)
  if (!xs || !ys) return null
  return { box: { x: xs[0], y: ys[0], w: xs[1] - xs[0], h: ys[1] - ys[0] }, ground, under, ink, w, h, rgb }
}

/** Whether a picture's rim is clear: a logo cut out of its ground. */
export function isClear(p: Pixels) {
  let clear = 0, n = 0
  const at = (i: number) => { n++; if (p.data[i * 4 + 3] < 128) clear++ }
  for (let x = 0; x < p.w; x++) { at(x); at((p.h - 1) * p.w + x) }
  for (let y = 0; y < p.h; y++) { at(y * p.w); at(y * p.w + p.w - 1) }
  return clear > n * 0.3
}
/** Whether any of a picture is clear. A tight SVG can touch all four sides and still have no ground. */
function hasClear(p: Pixels) {
  let clear = 0
  for (let i = 3; i < p.data.length; i += 4) if (p.data[i] < 128) clear++
  return clear > p.w * p.h * 0.02
}

/**
 * The marks a picture may hold, the likeliest first. A clear picture is read on white and on black
 * (a white logo only shows on black). A mark that is itself a tile, a coloured square with the logo on
 * it, is read from inside instead: its own colour is then the ground, since a square says nothing.
 */
export function marksOf(p: Pixels): Mark[] {
  const { w, h } = p
  const whole = { x0: 0, y0: 0, x1: w, y1: h }
  const out: Mark[] = []
  const add = (m: Mark | null) => { if (m && m.box.w >= 4 && m.box.h >= 4) { out.push(m); return true } return false }
  const inside = (m: Mark | null) => {
    if (!m || peel(m)) return
    add(m)
  }
  /** Reads a tile from inside; false when the mark is not one. */
  const peel = (m: Mark) => {
    const b = { x0: Math.max(0, Math.round(m.box.x)), y0: Math.max(0, Math.round(m.box.y)), x1: Math.min(w, Math.round(m.box.x + m.box.w)), y1: Math.min(h, Math.round(m.box.y + m.box.h)) }
    const inset = Math.max(1, Math.round(Math.min(b.x1 - b.x0, b.y1 - b.y0) * 0.03))
    if (b.x1 - b.x0 < 12 || b.y1 - b.y0 < 12) return false
    const { colour, share } = common(m.rgb, sides(w, b, inset))
    if (share < 0.6 || gap(colour, 0, m.under) <= NEAR) return false
    // Outside the tile's own rounded corners the old ground shows: it counts as the tile's.
    const rgb = m.rgb.slice()
    spreadFrom(rgb, w, b, m.under, colour)
    // A rim that is only mostly one colour (a noisy JPEG, a logo that reaches the edge) is read both ways.
    return add(read(rgb, w, h, colour, colour, { x0: b.x0 + inset, y0: b.y0 + inset, x1: b.x1 - inset, y1: b.y1 - inset })) && share >= 0.85
  }
  if (hasClear(p)) {
    for (const under of [[255, 255, 255], [0, 0, 0]] as Rgb[]) inside(read(flatten(p, under), w, h, under, null, whole))
    return out
  }
  const rgb = flatten(p, [255, 255, 255])
  // A tile with rounded corners fills the picture: its corners show the page it was saved on.
  const edge = common(rgb, sides(w, whole, Math.min(2, Math.floor(Math.min(w, h) / 20)))), corner = common(rgb, corners(w, h))
  const tile = edge.share >= 0.85 && gap(edge.colour, 0, corner.colour) > NEAR
  if (tile) spreadFrom(rgb, w, whole, corner.colour, edge.colour)
  const { colour } = tile ? edge : common(rgb, [...sides(w, whole, 0), ...corners(w, h)])
  inside(read(rgb, w, h, colour, colour, whole))
  return out
}

const corners = (w: number, h: number) => {
  const at: number[] = [], m = Math.max(1, Math.round(Math.min(w, h) * 0.04))
  for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) at.push((y * w + x) * 3, (y * w + w - 1 - x) * 3, ((h - 1 - y) * w + x) * 3, ((h - 1 - y) * w + w - 1 - x) * 3)
  return at
}

/**
 * Paints what the corners of a box can reach through the `old` colour in `now`, and the blend between the
 * two along a rounded edge: from the old colour on, each step must be nearer to `now` than the last (a
 * JPEG's ringing may set it back a little).
 */
function spreadFrom(rgb: Uint8ClampedArray, w: number, b: { x0: number; y0: number; x1: number; y1: number }, old: Rgb, now: Rgb) {
  const stack = [b.x0, b.y0, 999, b.x1 - 1, b.y0, 999, b.x0, b.y1 - 1, 999, b.x1 - 1, b.y1 - 1, 999]
  while (stack.length) {
    const from = stack.pop()!, y = stack.pop()!, x = stack.pop()!
    if (x < b.x0 || y < b.y0 || x >= b.x1 || y >= b.y1) continue
    const i = (y * w + x) * 3, left = gap(rgb, i, now), isOld = gap(rgb, i, old) <= NEAR
    if (left <= NOISE || (left > from + RING && !isOld)) continue
    rgb[i] = now[0]; rgb[i + 1] = now[1]; rgb[i + 2] = now[2]
    for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) stack.push(x + u, y + v, isOld ? left : Math.min(from, left))
  }
}

const luma = (r: number, g: number, b: number) => (0.299 * r + 0.587 * g + 0.114 * b) / 255

/** A mark's print on an n × n grid. */
export function printOf(m: Mark, n: number): Print {
  const ink = new Float32Array(n * n), tone = new Float32Array(n * n)
  const { box, w, h } = m
  const cw = box.w / n, ch = box.h / n
  for (let gy = 0; gy < n; gy++) {
    const y0 = box.y + gy * ch, y1 = y0 + ch
    for (let gx = 0; gx < n; gx++) {
      const x0 = box.x + gx * cw, x1 = x0 + cw
      let sum = 0, dark = 0, area = 0
      for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, y1); y++) {
        const wy = Math.min(y + 1, y1) - Math.max(y, y0)
        for (let x = Math.max(0, Math.floor(x0)); x < Math.min(w, x1); x++) {
          const a = wy * (Math.min(x + 1, x1) - Math.max(x, x0)), i = y * w + x, v = m.ink[i] * a
          area += a
          if (v) { sum += v; dark += v * luma(m.rgb[i * 3], m.rgb[i * 3 + 1], m.rgb[i * 3 + 2]) }
        }
      }
      ink[gy * n + gx] = area ? sum / area : 0
      tone[gy * n + gx] = sum ? dark / sum : 0
    }
  }
  return { n, ratio: box.w / box.h, ink, tone }
}

/**
 * How alike two prints are, 0 to 1. The outline: what both cover over what either covers. The inside:
 * how the light and dark of the mark rise and fall together, when both have any (a one-colour version
 * of a logo has none, and is judged by its outline alone).
 */
export function alike(a: Print, b: Print): number {
  let lo = 0, hi = 0
  let sw = 0, sa = 0, sb = 0
  for (let i = 0; i < a.ink.length; i++) {
    const p = a.ink[i], q = b.ink[i]
    lo += Math.min(p, q); hi += Math.max(p, q)
    const k = Math.min(p, q)
    sw += k; sa += k * a.tone[i]; sb += k * b.tone[i]
  }
  const outline = hi ? lo / hi : 0
  if (!sw) return 0
  let va = 0, vb = 0, cov = 0
  for (let i = 0; i < a.ink.length; i++) {
    const k = Math.min(a.ink[i], b.ink[i]), p = a.tone[i] - sa / sw, q = b.tone[i] - sb / sw
    va += k * p * p; vb += k * q * q; cov += k * p * q
  }
  va = Math.sqrt(va / sw); vb = Math.sqrt(vb / sw)
  const FLAT = 0.04
  if (va < FLAT && vb < FLAT) return outline
  // One is flat and the other is not: a one-colour copy, or another logo with the same outline. A full
  // disc or square is an outline many logos share, so it counts for less the fuller it is.
  if (va < FLAT || vb < FLAT) return outline * Math.min(0.96, 1.5 - hi / a.ink.length)
  const inside = Math.abs(cov / sw / (va * vb))
  return outline * (0.7 + 0.3 * inside)
}

// ---- The library's prints, as they are shipped: 4 bits a cell, both layers, then the ratio.
export const GRID = 8
/** Bytes per print: the two layers, and the ratio's logarithm in two bytes. */
export const PRINT_BYTES = GRID * GRID + 2

export function packPrint(p: Print): Uint8Array {
  const out = new Uint8Array(PRINT_BYTES)
  for (let i = 0; i < p.ink.length; i++) out[i] = (Math.round(p.ink[i] * 15) << 4) | Math.round(p.tone[i] * 15)
  const r = Math.round((Math.log2(p.ratio) + 8) * 4096)
  out[GRID * GRID] = r >> 8; out[GRID * GRID + 1] = r & 255
  return out
}
export function unpackPrint(bytes: Uint8Array, at: number): Print {
  const n = GRID * GRID, ink = new Float32Array(n), tone = new Float32Array(n)
  for (let i = 0; i < n; i++) { ink[i] = (bytes[at + i] >> 4) / 15; tone[i] = (bytes[at + i] & 15) / 15 }
  return { n: GRID, ratio: 2 ** (((bytes[at + n] << 8) | bytes[at + n + 1]) / 4096 - 8), ink, tone }
}
