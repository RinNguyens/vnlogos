// Copy, download and counting, shared by every page.
//
// Counting (vnlogos.com only, see /privacy/): a page view, and each Copy or Download, with the logo
// or icon it was for, sent to the Worker at /e. No cookie, no id, nothing stored in the browser.
import { toast } from "sonner"

export type Action = "view" | "copy-svg" | "copy-url" | "copy-hex" | "copy-code" | "download"

const counting = () => typeof location !== "undefined" && /^(www\.)?vnlogos\.com$/.test(location.hostname)

export function count(a: Action, id = "") {
  if (!counting()) return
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
 * Copies text (or a promise of text: Safari keeps the user gesture while a file loads) and says
 * so in a toast. `track` counts it, e.g. ["copy-svg", "vcb"].
 */
export async function copyText(text: string | Promise<string>, label: string, failLabel: string, track?: [Action, string]) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- clipboard.write is missing in older browsers
    if (typeof text !== "string" && typeof ClipboardItem !== "undefined" && navigator.clipboard.write) {
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": text.then((s) => new Blob([s], { type: "text/plain" })) })])
    } else await navigator.clipboard.writeText(await text)
    toast(label)
    if (track) count(...track)
  } catch {
    try {
      await navigator.clipboard.writeText(await text)
      toast(label)
      if (track) count(...track)
    } catch {
      toast.error(failLabel)
    }
  }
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
/** A site file as text, fetched once. */
export function fileText(src: string): Promise<string> {
  if (!texts.has(src)) texts.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text() }).then((s) => s.trim()))
  return texts.get(src)!
}
