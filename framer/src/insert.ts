// Fetch an item's file and put it on the Framer canvas. Framer's addSVG takes SVG markup under 10 kB and
// makes an SVG layer (it replaces the selected SVG, if one is selected); bigger SVGs go in through
// addImage as image/svg+xml bytes, as Framer's docs say to. Brand tiles without an SVG go in as PNG images.
import { framer } from "@framer/plugin"
import { fileUrl, type Item } from "./catalog"

// "Only SVG smaller than 10kb is accepted": counted in bytes, kept a little under to be safe.
const SVG_LIMIT = 10_000

/** Drop what a canvas does not need, so more logos fit under the addSVG limit. */
function minify(svg: string): string {
  return svg
    .replace(/<\?xml[^>]*\?>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<metadata[\s\S]*?<\/metadata>/g, "")
    .replace(/>\s+</g, "><")
    .trim()
}

/** Give the root <svg> a width and height whose long side is `size`, keeping the viewBox's shape. */
function sized(svg: string, size: number): string {
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml")
  const root = doc.documentElement
  if (root.nodeName !== "svg" || doc.getElementsByTagName("parsererror").length) return svg
  const box = (root.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number)
  let w = box.length === 4 ? box[2] : parseFloat(root.getAttribute("width") || "")
  let h = box.length === 4 ? box[3] : parseFloat(root.getAttribute("height") || "")
  if (!(w > 0 && h > 0)) return svg
  const k = size / Math.max(w, h)
  w = Math.round(w * k * 100) / 100
  h = Math.round(h * k * 100) / 100
  root.setAttribute("width", String(w))
  root.setAttribute("height", String(h))
  return new XMLSerializer().serializeToString(root)
}

export async function insert(item: Item, size: number): Promise<void> {
  for (const file of item.files) {
    // A file that is not there may come back without CORS headers, so a failed fetch means "next one".
    const res = await fetch(fileUrl(file)).catch(() => null)
    if (!res || !res.ok) continue
    const name = item.name
    if (file.endsWith(".svg")) {
      // Line icons draw in currentColor: give them black, ready to recolour, as the Figma plugin does.
      const svg = sized(minify((await res.text()).replace(/currentColor/g, "#000000")), size)
      const bytes = new TextEncoder().encode(svg)
      if (bytes.byteLength < SVG_LIMIT) await framer.addSVG({ svg, name })
      else await framer.addImage({ image: { bytes, mimeType: "image/svg+xml" }, name, altText: name, resolution: "lossless" })
    } else {
      const bytes = new Uint8Array(await res.arrayBuffer())
      await framer.addImage({ image: { bytes, mimeType: "image/png" }, name, altText: name })
    }
    return
  }
  throw new Error("could not load the file")
}
