// Line icons: 513 entries, kept out of lib/data.ts so pages that don't show them (a logo page, the
// docs) never download them. Imported by the icon pages, the home page, Tết, Di sản, the palette
// and the Studio. src/generated/lines.json is written by scripts/web-assets.mjs.
import linesJson from "@/generated/lines.json"
import { fold, shortProvince, type Item, type Line } from "@/lib/data"

export const lines = linesJson as unknown as Line[]
export const lineById = new Map(lines.map((l) => [l.id, l]))
export const provinces = [...new Map(lines.map((l) => [l.province, { id: l.province, name: l.provinceName, region: l.region }])).values()]

/** As search items, beside lib/data.ts's items (the ⌘K palette and the home Logos browser). */
export const lineItems: Item[] = lines.map((l): Item => ({ kind: "line", id: l.id, key: `line:${l.id}`, name: l.name, group: "Line icons", line: `/logos/${l.logo.file}`, meta: shortProvince(l),
  hay: fold([l.id, l.name, l.provinceName, l.oldProvince, l.place || "", "line icon di san", l.region].join(" ")), url: `icons/${l.id}/` }))
