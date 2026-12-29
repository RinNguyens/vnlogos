// The browser half of /backdrop/: opens a logo's versions, holds each against a colour or a photo
// (lib/logo-ground.ts has the maths), and draws the result as a PNG.
import { SPACE, artOf, bestSpot, fieldOf, readOn, readSpot, smallest, stampOf, type Art, type Field, type Reading, type Spot, type Stamp } from "@/lib/logo-ground"
import { lum } from "@/lib/logo-check"
import { canvasOf, libraryBlob, openPicture, pixelsOf, toBlob, type Entry, type Picture, type Version } from "@/lib/logo-library"
import { marksOf, type Rgb } from "@/lib/logo-print"

/** A version, opened and measured. `box`: the drawn part of the file, in shares of it. `least`: the smallest height of the file, in pixels. */
export type Drawn = { version: Version; pic: Picture; art: Art; ratio: number; least: number; url: string }

export async function drawnOf(e: Entry): Promise<Drawn[]> {
  const got = await Promise.all(e.versions.map(async (version): Promise<Drawn | null> => {
    try {
      const pic = await openPicture(await libraryBlob(version.src))
      const px = pixelsOf(pic, 384, version.paint)
      const mark = marksOf(px).at(0)
      // A tile's mark is only the middle of it: the whole tile has to be that much larger.
      const least = mark ? Math.ceil(smallest(mark) * (px.h / mark.box.h)) : 128
      let url = version.src
      if (version.paint) {
        const [c, x] = canvasOf((pic.w / Math.max(pic.w, pic.h)) * 1024, (pic.h / Math.max(pic.w, pic.h)) * 1024)
        paint(x, pic, version.paint, 0, 0, c.width, c.height)
        url = c.toDataURL("image/png")
      }
      return { version, pic, art: artOf(px, version.tile), ratio: pic.w / pic.h, least, url }
    } catch { return null }
  }))
  return got.filter((d): d is Drawn => d !== null)
}

function paint(x: CanvasRenderingContext2D, pic: Picture, colour: string | undefined, left: number, top: number, w: number, h: number) {
  if (!colour) { x.drawImage(pic.img, left, top, w, h); return }
  const [c, y] = canvasOf(w, h)
  y.drawImage(pic.img, 0, 0, c.width, c.height)
  y.globalCompositeOperation = "source-in"; y.fillStyle = colour; y.fillRect(0, 0, c.width, c.height)
  x.drawImage(c, left, top, w, h)
}

/** The photo's map: this many cells wide is enough to tell a face from a wall, and quick to search. */
const CELLS = 128
export const mapOf = (photo: Picture): Field => { const p = pixelsOf(photo, photo.w >= photo.h ? CELLS : Math.round((CELLS * photo.h) / photo.w)); return fieldOf(p) }

export const rgbOf = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb

export type Ground = { hex: string } | { field: Field }
export type Place = { x: number; y: number }

/** A version `wide` (a share of the picture's width) as the map sees it. */
const stamps = new WeakMap<Art, Map<number, Stamp>>()
function stamp(d: Drawn, f: Field, wide: number) {
  const cells = Math.max(4, Math.round(f.w * wide)), had = stamps.get(d.art) ?? new Map<number, Stamp>()
  stamps.set(d.art, had)
  const s = had.get(cells) ?? stampOf(d.art, cells)
  had.set(cells, s)
  return s
}
export const readingOf = (d: Drawn, g: Ground, at: Place, wide: number): Reading =>
  "hex" in g ? readOn(d.art, lum(...rgbOf(g.hex))) : readSpot(g.field, stamp(d, g.field, wide), at.x, at.y)
export const spotOf = (d: Drawn, f: Field, wide: number): Spot | null => bestSpot(f, stamp(d, f, wide)).best

/**
 * The version to use, and where on a photo: the first in the logo's own order (its colours, then one
 * colour, then a version with its own ground) that can be seen, or the least bad.
 */
export function choose(list: Drawn[], g: Ground, wide: number): { drawn: Drawn; at: Place | null; reading: Reading } | null {
  const rank = { good: 2, weak: 1, lost: 0 }
  let best: { drawn: Drawn; at: Place | null; reading: Reading } | null = null
  for (const drawn of list) {
    const spot = "hex" in g ? null : spotOf(drawn, g.field, wide)
    const reading = spot ?? readingOf(drawn, g, { x: 0.5 - wide / 2, y: 0.4 }, wide)
    if (!best || rank[reading.verdict] > rank[best.reading.verdict]) best = { drawn, at: spot && { x: spot.x, y: spot.y }, reading }
  }
  return best
}

/** The picture as a PNG: the photo at its own size (4096 px at most), or a 1600 × 900 field of the colour. */
export async function pngOf(d: Drawn, g: { hex: string } | { photo: Picture }, at: Place, wide: number): Promise<Blob> {
  const size = "photo" in g ? Math.min(1, 4096 / Math.max(g.photo.w, g.photo.h)) : 1
  const [c, x] = "photo" in g ? canvasOf(g.photo.w * size, g.photo.h * size) : canvasOf(1600, 900)
  if ("photo" in g) x.drawImage(g.photo.img, 0, 0, c.width, c.height)
  else { x.fillStyle = g.hex; x.fillRect(0, 0, c.width, c.height) }
  const w = c.width * wide
  paint(x, d.pic, d.version.paint, at.x * c.width, at.y * c.height, w, w / d.ratio)
  return toBlob(c)
}
export { SPACE }
