// Copy, download and counting, shared by every page.
//
// Counting (vnlogos.com only, see /privacy/): a page view, and each Copy or Download, with the logo
// or icon it was for, sent to the Worker at /e. No cookie, no id, nothing stored in the browser for it.
// The first Copy or Download also asks once for a GitHub star (lib/star-nudge.ts), on every host.
import { toast } from "sonner"
import { nudgeStar } from "@/lib/star-nudge"
import { siteFile } from "@/lib/tech-file"

export type Action = "view" | "copy-svg" | "copy-url" | "copy-hex" | "copy-code" | "download"

export const counting = () => typeof location !== "undefined" && /^(www\.)?vnlogos\.com$/.test(location.hostname)

// The same Copy and Download, as minkview custom events (its script counts page views itself).
const EVENT_NAMES: Partial<Record<Action, string>> = {
  "copy-svg": "Copy SVG", "copy-url": "Copy link", "copy-hex": "Copy colour", "copy-code": "Copy code", download: "Download",
}
declare global { interface Window { minkview?: (name: string, props?: Record<string, string>) => void } }

export function count(a: Action, id = "") {
  if (a === "copy-svg" || a === "copy-code" || a === "download") nudgeStar()
  if (!counting()) return
  const name = EVENT_NAMES[a]
  if (name) {
    try { window.minkview?.(name, id ? { id: String(id).slice(0, 70) } : undefined) } catch { /* script blocked */ }
  }
  let r = ""
  try { r = document.referrer ? new URL(document.referrer).hostname : "" } catch { /* bad referrer */ }
  try {
    navigator.sendBeacon(`${location.origin}/e`, JSON.stringify({ a, id: String(id).slice(0, 70), p: location.pathname.slice(0, 160), r }))
  } catch { /* no beacon */ }
}

/** The logo or icon a page is about, from its path: /logo/vcb/ → "vcb", /icons/x/ → "line:x". */
export function pageItem(pathname: string): string {
  const m = pathname.match(/\/(logo|icons)\/([a-z0-9-]+)\/$/)
  return m ? (m[1] === "icons" ? `line:${m[2]}` : m[2]) : ""
}

/**
 * Copies text with the old select-and-copy command, for browsers and embedded views that deny the
 * Clipboard API ("Write permission denied"). Needs the click's user activation, like the API.
 */
function copyBySelection(text: string) {
  const back = document.activeElement as HTMLElement | null
  const area = Object.assign(document.createElement("textarea"), { value: text, readOnly: true })
  area.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none"
  document.body.append(area)
  area.select()
  const ok = document.execCommand("copy")
  area.remove()
  back?.focus({ preventScroll: true })
  if (!ok) throw new Error("copy command refused")
}

/**
 * Copies text (or a promise of text: Safari keeps the user gesture while a file loads) and says
 * so in a toast. A plain string goes straight to writeText, inside the click. When the Clipboard
 * API is denied, it falls back to the select-and-copy command. `track` counts it, e.g.
 * ["copy-svg", "vcb"]. An empty `label` says nothing: the place it was copied from does (CopyDrop).
 * Resolves to whether the text was copied.
 */
export async function copyText(text: string | Promise<string>, label: string, failLabel: string, track?: [Action, string]): Promise<boolean> {
  const done = () => {
    if (label) toast(label)
    if (track) count(...track)
    return true
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- clipboard.write is missing in older browsers
    if (typeof text !== "string" && typeof ClipboardItem !== "undefined" && navigator.clipboard.write) {
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": text.then((s) => new Blob([s], { type: "text/plain" })) })])
    } else await navigator.clipboard.writeText(typeof text === "string" ? text : await text)
    return done()
  } catch {
    try {
      copyBySelection(await text)
      return done()
    } catch {
      toast.error(failLabel)
      return false
    }
  }
}

/** A file's address for a link: a site path ("logos/banks/vcb.svg") from where the site loads it, a full URL as it is. */
export const fileHref = (src: string) => (/^https?:\/\//.test(src) ? src : siteFile(`/${src}`))

/**
 * For a download link's click. A browser saves a file of the site itself but only opens one from
 * elsewhere (tech logos, brand tiles and line icons come from jsDelivr), so that one is fetched and saved here.
 */
export function downloadClick(e: { preventDefault: () => void; currentTarget: EventTarget }, name: string) {
  const href = (e.currentTarget as HTMLAnchorElement).href
  if (!href || new URL(href).origin === location.origin) return
  e.preventDefault()
  fetch(href).then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
    .then((b) => saveFile(b, name), () => { window.open(href, "_blank", "noopener") })
}

/** Saves a Blob or URL as a file. */
export function saveFile(src: Blob | string, name: string, track?: [Action, string]) {
  const url = typeof src === "string" ? src : URL.createObjectURL(src)
  const a = Object.assign(document.createElement("a"), { href: url, download: name })
  document.body.append(a)
  a.click()
  a.remove()
  if (typeof src !== "string") setTimeout(() => URL.revokeObjectURL(url), 2000)
  if (track) count(...track)
}

const texts = new Map<string, Promise<string>>()
/** A file as text, from its address or its path in the package, fetched once. */
export function fileText(path: string): Promise<string> {
  const src = siteFile(path)
  if (!texts.has(src)) texts.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text() }).then((s) => s.trim()))
  return texts.get(src)!
}
