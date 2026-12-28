// The logos the home page shows by name: the hero's table, "Why vnlogos", the two wheels and the pit of the closing
// call. Brands, banks and dishes are looked up in the library's data, so one that leaves it (a
// removal, data/removed.json) leaves the page with the next build. Tech logos are not in the home
// page's bundle (the list is 300 KB, @/lib/tech), so they are named here by id and name, and the
// route's loader checks the ids against the list while the page is prerendered (`gone`).
import { banks, brandById, brands, dishById, dishes, type Bank, type Brand, type Dish } from "@/lib/data"
import { techUrl } from "@/lib/tech-file"

export type Pick = {
  kind: "brand" | "bank" | "dish" | "tech"; id: string; name: string
  /** A small file: the brand's 128px thumbnail, the bank's round mark, the dish's icon, the tech logo. */
  src: string
  /** The tech logo drawn for dark grounds, where the plain one is dark ink. */
  dark?: string
  /** A brand thumbnail is cut out: its tile colour goes under it. */
  bg?: string
  /** Its own page, as a SiteLink path. */
  to: string
  /** What it is, on the tech wheel: [English, Vietnamese]. */
  tag?: [string, string]
}

const brand = (b: Brand): Pick => ({ kind: "brand", id: b.id, name: b.name, src: `/thumbs/brands/${b.id}.png`, bg: b.background, to: `logo/${b.id}/` })
const dish = (d: Dish): Pick => ({ kind: "dish", id: d.id, name: d.name, src: `/logos/${d.logos.icon.file}`, to: `logo/${d.id}/` })
const bank = (b: Bank): Pick => ({ kind: "bank", id: b.id, name: b.name, src: `/logos/${b.logos.round!.file}`, to: `logo/${b.id}/` })

// Tech and Web3 logos, as data/tech.json names them. `d` marks the ones with a file for dark grounds.
type TechRow = [id: string, name: string, d?: 1]
const TECH: TechRow[] = [
  ["github", "GitHub", 1], ["react", "React", 1], ["openai", "OpenAI", 1], ["figma", "Figma"], ["python", "Python"], ["docker", "Docker"],
  ["typescript", "TypeScript"], ["claude", "Claude"], ["vue", "Vue.js", 1], ["tailwindcss", "Tailwind CSS"],
  ["nodejs", "Node.js"], ["postgresql", "PostgreSQL", 1], ["supabase", "Supabase"],
]
const WEB3: TechRow[] = [
  ["bitcoin", "Bitcoin"], ["ethereum", "Ethereum", 1], ["bnb", "BNB"], ["solana", "Solana"], ["tether", "Tether"], ["axie-infinity", "Axie Infinity"],
  ["coin98", "Coin98"], ["metamask", "MetaMask", 1], ["chainlink", "Chainlink"], ["avalanche", "Avalanche"],
]
const tech = ([id, name, d]: TechRow): Pick => ({ kind: "tech", id, name, src: techUrl({ id }), dark: d ? techUrl({ id }, "dark") : undefined, to: `tech/${id}/` })

/** Every tech id named here, for the loader's check. */
export const TECH_IDS = [...TECH, ...WEB3].map((r) => r[0])

const HERO_BRANDS = ["cong-ca-phe", "momo", "highlands", "vietnam-airlines", "grab", "shopee", "gs25", "phuc-long", "tiki", "viettel"]
/** The logos that fly out of "npm i vnlogos" when it is copied (burst.tsx), from the left to the right. */
const BURST_BRANDS = ["highlands", "momo", "phuc-long", "vietnam-airlines", "shopee", "grab", "tiki", "viettel", "zalo", "vinamilk", "cong-ca-phe", "the-coffee-house"]
const HERO_DISHES = ["bun-cha", "com-tam", "pho-bo", "bun-bo-hue", "mi-quang", "cao-lau", "ca-phe-sua-da", "banh-xeo", "banh-mi-hoi-an", "goi-cuon"]
const PIT_BRANDS = [
  ...HERO_BRANDS, "the-coffee-house", "katinat", "circle-k", "winmart", "ministop", "bach-hoa-xanh", "aeon", "lotteria", "zalopay", "vnpay", "be", "zalo", "vnpt", "fpt",
  "vinfast", "vingroup", "vinamilk", "masan", "vietjet", "the-gioi-di-dong", "cellphones", "dien-may-xanh", "pharmacity", "long-chau", "petrolimex", "cgv",
  "lotte-cinema", "galaxy-cinema", "bitis", "canifa", "ananas", "coolmate", "mixue", "pizza-4ps", "haidilao", "starbucks", "kfc", "jollibee", "pho-thin", "sun-group",
]
// What each logo on the tech wheel is.
const WHEEL_TECH: [id: string, en: string, vi: string][] = [
  ["react", "Framework", "Framework"], ["typescript", "Language", "Ngôn ngữ"], ["claude", "AI", "AI"], ["docker", "DevOps", "DevOps"], ["figma", "Design", "Thiết kế"],
  ["postgresql", "Database", "Database"], ["python", "Language", "Ngôn ngữ"], ["nodejs", "Runtime", "Runtime"], ["supabase", "Database", "Database"], ["tailwindcss", "CSS", "CSS"],
]

/** The tech logos of "Why vnlogos", dev and Web3 in turn. */
const WHY_TECH = ["react", "bitcoin", "figma", "ethereum", "github", "docker", "solana", "typescript", "python", "tether", "claude", "vue"]

/** The named ids the data still has, topped up from the rest of the data to `n`. */
function named<TEntry extends { id: string }>(ids: string[], byId: Map<string, TEntry>, all: TEntry[], n: number) {
  const out = ids.map((id) => byId.get(id)).filter((e): e is TEntry => !!e)
  for (const e of all) { if (out.length >= n) break; if (!out.includes(e)) out.push(e) }
  return out.slice(0, n)
}

export type Picks = ReturnType<typeof homePicks>

/** `gone`: tech ids the library no longer has (the route's loader). */
export function homePicks(gone: string[] = []) {
  const live = (rows: TechRow[]) => rows.filter((r) => !gone.includes(r[0])).map(tech)
  const techs = live(TECH), web3 = live(WEB3)
  const heroBrands = named(HERO_BRANDS, brandById, brands, 10).map(brand)
  const heroDishes = named(HERO_DISHES, dishById, dishes, 10).map(dish)
  const round = banks.filter((b) => b.logos.round).slice(0, 10).map(bank)
  // A column of the hero's table is one logo of each row; the shortest row sets how many there are.
  const n = Math.min(heroBrands.length, techs.length, web3.length, heroDishes.length, 10)
  const techById = new Map([...techs, ...web3].map((p) => [p.id, p]))
  return {
    cols: Array.from({ length: n }, (_, i) => [heroBrands[i], techs[i], web3[i], heroDishes[i]]),
    burst: named(BURST_BRANDS, brandById, brands, 12).map(brand),
    banks: round,
    techs: WHEEL_TECH.flatMap(([id, en, vi]): Pick[] => { const p = techById.get(id); return p ? [{ ...p, tag: [en, vi] }] : [] }),
    why: {
      brands: named(PIT_BRANDS, brandById, brands, 42).map(brand),
      techs: WHY_TECH.flatMap((id) => techById.get(id) ?? []),
      dishes: heroDishes.slice(0, 4).map((p) => ({ ...p, seal: `/logos/${dishById.get(p.id)!.logos.seal.file}` })),
    },
    pit: [...PIT_BRANDS.map((id) => brandById.get(id)).filter((b): b is Brand => !!b).map(brand), ...techs, ...web3, ...heroDishes, ...round],
  }
}
