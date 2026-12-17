// Mặt trống đồng: the face of the Ngọc Lũ drum, redrawn for the hero. From the centre outward it
// keeps the drum's own order: a 14-ray star with feathered wedges, dots, circles joined by
// tangents, the broken-S meander, then the three picture bands. The first (people, on the drum) is
// left to the brand tiles; the second has the two herds of ten deer, a stag then a doe, parted by
// flocks of six and eight birds; the third (18 birds flying, 18 standing) is shared by the chim Lạc
// drawn here and the outer tiles. Everything moves anticlockwise, as it does on the bronze.
// Pure strings in currentColor, drawn in a -300…300 box, so the server can render it.

const f = (n: number) => +n.toFixed(2)
const P = (r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return [f(r * Math.cos(a)), f(r * Math.sin(a))] }
/** The same mark n times round the centre; the mark is drawn at the top of its ring. */
const around = (n: number, mark: string | ((i: number) => string), off = 0) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${f((i * 360) / n + off)})">${typeof mark === "string" ? mark : mark(i)}</g>`).join("")
const ring = (r: number, w = 1, o = 0.5) => `<circle r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" opacity="${o}"/>`
const dots = (r: number, n: number, d = 1.5, o = 0.6) => `<g opacity="${o}">${around(n, `<circle cy="${-r}" r="${d}" fill="currentColor"/>`)}</g>`
/** Circles with a dot, each joined to the next by a slanting tangent: the commonest border on the drums. */
function tangents(r: number, n: number, c: number, o = 0.6) {
  let s = ""
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n, b = ((i + 1) * 360) / n, [x, y] = P(r, a), [nx, ny] = P(r, b)
    const [ox, oy] = P(c, a + 45), [ix, iy] = P(c, b + 225)
    s += `<circle cx="${x}" cy="${y}" r="${c}" fill="none" stroke="currentColor"/><circle cx="${x}" cy="${y}" r="${f(c * 0.3)}" fill="currentColor"/><line x1="${f(x + ox)}" y1="${f(y + oy)}" x2="${f(nx + ix)}" y2="${f(ny + iy)}" stroke="currentColor"/>`
  }
  return `<g stroke-width="1" opacity="${o}">${s}</g>`
}
/** Saw-teeth standing on the ring at r, points out to `to`. */
const teeth = (r: number, to: number, n: number, o = 0.6) => { const w = f((Math.PI * r) / n); return `<g opacity="${o}">${around(n, `<path d="M${-w} ${-r}L0 ${-to}L${w} ${-r}Z" fill="currentColor"/>`)}</g>` }
/** The broken S, leaning, end to end. */
const meander = (r: number, n: number, h: number, o = 0.6) => { const a = f((Math.PI * r) / n * 0.62); return `<g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="miter" opacity="${o}">${around(n, `<path transform="translate(0 ${-r}) skewX(-24)" d="M${a} ${-h}H${-a}V0H${a}V${h}H${-a}"/>`)}</g>` }

/** Chim Lạc in flight, heading left (anticlockwise at the top of a ring): a long beak, a small head
 * with the crest trailing behind it, a thin body, one broad wing raised and a smaller one below,
 * and a long forked tail. The wings are rounded fans of unequal size: two equal swept wings read
 * as an aeroplane. About 62 × 38, centred on 0,0. */
export const LAC =
  `<path d="M-32-3.2L-17-6.8L-16.6-3.8Z"/><circle cx="-15" cy="-5.2" r="2.8"/>` +
  `<path d="M-16.5-3.6C-13.500-2.200-10-3.400-6-3.400L8-3L30-4.500L26.500.300L30 5L8 3C2 3.600-6 3.400-9 2C-12 .6-14.500-1-16.500-3.600Z"/>` +
  `<path d="M-5-2.500C-6.500-12-2-20.500 6-22.500C12.500-21.500 14.500-15 12.500-9L9.500-2.500Z"/><path d="M-1 2.500C-1 9 2.500 14 8.500 15C11.500 12 11.500 7 9 2.500Z"/>` +
  `<path d="M-14.2-7.600C-10-12.200-4.500-12.800-.5-10.200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`
const LAC_CUTS = `<g fill="none" stroke="var(--background)" stroke-width=".9" stroke-linecap="round"><path d="M-.5-5.500L2.500-18.500M3.700-5.500L7.500-19.500M8-5.500L11-15.500M2.500 5L5 12M6 5L8.500 11.500M12-1.400L26-2.600M12 1.400L26 3"/><circle cx="-15.400" cy="-5.600" r=".8" fill="var(--background)" stroke="none"/></g>`
/** One bird at radius r, already turned to fly anticlockwise. */
export const lac = (r: number, k = 1) => `<g transform="translate(0 ${-r}) scale(${k})" fill="currentColor">${LAC}${LAC_CUTS}</g>`

/** A deer walking left: the stag carries antlers, the doe does not; flanks striped as on the bronze. */
const deer = (stag: boolean) =>
  `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M-7-3.500L8-4L9 1.500L-6 2Z" fill="currentColor"/>` +
  `<path d="M-6-3L-9.500-9L-13.500-7.500M-5 2L-6.500 9M-2 2L-1 9M5.500 1.500L4.500 9M8.500 1.500L10 9M9-4L11-6.500"/>` +
  (stag ? `<path stroke-width="1.1" d="M-9.500-9L-8-15.500M-8.700-12.500L-6-14M-10-9.500L-12.500-15M-11.300-12.300L-14-13.500"/>` : `<path stroke-width="1.1" d="M-9.300-9.200L-8-11.800"/>`) +
  `<path stroke="var(--background)" stroke-width=".8" d="M-3-3L-3.500 1.500M1-3.300L.5 1.500M5-3.500L4.500 1.300"/></g>`

/** The deer band: ten deer, six birds, ten deer, eight birds. */
function herd(r: number) {
  const slots: string[] = []
  const d = (i: number) => `<g transform="translate(0 ${-r})">${deer(i % 2 === 0)}</g>`
  const b = () => lac(r, 0.42)
  for (let i = 0; i < 10; i++) slots.push(d(i))
  for (let i = 0; i < 6; i++) slots.push(b())
  for (let i = 0; i < 10; i++) slots.push(d(i))
  for (let i = 0; i < 8; i++) slots.push(b())
  return `<g opacity=".62">${around(slots.length, (i) => slots[i])}</g>`
}

/** The fixed part of the face: star, borders and the deer band. */
export function drumFace() {
  let s = `<defs><radialGradient id="hm-sun"><stop offset="0" stop-color="currentColor" stop-opacity=".3"/><stop offset=".45" stop-color="currentColor" stop-opacity=".08"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`
  s += `<circle r="296" fill="url(#hm-sun)"/>`
  // The star: 14 rays round a plain boss, where the mallet lands.
  const star: string[] = []
  for (let i = 0; i < 28; i++) star.push(P(i % 2 ? 29 : 84, i * (360 / 28)).join(","))
  s += `<polygon points="${star.join(" ")}" fill="currentColor" opacity=".95"/><circle r="15.5" fill="none" stroke="var(--background)" stroke-width="1.4" opacity=".7"/>`
  // Between the rays: nested chevrons and an eye, the feathered wedge.
  s += `<g fill="none" stroke="currentColor" stroke-width="1.15" opacity=".62">${around(14, `<path d="M-14.4-82L0-42L14.4-82M-9.200-80L0-54.500L9.200-80"/><circle cy="-73" r="3.400"/><circle cy="-73" r="1" fill="currentColor" stroke="none"/>`, 180 / 14)}</g>`
  s += ring(87, 1.2, 0.65) + dots(92, 56, 1.4) + ring(97) + tangents(105, 40, 4.6) + ring(113) + meander(120, 44, 4, 0.55) + ring(127, 1.2, 0.6)
  // The band of people on the drum: here the inner tiles turn in it.
  s += ring(179, 1.2, 0.6) + tangents(186.500, 68, 4.4) + ring(194) + herd(205.500) + ring(218) + tangents(225.500, 82, 4.4) + ring(233, 1.2, 0.6)
  // The band of birds: the outer tiles and the chim Lạc turn in it.
  s += ring(273, 1.2, 0.6) + dots(277.500, 150, 1.2, 0.55) + ring(282) + teeth(282, 290, 110, 0.6) + ring(291.500, 1, 0.5) + ring(296, 2.4, 0.75)
  return s
}
