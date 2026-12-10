// The Studio's generators. Each returns a complete SVG string, so what is on the stage is exactly
// what Copy and Download hand over.

/** Small seeded random (mulberry32): the same seed gives the same art. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const f = (n: number) => +n.toFixed(2)
const XMLNS = 'xmlns="http://www.w3.org/2000/svg"'

// ---------- Backgrounds ----------
export type Pattern = "song-nuoc" | "gach-bong" | "tho-cam" | "trong-dong" | "cham"
export type BgOpts = { pattern: Pattern; fg: string; bg: string; scale: number; weight: number; opacity: number; seed: number }

/** One tile of a repeating pattern: [width, height, inner markup]. */
function tile(o: BgOpts): [number, number, string] {
  const s = o.scale, w = o.weight
  const line = `fill="none" stroke="${o.fg}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`
  if (o.pattern === "song-nuoc") {
    // Water waves as on Lý–Trần stone: rows of nested arcs, each row half a step across.
    const arcs = (cx: number, cy: number) => [1, 0.72, 0.44, 0.18].map((k) => `<path d="M${f(cx - s * k)} ${f(cy)}a${f(s * k)} ${f(s * k)} 0 0 1 ${f(2 * s * k)} 0"/>`).join("")
    return [2 * s, s, `<g ${line}>${arcs(s, s)}${arcs(0, s / 2)}${arcs(2 * s, s / 2)}${arcs(s, 0)}</g>`]
  }
  if (o.pattern === "gach-bong") {
    // Cement tile: a four-petal flower in the middle, quarter flowers in the corners, a diamond between.
    const c = s / 2, p = s * 0.34
    const petal = (cx: number, cy: number, r: number) => [0, 90, 180, 270].map((a) => `<path transform="rotate(${a} ${f(cx)} ${f(cy)})" d="M${f(cx)} ${f(cy)}q${f(r * 0.55)} ${f(-r * 0.5)} 0 ${f(-r)}q${f(-r * 0.55)} ${f(r * 0.5)} 0 ${f(r)}Z"/>`).join("")
    return [s, s, `<g ${line}>${petal(c, c, p)}${[[0, 0], [s, 0], [0, s], [s, s]].map(([x, y]) => petal(x, y, p * 0.8)).join("")}<path d="M${f(c)} ${f(s * 0.06)}L${f(s * 0.94)} ${f(c)}L${f(c)} ${f(s * 0.94)}L${f(s * 0.06)} ${f(c)}Z"/><circle cx="${f(c)}" cy="${f(c)}" r="${f(s * 0.05)}" fill="${o.fg}" stroke="none"/></g>`]
  }
  if (o.pattern === "tho-cam") {
    // Brocade bands: nested diamonds, then a zigzag, then a row of small squares, as on a loom.
    const h = s * 1.5, d = s / 2
    const diamond = (k: number) => `<path d="M${f(d)} ${f(d - d * k)}L${f(d + d * k)} ${f(d)}L${f(d)} ${f(d + d * k)}L${f(d - d * k)} ${f(d)}Z"/>`
    const zig = `<path d="M0 ${f(s * 1.2)}L${f(s / 4)} ${f(s * 1.08)}L${f(s / 2)} ${f(s * 1.2)}L${f(s * 0.75)} ${f(s * 1.08)}L${f(s)} ${f(s * 1.2)}"/>`
    const dots = [0.25, 0.75].map((x) => `<rect x="${f(s * x - s * 0.04)}" y="${f(s * 1.32)}" width="${f(s * 0.08)}" height="${f(s * 0.08)}" fill="${o.fg}" stroke="none"/>`).join("")
    return [s, h, `<g ${line}>${diamond(0.9)}${diamond(0.58)}${diamond(0.26)}${zig}${dots}<path d="M0 ${f(s * 1.02)}H${f(s)}M0 ${f(s * 1.46)}H${f(s)}"/></g>`]
  }
  // "cham": free stippling, dense at the bottom and thinning upward, wrapped so the tile repeats.
  const size = s * 4, r = rng(o.seed), n = Math.round(260 * (size / 200) ** 2 * 0.9)
  let dots = ""
  for (let i = 0; i < n; i++) {
    const x = r() * size, y = size * (1 - r() ** 1.9), rad = (0.35 + r() * 0.75) * w * 0.6
    dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}"/>`
  }
  return [size, size, `<g fill="${o.fg}">${dots}</g>`]
}

/** A Đông Sơn drum face: the star in the middle, then bands of rays, dots, birds in flight and sawteeth. */
function drum(o: BgOpts, W: number, H: number) {
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46 * (o.scale / 56), w = o.weight
  const line = `fill="none" stroke="${o.fg}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`
  const pt = (a: number, r: number) => `${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`
  const ring = (k: number) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * k)}"/>`
  const n = 14
  let star = ""
  for (let i = 0; i < n * 2; i++) star += `${i ? "L" : "M"}${pt((i * Math.PI) / n - Math.PI / 2, R * (i % 2 ? 0.07 : 0.2))}`
  const band = (count: number, a: number, b: number, draw: (t: number, r0: number, r1: number) => string) =>
    Array.from({ length: count }, (_, i) => draw((i * 2 * Math.PI) / count, R * a, R * b)).join("")
  const saw = (a: number, b: number, count: number) => band(count, a, b, (t, r0, r1) => `<path d="M${pt(t, r0)}L${pt(t + Math.PI / count, r1)}L${pt(t + (2 * Math.PI) / count, r0)}"/>`)
  const ticks = (a: number, b: number, count: number) => band(count, a, b, (t, r0, r1) => `<path d="M${pt(t, r0)}L${pt(t, r1)}"/>`)
  const beads = (a: number, count: number) => band(count, a, a, (t, r0) => `<circle cx="${pt(t, r0).split(" ")[0]}" cy="${pt(t, r0).split(" ")[1]}" r="${f(R * 0.012)}" fill="${o.fg}" stroke="none"/>`)
  // A bird in flight, seen from the side: long bill, body, a wing, a tail.
  const birds = band(8, 0.66, 0.66, (t, r0) => {
    const [x, y] = pt(t, r0).split(" ").map(Number), u = R * 0.05
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f((t * 180) / Math.PI + 90)})"><path d="M${f(-2.4 * u)} 0L${f(-0.9 * u)} ${f(-0.15 * u)}Q${f(0.4 * u)} ${f(-0.9 * u)} ${f(1.6 * u)} ${f(-0.1 * u)}L${f(2.6 * u)} ${f(0.3 * u)}M${f(-0.2 * u)} ${f(-0.45 * u)}L${f(0.5 * u)} ${f(-1.6 * u)}L${f(1 * u)} ${f(-0.4 * u)}"/></g>`
  })
  return `<g ${line}>${[0.22, 0.3, 0.38, 0.46, 0.56, 0.76, 0.84, 0.92, 1].map(ring).join("")}<path d="${star}Z"/>${ticks(0.3, 0.38, 72)}${beads(0.42, 60)}${saw(0.46, 0.56, 36)}${birds}${beads(0.8, 96)}${saw(0.84, 0.92, 54)}${ticks(0.92, 1, 120)}</g>`
}

/** The background as one SVG of W×H (for the stage and for Download). */
export function background(o: BgOpts, W = 960, H = 480): string {
  if (o.pattern === "trong-dong") {
    return `<svg ${XMLNS} viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="100%" height="100%" fill="${o.bg}"/><g opacity="${o.opacity}">${drum(o, W, H)}</g></svg>`
  }
  const [tw, th, body] = tile(o)
  return `<svg ${XMLNS} viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><pattern id="p" width="${f(tw)}" height="${f(th)}" patternUnits="userSpaceOnUse">${body}</pattern></defs><rect width="100%" height="100%" fill="${o.bg}"/><rect width="100%" height="100%" fill="url(#p)" opacity="${o.opacity}"/></svg>`
}

/** Just the repeating tile, for a CSS background (the drum does not repeat: null). */
export function backgroundTile(o: BgOpts): { svg: string; w: number; h: number } | null {
  if (o.pattern === "trong-dong") return null
  const [tw, th, body] = tile(o)
  return { svg: `<svg ${XMLNS} viewBox="0 0 ${f(tw)} ${f(th)}" width="${f(tw)}" height="${f(th)}"><g opacity="${o.opacity}">${body}</g></svg>`, w: f(tw), h: f(th) }
}

// ---------- Seals ----------
export type Frame = "tron" | "vuong" | "bat-giac" | "canh-sen"
export type SealOpts = { top: string; bottom: string; middle: string; icon: string; frame: Frame; ink: string; paper: string; double: boolean; worn: number; seed: number }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)

/** `icon` is the inner markup of a 24×24 line icon (its paths), or "" for the middle text alone. */
export function seal(o: SealOpts): string {
  const S = 400, c = S / 2, R = 180
  const poly = (n: number, r: number, turn = 0) => Array.from({ length: n }, (_, i) => `${i ? "L" : "M"}${f(c + Math.cos((i * 2 * Math.PI) / n + turn) * r)} ${f(c + Math.sin((i * 2 * Math.PI) / n + turn) * r)}`).join("") + "Z"
  const lotus = (r: number) => {
    const n = 16
    let d = ""
    for (let i = 0; i < n; i++) {
      const a0 = (i * 2 * Math.PI) / n, a1 = ((i + 1) * 2 * Math.PI) / n, am = (a0 + a1) / 2
      d += `${i ? "" : `M${f(c + Math.cos(a0) * r * 0.93)} ${f(c + Math.sin(a0) * r * 0.93)}`}Q${f(c + Math.cos(am) * r * 1.09)} ${f(c + Math.sin(am) * r * 1.09)} ${f(c + Math.cos(a1) * r * 0.93)} ${f(c + Math.sin(a1) * r * 0.93)}`
    }
    return d + "Z"
  }
  const shape = (r: number, sw: number) =>
    o.frame === "tron" ? `<circle cx="${c}" cy="${c}" r="${f(r)}" stroke-width="${sw}"/>`
    : o.frame === "vuong" ? `<rect x="${f(c - r * 0.92)}" y="${f(c - r * 0.92)}" width="${f(r * 1.84)}" height="${f(r * 1.84)}" rx="${f(r * 0.1)}" stroke-width="${sw}"/>`
    : o.frame === "bat-giac" ? `<path d="${poly(8, r, Math.PI / 8)}" stroke-width="${sw}"/>`
    : `<path d="${lotus(r)}" stroke-width="${sw}"/>`
  const ring = 132
  const text = (id: string, str: string, size: number) => str.trim()
    ? `<text font-size="${size}" font-weight="700" letter-spacing="${f(size * 0.14)}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${esc(str.trim().toUpperCase())}</textPath></text>` : ""
  const hasIcon = !!o.icon
  const middle = o.middle.trim()
    ? `<text x="${c}" y="${hasIcon ? 292 : 222}" font-size="${hasIcon ? 30 : 64}" font-weight="700" text-anchor="middle" letter-spacing="${hasIcon ? 3 : 2}">${esc(o.middle.trim())}</text>` : ""
  const icon = hasIcon ? `<g transform="translate(${c - 60} ${middle ? 122 : 140}) scale(5)" fill="none" stroke="${o.ink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${o.icon}</g>` : ""
  // Worn ink: small holes of paper colour knocked out of the print, the same every time for a seed.
  let wear = ""
  if (o.worn > 0) {
    const r = rng(o.seed)
    for (let i = 0; i < Math.round(o.worn * 9); i++) {
      const a = r() * 2 * Math.PI, d = Math.sqrt(r()) * R
      wear += `<circle cx="${f(c + Math.cos(a) * d)}" cy="${f(c + Math.sin(a) * d)}" r="${f(0.6 + r() * 2.2)}"/>`
    }
  }
  const stars = o.frame === "vuong" ? "" : [0, Math.PI].map((a) => `<path transform="translate(${f(c + Math.cos(a) * ring)} ${f(c + Math.sin(a) * ring)})" d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z" fill="${o.ink}"/>`).join("")
  const arcs = o.frame === "vuong"
    ? `<path id="st-top" d="M${c - 150} 92H${c + 150}"/><path id="st-bot" d="M${c - 150} 338H${c + 150}"/>`
    : `<path id="st-top" d="M${c - ring} ${c}A${ring} ${ring} 0 0 1 ${c + ring} ${c}"/><path id="st-bot" d="M${f(c - ring - 22)} ${c}A${ring + 22} ${ring + 22} 0 0 0 ${f(c + ring + 22)} ${c}"/>`
  return `<svg ${XMLNS} viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" font-family="'Be Vietnam Pro', 'Helvetica Neue', Arial, sans-serif"><defs>${arcs}</defs>` +
    `<g fill="none" stroke="${o.ink}">${shape(R, 7)}${o.double ? shape(R - 16, 2) : ""}${o.frame === "vuong" ? "" : `<circle cx="${c}" cy="${c}" r="96" stroke-width="2"/>`}</g>` +
    `<g fill="${o.ink}">${text("st-top", o.top, 27)}${text("st-bot", o.bottom, 21)}${middle}</g>${stars}${icon}` +
    (wear ? `<g fill="${o.paper}">${wear}</g>` : "") + `</svg>`
}

// ---------- Textures ----------
export type Texture = "giay-do" | "diep" | "vai-bo" | "nhieu-in"
export type TexOpts = { kind: Texture; base: string; grain: number; scale: number; seed: number }

/** A texture as an SVG filter over a flat colour. `grain` 0–100, `scale` 1–10 (bigger is coarser). */
export function texture(o: TexOpts, W = 480, H = 320): string {
  const g = o.grain / 100, k = o.scale
  const open = `<svg ${XMLNS} viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>`
  const base = `<rect width="100%" height="100%" fill="${o.base}"/>`
  if (o.kind === "giay-do") {
    // Dó paper: a soft cloud of pulp, with long bark fibres lying every which way.
    const r = rng(o.seed)
    let fibres = ""
    for (let i = 0; i < Math.round(60 + g * 160); i++) {
      const x = r() * W, y = r() * H, a = r() * Math.PI, len = (10 + r() * 34) * (0.6 + k / 8), bend = (r() - 0.5) * 14
      fibres += `<path d="M${f(x)} ${f(y)}q${f((Math.cos(a) * len) / 2 + bend)} ${f((Math.sin(a) * len) / 2 - bend)} ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)}"/>`
    }
    return `${open}<filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f(0.9 / k)}" numOctaves="4" seed="${o.seed}"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.16  0 0 0 ${f(0.5 * g)} 0"/></filter></defs>${base}<rect width="100%" height="100%" filter="url(#t)"/><g fill="none" stroke="#6b5332" stroke-width="0.6" stroke-linecap="round" opacity="${f(0.12 + g * 0.3)}">${fibres}</g></svg>`
  }
  if (o.kind === "diep") {
    // Điệp, the ground of a Đông Hồ print: crushed scallop shell brushed on, so it shows the brush and glints.
    return `${open}<filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f(0.012 * (11 - k))} ${f(0.5 / k + 0.25)}" numOctaves="3" seed="${o.seed}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.95  ${f(1.6 * g)} 0 0 0 ${f(-0.55 * g)}"/></filter>` +
      `<filter id="s" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f(1.6 / Math.sqrt(k))}" numOctaves="1" seed="${o.seed + 7}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 ${f(14 * g)} ${f(-9.2 * g - 0.2)}"/></filter></defs>${base}<rect width="100%" height="100%" filter="url(#t)"/><rect width="100%" height="100%" filter="url(#s)"/></svg>`
  }
  if (o.kind === "vai-bo") {
    // Coarse cloth: warp and weft as two sets of fine lines, a little uneven.
    const step = 2 + k * 0.9
    return `${open}<pattern id="w" width="${f(step)}" height="${f(step)}" patternUnits="userSpaceOnUse"><path d="M0 ${f(step / 2)}H${f(step)}" stroke="#000" stroke-width="${f(step * 0.42)}" opacity="${f(0.1 + g * 0.22)}"/><path d="M${f(step / 2)} 0V${f(step)}" stroke="#fff" stroke-width="${f(step * 0.42)}" opacity="${f(0.08 + g * 0.2)}"/></pattern>` +
      `<filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f(0.02)} ${f(0.3)}" numOctaves="2" seed="${o.seed}"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${f(0.35 * g)} 0"/></filter></defs>${base}<rect width="100%" height="100%" fill="url(#w)"/><rect width="100%" height="100%" filter="url(#t)"/></svg>`
  }
  // "nhieu-in": the grain of a woodblock print, ink that did not take everywhere.
  return `${open}<filter id="t" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency="${f(1.1 / k)}" numOctaves="2" seed="${o.seed}"/><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.06  0 0 0 ${f(3.2 * g)} ${f(-1.1 * g)}"/></filter></defs>${base}<rect width="100%" height="100%" filter="url(#t)"/></svg>`
}
