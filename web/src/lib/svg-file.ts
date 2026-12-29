// What the submit page (/request/) reads out of an SVG somebody drops on it: its box, its colours, and
// whether it is safe and really a drawing. Text only, no DOM, so Node tests it (scripts/test-svg-file.mjs).
// The page shows the file through <img>, which never runs what is inside it.

export type SvgFile = {
  /** It is an SVG at all. */
  is: boolean
  /** "24 × 24" from its viewBox, "" when it has none. */
  box: string
  /** No script, event handler or foreign HTML inside. */
  safe: boolean
  /** Drawn with shapes, not a photo in an SVG coat. */
  vector: boolean
  /** Its colours as #RRGGBB, in the order they come. A drawing that names none is black. */
  colors: string[]
  /** The first colour that is not white. */
  main: string
  bytes: number
  /** Its <title>, when that is a name and not a leftover such as "Layer 1". */
  title: string
}

const NAMED: Record<string, string> = { black: "#000000", white: "#FFFFFF", red: "#FF0000", green: "#008000", blue: "#0000FF", yellow: "#FFFF00", orange: "#FFA500", gold: "#FFD700", navy: "#000080", gray: "#808080", grey: "#808080", purple: "#800080", pink: "#FFC0CB", currentcolor: "#000000" }
/** A colour where one can stand: fill="…", stroke:…, stop-color=…. An id such as url(#abc) is not one. */
const PAINT = /((?:^|[\s"';{])(?:fill|stroke|stop-color|color)\s*[:=]\s*["']?\s*)(#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|[a-z]+)/gi
const plain = (svg: string) => svg.replace(/<!--[\s\S]*?-->/g, "").replace(/<metadata[\s>][\s\S]*?<\/metadata>/gi, "")

/** "#0af", "rgb(0, 170, 255)" or "black" → "#00AAFF"; null for none, inherit and the like. */
export function hexOfPaint(v: string): string | null {
  const s = v.toLowerCase()
  if (s.startsWith("#")) {
    const h = s.slice(1)
    if (h.length === 3 || h.length === 4) return `#${[...h.slice(0, 3)].map((c) => c + c).join("")}`.toUpperCase()
    return h.length === 6 || h.length === 8 ? `#${h.slice(0, 6)}`.toUpperCase() : null
  }
  if (s.startsWith("rgb")) {
    const n = (s.match(/[\d.]+%?/g) ?? []).slice(0, 3).map((x) => Math.min(255, Math.round(x.endsWith("%") ? parseFloat(x) * 2.55 : +x)))
    return n.length === 3 ? `#${n.map((x) => x.toString(16).padStart(2, "0")).join("")}`.toUpperCase() : null
  }
  return Object.hasOwn(NAMED, s) ? NAMED[s] : null
}

export function readSvg(code: string): SvgFile {
  const svg = plain(code)
  const is = /<svg[\s>]/i.test(svg) && /<\/svg>|<svg[^>]*\/>/i.test(svg)
  const box = (svg.match(/<svg[^>]*?\sviewBox\s*=\s*["']([^"']+)/i)?.[1] ?? "").trim().split(/[\s,]+/).slice(2).map(Number)
  const colors = [...new Set([...svg.matchAll(PAINT)].map((m) => hexOfPaint(m[2])).filter((c) => c !== null))]
  if (is && !colors.length) colors.push("#000000")
  const title = (svg.match(/<title[^>]*>([^<]+)/i)?.[1] ?? "").trim()
  return {
    is, colors, main: colors.find((c) => c !== "#FFFFFF") ?? "#171717",
    box: box.length === 2 && box.every((n) => n > 0) ? box.map((n) => (n < 10 ? Math.round(n * 10) / 10 : Math.round(n))).join(" × ") : "",
    safe: is && !/<script|<foreignObject|<iframe|<[^>]*\son[a-z]+\s*=|javascript:/i.test(svg),
    vector: is && !/<image[\s>]|data:image\//i.test(svg) && /<(path|rect|circle|ellipse|polygon|polyline|line|text|use)[\s>/]/i.test(svg),
    bytes: new TextEncoder().encode(code).length,
    title: /^(layer|artboard|group|logo|icon|untitled|vector|svg|page)\b/i.test(title) || title.length > 60 ? "" : title,
  }
}

/**
 * The drawing in white, to stand on the brand's own colour. One that already has white in it (a white
 * letter on a blue tile) stays as it is: painted over, it would be a blank shape.
 */
export function whiteSvg(code: string): string {
  const svg = plain(code)
  if (readSvg(svg).colors.includes("#FFFFFF")) return svg
  const out = svg.replace(PAINT, (all, head: string, v: string) => (hexOfPaint(v) ? `${head}#fff` : all))
  return /<svg[^>]*?\sfill\s*=/i.test(out) ? out : out.replace(/<svg(?=[\s>])/i, '<svg fill="#fff"')
}

export const svgUri = (code: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(code)}`

/** "phuc-long_logo.svg" → "Phuc long": a first guess at the name, for the person to put right. */
export function nameFromFile(file: string) {
  const s = file.replace(/\.svg$/i, "").replace(/[-_.\s]+/g, " ").replace(/\b(logo|icon|mark|symbol|wordmark|export|final|copy|rgb|vector|svg|\d+)\b/gi, "").replace(/\s+/g, " ").trim()
  return s && s[0].toUpperCase() + s.slice(1)
}

/** GitHub refuses a longer address; past it the drawing goes along on the clipboard. */
export const MAX_URL = 7800
/** The pre-filled issue (.github/ISSUE_TEMPLATE/request.yml), with the drawing in it when it fits. */
export function issueUrl(repo: string, fields: Record<string, string>, svg = ""): { url: string; whole: boolean } {
  const base = new URLSearchParams({ template: "request.yml" })
  for (const [k, v] of Object.entries(fields)) if (v) base.set(k, v)
  const at = `${repo}/issues/new?`
  if (!svg) return { url: at + base, whole: true }
  const full = new URLSearchParams(base)
  full.set("svg", `\`\`\`svg\n${svg.trim()}\n\`\`\``)
  const url = at + full
  return url.length <= MAX_URL ? { url, whole: true } : { url: at + base, whole: false }
}
