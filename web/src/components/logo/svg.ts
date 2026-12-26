// SVG text for line icons and the Customise panel's maths (stroke colour, drop shadow).
// publicText reads a file of the package or of public/: from disk while prerendering, by fetch in the browser.
import { createIsomorphicFn } from "@tanstack/react-start"
import { fileText } from "@/lib/actions"

/** A site file as text ("logos/lines/x.svg"), trimmed. Call it in a loader so the text is in the HTML. */
export const publicText = createIsomorphicFn()
  .server(async (path: string): Promise<string> => {
    const { readFile } = await import("node:fs/promises")
    const { join } = await import("node:path")
    return (await readFile(join(process.cwd(), path.startsWith("logos/") ? ".." : "public", path), "utf8")).trim()
  })
  .client((path: string): Promise<string> => fileText(`/${path}`))

/** A line icon as inline SVG: no title or role, sized by CSS, hidden from screen readers. Same as lineGlyph() in site.mjs. */
export const lineGlyph = (svg: string) =>
  svg.trim()
    .replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "")
    .replace("<svg ", '<svg aria-hidden="true" focusable="false" ').replace(/\swidth="24" height="24"/, "").replace(/\n/g, "")

/** What the Icons page's corner button copies: the drawing at 24 × 24, without its title. */
export const tileSvg = (svg: string) =>
  svg.trim().replace(/<title>[^<]*<\/title>\s*/, "").replace(/\s(role|aria-label)="[^"]*"/g, "").replace(/\n/g, "")

// ---- Customise (line icon pages), remembered per browser under "vn-tune".
export type Tune = { color: string; shadow: boolean; sc: string; x: number; y: number; blur: number; opacity: number }
export const TUNE_DEF: Tune = { color: "", shadow: false, sc: "#000000", x: 0, y: 1, blur: 1.5, opacity: 35 }
export const TUNE_COLOURS = ["#17120E", "#A8541F", "#C0321F", "#2F6B3F", "#1F4E8C", "#E7B14C"]
export const isTuned = (T: Tune) => Boolean(T.color || T.shadow)

// The shadow is an feDropShadow in the drawing's own 24-unit space, so the preview and the file match.
const fe = (T: Tune) => `<feDropShadow dx="${T.x}" dy="${T.y}" stdDeviation="${T.blur / 2}" flood-color="${T.sc}" flood-opacity="${T.opacity / 100}"/>`
const filter = (T: Tune, fid: string) => `<defs><filter id="${fid}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${fe(T)}</filter></defs>`
export const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgb(${n >> 16} ${(n >> 8) & 255} ${n & 255} / ${a})` }

/** The file as Copy SVG, Download and the source panel give it out. The viewBox grows so the shadow isn't cut off. */
export function tuneSvg(s: string, T: Tune, id: string) {
  if (T.color) s = s.replaceAll("currentColor", T.color)
  if (!T.shadow) return s
  const p = Math.max(1, Math.ceil(T.blur * 1.5 + Math.max(Math.abs(T.x), Math.abs(T.y))))
  const n = 24 + 2 * p, fid = `vnl-${id}-shadow`
  s = s.replace('viewBox="0 0 24 24"', `viewBox="${-p} ${-p} ${n} ${n}"`).replace('width="24" height="24"', `width="${n}" height="${n}"`)
  const at = s.includes("</title>") ? s.indexOf("</title>") + 8 : s.indexOf(">") + 1
  return `${s.slice(0, at)}\n${filter(T, fid)}\n<g filter="url(#${fid})">${s.slice(at).replace(/<\/svg>\s*$/, "</g>\n</svg>")}`
}

/** The preview: the inline glyph with the shadow filter around its drawing. */
export function tunePreview(glyph: string, T: Tune, id: string) {
  if (!T.shadow) return glyph
  const open = glyph.indexOf(">") + 1, close = glyph.lastIndexOf("</svg>")
  const fid = `vnl-${id}-preview`
  return `${glyph.slice(0, open)}${filter(T, fid)}<g filter="url(#${fid})">${glyph.slice(open, close)}</g></svg>`
}

/** React and package code: the first JSX line gets the colour and the shadow as props. */
export function tuneJsx(orig: string, T: Tune) {
  if (!isTuned(T)) return orig
  const lines = orig.split("\n"), i = lines.findIndex((l) => /^<[A-Z]/.test(l))
  if (i < 0) return orig
  const props = [T.color && `color="${T.color}"`, T.shadow && `style={{ filter: "drop-shadow(${T.x}px ${T.y}px ${T.blur}px ${rgba(T.sc, T.opacity / 100)})" }}`].filter(Boolean).join(" ")
  return [...lines.slice(0, i), `${lines[i].replace(/\s*\/>$/, "")} ${props} />`].join("\n")
}
