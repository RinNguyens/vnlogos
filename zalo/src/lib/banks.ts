// The banks and the frame icons, bundled with the app by scripts/assets.mjs (from dist/meta.json,
// logos/banks/ and logos/lines/). Nothing here is fetched from a server: Vite packs the logos as
// files of the mini app, and each frame's icons as their own chunk, loaded when the frame is picked.
import bankList from "../generated/banks.json"
import provinceList from "../generated/provinces.json"

export type Bank = { id: string; name: string; bin: string; color: string; logo: string; ratio: number; url: string }

const logoUrls = import.meta.glob<string>("../generated/banks/*", { eager: true, query: "?url", import: "default" })

export const banks: Bank[] = (bankList as Omit<Bank, "url">[]).map((b) => ({ ...b, url: logoUrls[`../generated/banks/${b.logo}`] }))
export const bankById = new Map(banks.map((b) => [b.id, b]))
export const provinces = provinceList as { id: string; name: string }[]

const frames = import.meta.glob<string[]>("../generated/frames/*.json", { import: "default" })

/** The line icons (SVG text) of a frame: a province id, or "tet". */
export function frameIcons(id: string): Promise<string[]> {
  const load = frames[`../generated/frames/${id}.json`]
  return load ? load() : Promise.resolve([])
}

/** "Ngân hàng Á Châu" → "ngan hang a chau", for the search box. */
export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d")

/** A bundled file as a data URI, read once: the card SVG carries its pictures inside it. */
const uris = new Map<string, Promise<string>>()
export function dataUri(src: string): Promise<string> {
  if (!uris.has(src)) {
    uris.set(src, fetch(src).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob() }).then((b) => new Promise<string>((ok, no) => {
      const fr = new FileReader()
      fr.onload = () => ok(String(fr.result))
      fr.onerror = () => no(fr.error)
      fr.readAsDataURL(b)
    })))
  }
  return uris.get(src)!
}
