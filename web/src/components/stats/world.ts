// The world map of the stats page: world-atlas 110m (Natural Earth) on d3-geo's Equal Earth,
// 960 × 460, Antarctica left out. Each country gets its ISO alpha-2 code (the stats name countries
// by it) and an anchor for the marker: the centroid of its largest polygon. Places too small for the
// 110m atlas (Singapore, Hong Kong…) are dots. Worked out once, the first time the map is drawn.
import { geoEqualEarth, geoPath } from "d3-geo"
import { feature } from "topojson-client"
import type { Feature, FeatureCollection, Geometry } from "geojson"
import type { GeometryCollection, Topology } from "topojson-specification"
import atlas from "world-atlas/countries-110m.json"

export const MAP_W = 960
export const MAP_H = 460

/** ISO 3166 numeric to alpha-2, for the 174 features of the 110m atlas. */
const ISO =
  "004AF008AL010AQ012DZ024AO031AZ032AR036AU040AT044BS050BD051AM056BE064BT068BO070BA072BW076BR084BZ090SB096BN100BG104MM108BI" +
  "112BY116KH120CM124CA140CF144LK148TD152CL156CN158TW170CO178CG180CD188CR191HR192CU196CY203CZ204BJ208DK214DO218EC222SV226GQ" +
  "231ET232ER233EE238FK242FJ246FI250FR260TF262DJ266GA268GE270GM275PS276DE288GH300GR304GL320GT324GN328GY332HT340HN348HU352IS" +
  "356IN360ID364IR368IQ372IE376IL380IT384CI388JM392JP398KZ400JO404KE408KP410KR414KW417KG418LA422LB426LS428LV430LR434LY440LT" +
  "442LU450MG454MW458MY466ML478MR484MX496MN498MD499ME504MA508MZ512OM516NA524NP528NL540NC548VU554NZ558NI562NE566NG578NO586PK" +
  "591PA598PG600PY604PE608PH616PL620PT624GW626TL630PR634QA642RO643RU646RW682SA686SN688RS694SL703SK704VN705SI706SO710ZA716ZW" +
  "724ES728SS729SD732EH740SR748SZ752SE756CH760SY762TJ764TH768TG780TT784AE788TN792TR795TM800UG804UA807MK818EG826GB834TZ840US" +
  "854BF858UY860UZ862VE887YE894ZM"
export const A2 = new Map<string, string>()
for (let i = 0; i < ISO.length; i += 5) A2.set(ISO.slice(i, i + 3), ISO.slice(i + 3, i + 5))

/** Too small to draw at this scale: a dot at [longitude, latitude]. */
export const SMALL: Record<string, [number, number]> = {
  SG: [103.82, 1.35], HK: [114.17, 22.32], MO: [113.54, 22.19], BH: [50.56, 26.07], MT: [14.4, 35.9], MV: [73.5, 4.2],
  MU: [57.55, -20.2], AD: [1.52, 42.5], MC: [7.42, 43.74], LI: [9.55, 47.16], BB: [-59.6, 13.1], GU: [144.79, 13.44],
}

export type Country = { d: string; a2?: string; x: number; y: number }
export type MapData = { countries: Country[]; dots: { a2: string; x: number; y: number }[]; at: (a2: string) => { x: number; y: number } | null }

let made: MapData | null = null
export function worldMap(): MapData {
  if (made) return made
  const topo = atlas as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>
  const all = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>
  const feats = all.features.filter((f) => f.id !== "010")
  const proj = geoEqualEarth().fitExtent([[4, 4], [MAP_W - 4, MAP_H - 4]], { type: "FeatureCollection", features: feats })
  const path = geoPath(proj).digits(1)
  const r1 = (v: number) => Math.round(v * 10) / 10
  const countries: Country[] = feats.map((f) => {
    const a2 = f.properties.name === "Kosovo" ? "XK" : A2.get(String(f.id))
    let best: Feature = f
    if (f.geometry.type === "MultiPolygon") {
      const polys = (f.geometry).coordinates.map((c): Feature => ({ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: c } }))
      best = polys.sort((a, b) => path.area(b) - path.area(a))[0]
    }
    const [x, y] = path.centroid(best)
    return { d: path(f) ?? "", a2, x: r1(x), y: r1(y) }
  })
  const dots = Object.entries(SMALL).map(([a2, ll]) => { const [x, y] = proj(ll) ?? [0, 0]; return { a2, x: r1(x), y: r1(y) } })
  const anchor = new Map<string, { x: number; y: number }>()
  for (const c of countries) if (c.a2) anchor.set(c.a2, c)
  for (const d of dots) anchor.set(d.a2, d)
  made = { countries, dots, at: (a2) => anchor.get(a2) ?? null }
  return made
}

/** Where the Southeast Asia inset (and the mobile "Đông Nam Á" view) looks: x, y, width, height. */
export const SEA = { x: 673, y: 156, w: 170, h: 81.5 }

/** The map's ramp from 0 to 1: pale, coral, vermilion, oxblood (inside .sv2, styles/stats.css). */
export function heatAt(v: number) {
  const t = Math.max(0, Math.min(1, v))
  if (t < 0.45) return `color-mix(in srgb, var(--sv-map-mid) ${Math.round((t / 0.45) * 100)}%, var(--sv-map-lo))`
  if (t < 0.8) return `color-mix(in srgb, var(--sv-red) ${Math.round(((t - 0.45) / 0.35) * 100)}%, var(--sv-map-mid))`
  return `color-mix(in srgb, var(--sv-heat-hi) ${Math.round(((t - 0.8) / 0.2) * 100)}%, var(--sv-red))`
}
