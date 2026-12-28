// Tách nền: lifts a logo off the flat ground of its tile, in the browser, so every tile can be
// taken away as a PNG with a clear ground. Nothing is shipped for it: the tile is read into a canvas,
// the ground colour is found on the outer ring, and the pixels of that colour are made clear.
//
// `cut` is the whole method and touches no DOM (scripts/cutout-check.mjs runs it over every tile).

/**
 * What happens to ground the logo closes in (the eye of an "O", the white field of a seal):
 * "all" clears every patch, "outer" keeps every patch, and "auto" tells the two apart: a shape whose
 * closed-in ground holds more drawing (a seal, a box with lettering) is a panel and keeps its ground;
 * a shape whose closed-in ground is empty (a letter) loses it.
 */
export type CutMode = "auto" | "all" | "outer"

export type Cut = {
  /** RGBA, the same size as what came in. */
  data: Uint8ClampedArray
  /** The ground colour that was taken out. */
  ground: [number, number, number]
  /** The colour of what is left, on average: a white mark wants a dark ground behind it. */
  ink: [number, number, number]
  /** Share of the tile's rim that is the ground colour: under FLAT, the tile has no flat ground. */
  ring: number
  /** Share of the picture that was made clear. */
  gone: number
  /** Share of the picture that is ground closed in by the logo (what the two modes disagree on). */
  inner: number
  /** The picture came in with a clear ground already. */
  clear: boolean
  /** Nothing was taken out: the tile is a picture from edge to edge (a gradient, a photo, an app icon). */
  none: boolean
}

export type CutOptions = {
  mode?: CutMode
  /**
   * The ground is not one colour but shades that run into each other (a gradient, two tones): it is
   * followed in from the rim step by step, and every shade met on the way counts as ground. A number
   * is the largest step to follow (STEP when it is just `true`), for a ground with a soft shadow on it.
   */
  soft?: boolean | number
  /**
   * The tile is ground from edge to edge and the logo is the white drawn on it (a gradient app icon):
   * only the white is kept.
   */
  white?: boolean
  /** Leave the tile as it is. */
  none?: boolean
}

/** A pixel this close to the ground colour (largest channel gap) is ground. */
const TOL = 14
/** A pixel this close to the line from the ground to an ink colour is a blend of the two. */
const NEAR = 18
/** Under this share of ground on the outer ring, the tile is a picture, not a logo on a ground. */
export const FLAT = 0.5

/** Under this alpha a pixel is clear already; from SOLID up it is fully there. */
const CLEAR = 16, SOLID = 250
/** A soft ground is followed while the next pixel is this close to the last. */
const STEP = 7

const key = (px: Uint8ClampedArray, i: number) => ((px[i * 4] >> 3) << 10) | ((px[i * 4 + 1] >> 3) << 5) | (px[i * 4 + 2] >> 3)
const gap = (px: Uint8ClampedArray, i: number, c: number[]) => Math.max(Math.abs(px[i * 4] - c[0]), Math.abs(px[i * 4 + 1] - c[1]), Math.abs(px[i * 4 + 2] - c[2]))

/**
 * The tile's rim, read a little inside the first and last solid pixel of every row and column (so a
 * tile with rounded, clear corners is read along its own outline), and its colours, most common first.
 */
function rimOf(px: Uint8ClampedArray, w: number, h: number) {
  const rim: number[] = []
  const walk = (len: number, at: (k: number) => number) => {
    for (const dir of [1, -1]) {
      let k = dir > 0 ? 0 : len - 1
      while (k >= 0 && k < len && px[at(k) * 4 + 3] < SOLID) k += dir
      k += dir * 2
      if (k >= 0 && k < len && px[at(k) * 4 + 3] >= SOLID) rim.push(at(k))
    }
  }
  for (let y = 0; y < h; y++) walk(w, (x) => y * w + x)
  for (let x = 0; x < w; x++) walk(h, (y) => y * w + x)
  // A tile is solid at the middle of each side, whatever its corners do; a logo with a clear ground is not.
  let mid = 0, solid = 0
  const side = (i: number) => { mid++; if (px[i * 4 + 3] >= SOLID) solid++ }
  for (let x = Math.floor(w / 3); x < (2 * w) / 3; x++) { side(x); side((h - 1) * w + x) }
  for (let y = Math.floor(h / 3); y < (2 * h) / 3; y++) { side(y * w); side(y * w + w - 1) }

  const seen = new Map<number, number[]>()
  for (const i of rim) {
    const k = key(px, i), at = seen.get(k)
    at ? at.push(i) : seen.set(k, [i])
  }
  const colours = [...seen.values()].sort((p, q) => q.length - p.length).slice(0, 4).map((at) => {
    const rgb: [number, number, number] = [0, 0, 0]
    for (const i of at) for (let c = 0; c < 3; c++) rgb[c] += px[i * 4 + c]
    return rgb.map((v) => Math.round(v / at.length)) as [number, number, number]
  }).map((rgb) => ({ rgb, at: rim.filter((i) => gap(px, i, rgb) <= TOL) }))
  return { rim, colours, clear: solid < mid * FLAT || !rim.length }
}

/** Every pixel `from` can reach across sides through pixels that `pass`. */
function spread(n: number, w: number, from: Iterable<number>, pass: (j: number, i: number) => boolean): Uint8Array {
  const got = new Uint8Array(n), stack: number[] = []
  for (const i of from) if (!got[i]) { got[i] = 1; stack.push(i) }
  const reach = (j: number, i: number) => { if (!got[j] && pass(j, i)) { got[j] = 1; stack.push(j) } }
  while (stack.length) {
    const i = stack.pop()!, x = i % w
    if (x > 0) reach(i - 1, i)
    if (x < w - 1) reach(i + 1, i)
    if (i >= w) reach(i - w, i)
    if (i < n - w) reach(i + w, i)
  }
  return got
}

/** An island of drawing smaller than this inside closed-in ground is a speck, not drawing. */
const SPECK = 10
/** A scrap of this many pixels or fewer, left alone on cleared ground, is noise from the old ground. */
const SCRAP = 3

/**
 * The closed-in ground to keep, for "auto". Drawing is every pixel that is not ground, in pieces
 * that hang together. A piece that touches the outside and closes in ground with more drawing inside
 * is a panel: all its ground stays, with everything in it. Any other piece is a letter: its ground goes.
 */
function panels(isGround: Uint8Array, outer: Uint8Array, w: number, h: number): Uint8Array {
  const n = w * h
  const id = new Int32Array(n)
  const size: number[] = [0]
  const stack: number[] = []
  // Pieces of drawing hang together across corners; closed-in ground only across sides.
  const flood = (start: number, ground: boolean) => {
    const k = size.length
    let count = 0
    id[start] = k; stack.push(start)
    while (stack.length) {
      const i = stack.pop()!, x = i % w, y = (i - x) / w
      count++
      for (let v = -1; v <= 1; v++) {
        for (let u = -1; u <= 1; u++) {
          if ((!u && !v) || (ground && u && v)) continue
          const X = x + u, Y = y + v
          if (X < 0 || Y < 0 || X >= w || Y >= h) continue
          const j = Y * w + X
          if (id[j] || outer[j] || !isGround[j] !== !ground) continue
          id[j] = k; stack.push(j)
        }
      }
    }
    size.push(count)
  }
  for (let i = 0; i < n; i++) if (!id[i] && !outer[i]) flood(i, isGround[i] === 1)

  const sides = (i: number, f: (j: number) => void) => {
    const x = i % w
    if (x > 0) f(i - 1)
    if (x < w - 1) f(i + 1)
    if (i >= w) f(i - w)
    if (i < n - w) f(i + w)
  }
  // Drawing that touches the outside (or the rim of the picture).
  const out = new Uint8Array(size.length)
  for (let i = 0; i < n; i++) {
    if (isGround[i]) continue
    const x = i % w
    if (x === 0 || x === w - 1 || i < w || i >= n - w) out[id[i]] = 1
    else sides(i, (j) => { if (outer[j]) out[id[i]] = 1 })
  }
  // Each patch of closed-in ground: the outside piece around it, and whether it holds more drawing.
  const around = new Int32Array(size.length), holds = new Uint8Array(size.length)
  for (let i = 0; i < n; i++) {
    if (!isGround[i] || outer[i]) continue
    sides(i, (j) => {
      if (isGround[j]) return
      if (out[id[j]]) around[id[i]] = id[j]
      else if (size[id[j]] >= SPECK) holds[id[i]] = 1
    })
  }
  const panel = new Uint8Array(size.length)
  for (let k = 1; k < size.length; k++) if (holds[k] && around[k]) panel[around[k]] = 1
  const keep = new Uint8Array(n)
  for (let i = 0; i < n; i++) if (isGround[i] && !outer[i] && (!around[id[i]] || panel[around[id[i]]])) keep[i] = 1
  return keep
}

/** Keeps the white of a tile and clears the rest: how white a pixel is, against the darkest ground within four pixels. */
function whiteOf(px: Uint8ClampedArray, w: number, h: number): Uint8ClampedArray {
  const n = w * h, R = 4
  const low = new Uint8Array(n), row = new Uint8Array(n), floor = new Uint8Array(n)
  for (let i = 0; i < n; i++) low[i] = Math.min(px[i * 4], px[i * 4 + 1], px[i * 4 + 2])
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let m = 255; for (let u = Math.max(0, x - R); u <= Math.min(w - 1, x + R); u++) m = Math.min(m, low[y * w + u]); row[y * w + x] = m }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let m = 255; for (let v = Math.max(0, y - R); v <= Math.min(h - 1, y + R); v++) m = Math.min(m, row[v * w + x]); floor[y * w + x] = m }
  const out = new Uint8ClampedArray(n * 4)
  for (let i = 0; i < n; i++) {
    const a = floor[i] > 215 ? (low[i] > 235 ? 1 : 0) : Math.min(1, Math.max(0, (low[i] - floor[i] - 48) / Math.max(40, 200 - floor[i])))
    out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 255
    out[i * 4 + 3] = Math.round(a * px[i * 4 + 3])
  }
  return out
}

export function cut(px: Uint8ClampedArray, w: number, h: number, { mode = "auto", soft = false, white = false, none = false }: CutOptions = {}): Cut {
  const n = w * h
  if (white && !none) {
    const data = whiteOf(px, w, h)
    // White round the outside (the corners round an app icon) is not the logo.
    const isWhite = (i: number) => px[i * 4 + 3] >= CLEAR && gap(px, i, [255, 255, 255]) <= TOL
    const rimNow = rimOf(px, w, h).rim
    const outside = spread(n, w, rimNow.filter(isWhite), isWhite)
    for (let i = 0; i < n; i++) if (outside[i]) data[i * 4 + 3] = 0
    let clearNow = 0
    for (let i = 0; i < n; i++) if (data[i * 4 + 3] < CLEAR) clearNow++
    return { data, ground: [0, 0, 0], ink: [255, 255, 255], ring: 1, gone: clearNow / n, inner: 0, clear: false, none: false }
  }
  const out = new Uint8ClampedArray(px)
  const { rim, colours, clear } = rimOf(px, w, h)
  const edge: number[] = []
  for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x)
  for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1)
  const same = (i: number, c: number[]) => px[i * 4 + 3] >= CLEAR && gap(px, i, c) <= TOL
  const inkOf = (): [number, number, number] => {
    let r = 0, g = 0, b = 0, a = 0
    for (let p = 0; p < n * 4; p += 4) { const k = out[p + 3]; r += out[p] * k; g += out[p + 1] * k; b += out[p + 2] * k; a += k }
    return a ? [Math.round(r / a), Math.round(g / a), Math.round(b / a)] : [0, 0, 0]
  }
  const still = (ground: [number, number, number], ring: number, isClear: boolean): Cut => ({ data: out, ground, ink: inkOf(), ring, gone: 0, inner: 0, clear: isClear, none: !isClear })
  if (clear) return still([255, 255, 255], 0, true)

  // 1. The ground. Each rim colour is followed in from the rim; the one that covers most is the
  //    ground. Another that fills three corners or more is a frame or the corners round an app icon,
  //    and goes too. Anything else on the rim is the logo running off the tile, and stays.
  const isGround = new Uint8Array(n)
  /** Ground of a second colour (a frame, the corners round an app icon), and that colour. */
  const second = new Uint8Array(n)
  let B2: [number, number, number] | null = null
  const seeds = [...edge]
  let B = colours[0].rgb, ring = 0
  if (soft) {
    const step = soft === true ? STEP : soft
    seeds.push(...rim)
    const far = spread(n, w, [...edge, ...rim].filter((i) => px[i * 4 + 3] >= CLEAR), (j, i) => px[j * 4 + 3] >= CLEAR && Math.max(Math.abs(px[j * 4] - px[i * 4]), Math.abs(px[j * 4 + 1] - px[i * 4 + 1]), Math.abs(px[j * 4 + 2] - px[i * 4 + 2])) <= step)
    const shades = new Uint8Array(32768)
    for (let i = 0; i < n; i++) if (far[i]) shades[key(px, i)] = 1
    for (let i = 0; i < n; i++) if (far[i] || px[i * 4 + 3] < CLEAR || shades[key(px, i)]) isGround[i] = 1
    ring = rim.filter((i) => isGround[i]).length / rim.length
  } else {
    const fields = colours.filter((c) => c.at.length >= rim.length * 0.04).map((c) => {
      const got = spread(n, w, c.at, (j) => same(j, c.rgb))
      let size = 0
      for (let i = 0; i < n; i++) size += got[i]
      const m = Math.max(4, Math.round(w * 0.04)), M = Math.max(4, Math.round(h * 0.04))
      let corners = 0
      for (const [cx, cy] of [[0, 0], [w - m, 0], [0, h - M], [w - m, h - M]]) {
        let hit = false
        for (let y = cy; y < cy + M && !hit; y++) for (let x = cx; x < cx + m; x++) if (got[y * w + x]) { hit = true; break }
        if (hit) corners++
      }
      return { ...c, got, size, corners }
    }).sort((p, q) => q.size - p.size)
    const main = fields[0]
    B = main.rgb
    ring = main.at.length / rim.length
    if (none || ring < FLAT) return still(B, ring, false)
    for (let i = 0; i < n; i++) if (px[i * 4 + 3] < CLEAR || gap(px, i, B) <= TOL) isGround[i] = 1
    seeds.push(...main.at)
    for (const f of fields.slice(1)) if (f.corners >= 3) { B2 = f.rgb; seeds.push(...f.at); for (let i = 0; i < n; i++) if (f.got[i]) isGround[i] = second[i] = 1 }
  }
  if (none) return still(B, ring, false)

  // 2. The ground the outside can reach, and the ground the logo closes in.
  const outer = spread(n, w, seeds.filter((i) => isGround[i]), (j) => isGround[j] === 1)
  let inner = 0
  for (let i = 0; i < n; i++) if (isGround[i] && !outer[i]) inner++
  const kept = mode === "auto" && inner ? panels(isGround, outer, w, h) : null
  const gone = mode === "outer" || !inner ? outer.slice() : kept ? outer.map((o, i) => o || (isGround[i] && !kept[i] ? 1 : 0)) : isGround.slice()

  // What is left in scraps goes too: a speck of a few pixels, a sliver along the picture's edge, and
  // on a soft ground the creases of its pattern, which hang on the edge. Where two grounds meet (the
  // corners round an app icon), the seam between them is a blend of the two and belongs to neither.
  if (!soft && B2) {
    const ab = [B2[0] - B[0], B2[1] - B[1], B2[2] - B[2]], len = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2]
    const seam: number[] = []
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x
        if (gone[i] || isGround[i]) continue
        let one = false, two = false
        for (let v = Math.max(0, y - 2); v <= Math.min(h - 1, y + 2); v++) for (let u = Math.max(0, x - 2); u <= Math.min(w - 1, x + 2); u++) { const j = v * w + u; if (gone[j]) second[j] ? (two = true) : (one = true) }
        if (!one || !two) continue
        const d = [px[i * 4] - B[0], px[i * 4 + 1] - B[1], px[i * 4 + 2] - B[2]]
        const t = Math.min(1, Math.max(0, (d[0] * ab[0] + d[1] * ab[1] + d[2] * ab[2]) / len))
        const e = [d[0] - t * ab[0], d[1] - t * ab[1], d[2] - t * ab[2]]
        if (e[0] * e[0] + e[1] * e[1] + e[2] * e[2] <= NEAR * NEAR) seam.push(i)
      }
    }
    for (const i of seam) gone[i] = 1
  }
  {
    const id = new Int32Array(n), drop: number[] = [0]
    const stack: number[] = []
    for (let s0 = 0; s0 < n; s0++) {
      if (gone[s0] || id[s0]) continue
      const k = drop.length
      const sum = [0, 0, 0]
      let size = 0, deep = 0, seam = B2 !== null
      id[s0] = k; stack.push(s0)
      while (stack.length) {
        const i = stack.pop()!, x = i % w, y = (i - x) / w
        size++
        deep = Math.max(deep, Math.min(x, y, w - 1 - x, h - 1 - y))
        for (let c = 0; c < 3; c++) sum[c] += px[i * 4 + c]
        // A scrap of the seam between two grounds lies along the second one, in a blend of the two.
        if (seam && B2) {
          const ab = [B2[0] - B[0], B2[1] - B[1], B2[2] - B[2]], d = [px[i * 4] - B[0], px[i * 4 + 1] - B[1], px[i * 4 + 2] - B[2]]
          const t = Math.min(1, Math.max(0, (d[0] * ab[0] + d[1] * ab[1] + d[2] * ab[2]) / (ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2] || 1)))
          const e = [d[0] - t * ab[0], d[1] - t * ab[1], d[2] - t * ab[2]]
          let by = e[0] * e[0] + e[1] * e[1] + e[2] * e[2] <= 4 * NEAR * NEAR
          if (by) {
            by = false
            for (let v = Math.max(0, y - 3); v <= Math.min(h - 1, y + 3) && !by; v++) for (let u = Math.max(0, x - 3); u <= Math.min(w - 1, x + 3); u++) if (second[v * w + u]) { by = true; break }
          }
          seam = by
        }
        for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) {
          const X = x + u, Y = y + v
          if (X < 0 || Y < 0 || X >= w || Y >= h) continue
          const j = Y * w + X
          if (!gone[j] && !id[j]) { id[j] = k; stack.push(j) }
        }
      }
      // On a soft ground, a small piece in a shade of the ground itself is a crease of its pattern.
      const shade = soft && size < n * 0.01 && colours.some((c) => Math.max(Math.abs(sum[0] / size - c.rgb[0]), Math.abs(sum[1] / size - c.rgb[1]), Math.abs(sum[2] / size - c.rgb[2])) <= 72)
      drop.push(size <= SCRAP || deep <= 3 || (seam && size < n * 0.0004) || shade ? 1 : 0)
    }
    for (let i = 0; i < n; i++) if (id[i] && drop[id[i]]) gone[i] = 1
  }

  // 3. Clear it.
  let count = 0
  for (let i = 0; i < n; i++) if (gone[i]) { out[i * 4 + 3] = 0; count++ }

  // 4. The edge: a pixel within two of the cleared ground that sits on the line from that ground to
  //    a stronger ink beside it is a blend of the two, so it becomes that ink, part clear. This keeps
  //    the smooth edge and leaves no rim of the old ground.
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (gone[i] || isGround[i]) continue
      const x0 = Math.max(0, x - 2), x1 = Math.min(w - 1, x + 2), y0 = Math.max(0, y - 2), y1 = Math.min(h - 1, y + 2)
      // The ground just here (a soft ground changes from place to place).
      let gr = 0, gg = 0, gb = 0, near = 0
      for (let v = y0; v <= y1; v++) for (let u = x0; u <= x1; u++) { const j = v * w + u; if (gone[j] && px[j * 4 + 3] >= CLEAR) { gr += px[j * 4]; gg += px[j * 4 + 1]; gb += px[j * 4 + 2]; near++ } }
      if (!near) continue
      gr /= near; gg /= near; gb /= near
      const p = i * 4
      const dr = px[p] - gr, dg = px[p + 1] - gg, db = px[p + 2] - gb
      let best = 1, ink = -1
      for (let v = y0; v <= y1; v++) {
        for (let u = x0; u <= x1; u++) {
          const j = v * w + u
          if (j === i || isGround[j]) continue
          const q = j * 4
          const fr = px[q] - gr, fg = px[q + 1] - gg, fb = px[q + 2] - gb
          const len = fr * fr + fg * fg + fb * fb
          if (len < 900) continue
          const a = (dr * fr + dg * fg + db * fb) / len
          if (a >= best || a < 0) continue
          const er = dr - a * fr, eg = dg - a * fg, eb = db - a * fb
          if (er * er + eg * eg + eb * eb > NEAR * NEAR) continue
          best = a; ink = q
        }
      }
      if (ink < 0 || best > 0.96) continue
      out[p] = px[ink]; out[p + 1] = px[ink + 1]; out[p + 2] = px[ink + 2]
      out[p + 3] = best < 0.04 ? 0 : Math.round(best * px[p + 3])
    }
  }
  return { data: out, ground: B, ink: inkOf(), ring, gone: count / n, inner: inner / n, clear: false, none: false }
}

/**
 * Tiles that need a hand. Every tile was cut and looked at (12/2026); these are the ones the plain
 * method got wrong. A new tile only needs a line here when its cut looks wrong on its page.
 */
export const TILES: Partial<Record<string, CutOptions>> = {
  // App icons and tiles on a shaded or two-tone ground.
  netflix: { soft: true }, spotify: { soft: true }, traveloka: { soft: true }, "xanh-sm": { soft: true },
  aeon: { soft: true }, petrolimex: { soft: true }, "bamboo-airways": { soft: true },
  // The card's soft shadow sits on the ground.
  familymart: { soft: 16 },
  // A white glyph on a gradient.
  instagram: { white: true },
  // The white symbol is the logo, not the eye of a letter.
  electrolux: { mode: "outer" },
  // A face drawn in outline: its white is skin, not ground.
  "lau-phan": { mode: "outer" },
  // Letters that hang out of their box: clear them all, not only the ones that reach the outside.
  vaa: { mode: "all" },
  // A picture from edge to edge: there is no ground to take out.
  "fpt-shop": { none: true }, katinat: { none: true }, "phe-la": { none: true }, starbucks: { none: true },
}

/** A picture with its ground taken out, as a PNG file. */
export type CutFile = Pick<Cut, "ground" | "ink" | "inner" | "clear" | "none"> & { blob: Blob; url: string; width: number; height: number }

const files = new Map<string, Promise<CutFile>>()

/** The picture at `src` with its ground taken out (made once per picture and mode, in the browser). */
export function cutFile(src: string, options: CutOptions = {}): Promise<CutFile> {
  const k = `${src}|${options.mode ?? "auto"}`
  let made = files.get(k)
  if (!made) {
    made = (async () => {
      const img = new Image()
      img.decoding = "async"
      // Brand tiles come from jsDelivr: asked for with CORS, so the canvas can be read back.
      img.crossOrigin = "anonymous"
      img.src = src
      await img.decode()
      const w = img.naturalWidth || 512, h = img.naturalHeight || 512
      const c = document.createElement("canvas")
      c.width = w; c.height = h
      const ctx = c.getContext("2d", { willReadFrequently: true })!
      ctx.drawImage(img, 0, 0, w, h)
      const picture = ctx.getImageData(0, 0, w, h)
      const { data, ground, ink, inner, clear, none } = cut(picture.data, w, h, options)
      picture.data.set(data)
      ctx.putImageData(picture, 0, 0)
      const blob = await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("no PNG"))), "image/png"))
      return { ground, ink, inner, clear, none, blob, url: URL.createObjectURL(blob), width: w, height: h }
    })()
    files.set(k, made)
    made.catch(() => files.delete(k))
  }
  return made
}

/** A picture's ground, scale and shift (in its own widths) that seat its mark in a circle, and the part of it that
 *  shows, [left, top, right, bottom], when not all of it does: content/brand-round.json. */
export type RoundFit = [ground: string, scale: number, x: number, y: number, clip?: [number, number, number, number]]

/** A brand's round icon as an SVG: its 512 × 512 tile, whole and unchanged, seated in a circle. */
export function roundSvg(tile: string, id: string, fit?: RoundFit): string {
  const n = (v: number) => +v.toFixed(2), c = `vnl-${id}-circle`, svg = tile.trim()
  const [open, attrs] = /^<svg([^>]*)>/.exec(svg)!
  const [vx, vy, w] = (/viewBox="([^"]+)"/.exec(attrs)?.[1] ?? "0 0 512 512").split(/[\s,]+/).map(Number)
  const own = attrs.replace(/\s(?:xmlns|width|height|viewBox)="[^"]*"/g, "")
  // The tile stays where it is and the view moves to the circle: no transform, nothing to go wrong in other viewers.
  const [ground, s, x, y, clip] = fit ?? ["", 1, 0, 0]
  const d = w / s, left = vx + w * (0.5 - (0.5 + x) / s), top = vy + w * (0.5 - (0.5 + y) / s)
  const part = clip && `<clipPath id="${c}-part"><path d="M${n(vx + clip[0] * w)} ${n(vy + clip[1] * w)}H${n(vx + clip[2] * w)}V${n(vy + clip[3] * w)}H${n(vx + clip[0] * w)}z"/></clipPath>`
  const art = `<g${own}${part ? ` clip-path="url(#${c}-part)"` : ""}>${svg.slice(open.length, -"</svg>".length)}</g>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="${n(left)} ${n(top)} ${n(d)} ${n(d)}"><defs><clipPath id="${c}"><circle cx="${n(left + d / 2)}" cy="${n(top + d / 2)}" r="${n(d / 2)}"/></clipPath>${part ?? ""}</defs><g clip-path="url(#${c})">${ground && `<path fill="${ground}" d="M${n(left)} ${n(top)}h${n(d)}v${n(d)}h${n(-d)}z"/>`}${art}</g></svg>`
}

/** An SVG (its text, or where it is) drawn as a PNG `size` pixels wide, on a clear ground. */
export async function svgPng(svg: { text: string } | { src: string }, size: number, round: boolean | RoundFit = false): Promise<Blob> {
  const url = "src" in svg ? svg.src : URL.createObjectURL(new Blob([svg.text], { type: "image/svg+xml" }))
  try {
    const img = new Image()
    // A file from jsDelivr is asked for with CORS, so the canvas can be saved.
    img.crossOrigin = "anonymous"
    img.src = url
    await img.decode()
    const ratio = img.naturalWidth && img.naturalHeight ? img.naturalHeight / img.naturalWidth : 1
    const c = document.createElement("canvas")
    c.width = size; c.height = Math.round(size * ratio)
    const ctx = c.getContext("2d")!
    // A round icon: everything outside the circle stays clear.
    if (round) { ctx.beginPath(); ctx.arc(c.width / 2, c.height / 2, Math.min(c.width, c.height) / 2, 0, Math.PI * 2); ctx.clip() }
    if (Array.isArray(round)) {
      const [ground, s, x, y, clip] = round
      const left = c.width * (0.5 + x - s / 2), top = c.height * (0.5 + y - s / 2), w = c.width * s, h = c.height * s
      ctx.fillStyle = ground; ctx.fillRect(0, 0, c.width, c.height)
      if (clip) { ctx.beginPath(); ctx.rect(left + clip[0] * w, top + clip[1] * h, (clip[2] - clip[0]) * w, (clip[3] - clip[1]) * h); ctx.clip() }
      ctx.drawImage(img, left, top, w, h)
    } else ctx.drawImage(img, 0, 0, c.width, c.height)
    return await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("no PNG"))), "image/png"))
  } finally {
    if (!("src" in svg)) URL.revokeObjectURL(url)
  }
}
