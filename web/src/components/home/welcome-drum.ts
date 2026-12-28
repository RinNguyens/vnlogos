// The drum of the welcome (./welcome-dialog.tsx), after the face of the Ngọc Lũ drum. From the rubbing
// and photographs of the bronze: the plain sun of 14 rays, the triangles nested between them, the band
// of chim Lạc (a beak as long as the body, an eye, a crest bent back, the wing standing across, a long
// striped tail), circles joined by tangents, the comb and the wide plain rim. The sun is larger here
// than on the bronze, to carry the face, and the bands of people and deer are left out: at 188 px they
// would be grey dust. The birds fly anticlockwise, as they do on the drum.
// Pure strings, drawn round 0,0 with a radius of 100. A drum is a thing, not a part of the page: it
// keeps its own ink and paper in the dark theme too (--ink, --paper: styles/home.css, .wl-drum).

const f = (n: number) => +n.toFixed(2)
const P = (r: number, deg: number) => { const a = ((deg - 90) * Math.PI) / 180; return `${f(r * Math.cos(a))} ${f(r * Math.sin(a))}` }
/** The same mark n times round the centre; the mark is drawn at the top of its ring. */
const around = (n: number, mark: string, off = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${f((i * 360) / n + off)})">${mark}</g>`).join("")

/** Circles with a dot, each joined to the next by a slanting line. */
function tangents(r: number, n: number, c: number) {
  const step = 360 / n, lean = (c / r) * 43
  return around(n, `<circle cy="${-r}" r="${c}"/><circle cy="${-r}" r="${f(c * 0.34)}" fill="var(--ink)" stroke="none"/><path d="M${P(r + c * 0.66, lean)}L${P(r - c * 0.66, step - lean)}"/>`)
}

/** Chim Lạc, flying left: about 78 × 28 round 0,0. */
const LAC =
  `<path d="M-40 2.6L-15-2.9L-14.2 1.3Z"/><path d="M-17-1.5C-17-5.4-10-6.2-8.2-2.8C-6-.6-3-1.8 0-2.6L6-2.6L5 3.2C-1 3.4-6 4.2-10.5 3C-15 2.7-17 1.5-17-1.5Z"/>` +
  `<path d="M-1.5-1C0-6-.5-10.5-3-14.5L6.5-15.5C5.3-10 5.5-5 6.5-.5C6.7 4.5 8 8.5 11 12L1.5 13C1.5 8 .5 4-1.5-1Z"/><path d="M5-3.4C14-4.2 24-6.8 34-10.5L37.5 4.5C27 3.4 15 3.2 5 3Z"/>` +
  `<path d="M-15-3.5C-14.5-8.5-11-11.8-4.2-12.6C-8-9.8-10-7.5-10.2-4Z"/><circle cx="-12.4" cy="-1.3" r="1.5" fill="var(--ink)"/>` +
  `<path d="M11-2L34.8-6.3M11 .7L36.2-.8M1.8-12L2.4-3M3.4 4L5.5 10" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`

const RAYS = 14, HALF = 180 / RAYS
/** What stands between two rays: a triangle, a line inside it and a bead. */
function wedge(R: number, r: number) {
  const v = (g: number) => { const a = HALF - g * 1.05, top = R - g * 0.75; return `M${P(top, -a)}L${P(r + g * 2.1, 0)}L${P(top, a)}` }
  return `<path d="${v(1)}Z" fill="var(--ink)" stroke="none"/><path d="${v(3.1)}Z" stroke="var(--paper)" stroke-width=".95" stroke-linejoin="miter"/><circle cy="${-(R - 6.3)}" r="1.35" fill="var(--paper)" stroke="none"/>`
}

export const DRUM =
  `<defs><linearGradient id="wl-bronze" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="var(--shine)"/><stop offset=".3" stop-color="var(--ink)"/><stop offset=".62" stop-color="var(--glow)"/><stop offset="1" stop-color="var(--ink)"/></linearGradient>` +
  `<radialGradient id="wl-sun" cx=".42" cy=".34" r=".72"><stop offset=".62" stop-color="var(--paper)"/><stop offset="1" stop-color="var(--dusk)"/></radialGradient></defs>` +
  `<circle r="99.5" fill="url(#wl-bronze)" stroke="none"/><circle r="97.8" stroke="var(--edge)" stroke-width=".7"/><circle r="92" fill="var(--paper)" stroke="none"/>` +
  `<g stroke-linecap="butt">${around(110, `<path d="M0-87.8V-91.5"/>`)}</g><circle r="87.3"/>${tangents(83.7, 52, 2.5)}` +
  `<circle r="69" stroke="url(#wl-bronze)" stroke-width="23.5"/><g class="wl-flock" fill="var(--paper)" stroke="none">${around(12, `<g transform="translate(0-69.3)scale(.47)">${LAC}</g>`)}</g>` +
  `<circle r="55.5" fill="url(#wl-sun)" stroke-width="1.6"/>${around(RAYS, wedge(54.7, 34.5), HALF)}`
