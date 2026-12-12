// A year of statement lines, summed up for Sao kê Wrapped (/wrapped/): the brands paid most, money
// per category, cups of coffee, Grab rides, the biggest month, and what didn't match. Only money
// going out counts; money coming in is left alone.
//
// No imports at run time, so Node runs this file as it is in the tests (scripts/test-wrapped.mjs).
import type { Txn } from "./statement.ts"

export type WBrand = { id: string; name: string; category: string; background: string }
export type Tally<TKey> = { key: TKey; count: number; total: number }
export type Year = {
  year: number
  /** Every year in the file, newest first. */
  years: number[]
  /** Payments out this year, and their total. */
  count: number
  spent: number
  /** Payments that matched a brand. */
  matched: number
  matchedSpent: number
  brands: Tally<WBrand>[]
  categories: Tally<string>[]
  /** Money out per month, January first. */
  months: number[]
  biggestMonth: number
  cups: number
  grabRides: number
  unmatched: { count: number; total: number; top: (Tally<string> & { example: string })[] }
  first: string
  last: string
}

/**
 * Cups of coffee: one payment at a café is one cup. The "Coffee & tea" category, plus the coffee
 * chains that share "Coffee & fast food" with KFC and Lotteria.
 */
export const CUP_CATEGORY = "Coffee & tea"
export const CUP_ALSO = new Set(["highlands", "starbucks", "phuc-long"])
export const isCup = (b: WBrand) => b.category === CUP_CATEGORY || CUP_ALSO.has(b.id)

const fold = (s: string) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d")
/** A Grab payment that is a ride, not GrabFood, GrabMart, GrabExpress or a gift card. */
export const isGrabRide = (text: string) => !/food|mart|express|gift|paylater/.test(fold(text))

/** "MBVCB.1234567.CT tu 0123456789 …" → "mbvcb # ct tu # …": numbers out, so one payee's lines group together. */
export const lineKey = (text: string) => fold(text).replace(/\d[\d.,/:-]*/g, "#").replace(/[^a-z#]+/g, " ").replace(/(# ?)+/g, "# ").trim().slice(0, 48)

function tally<TKey>(map: Map<string, Tally<TKey>>, id: string, key: TKey, amount: number) {
  const t = map.get(id) ?? { key, count: 0, total: 0 }
  t.count++
  t.total += amount
  map.set(id, t)
}
const byTotal = <TKey>(a: Tally<TKey>, b: Tally<TKey>) => b.total - a.total || b.count - a.count

/**
 * Sums up one year (the newest in the file unless `year` is given). `match` turns a description
 * into a brand; when the description names none, the other side's name (`party`) is tried.
 */
export function summarize<TBrand extends WBrand>(txns: Txn[], match: (text: string) => TBrand | null, year?: number): Year {
  const out = txns.filter((t) => t.dir === "out")
  const years = [...new Set(out.map((t) => Number(t.date.slice(0, 4))))].sort((a, b) => b - a)
  const y = year && years.includes(year) ? year : years[0] ?? new Date().getFullYear()
  const list = out.filter((t) => Number(t.date.slice(0, 4)) === y).sort((a, b) => a.date.localeCompare(b.date))
  const brands = new Map<string, Tally<WBrand>>()
  const categories = new Map<string, Tally<string>>()
  const lines = new Map<string, Tally<string> & { example: string }>()
  const months = Array<number>(12).fill(0)
  let spent = 0, matched = 0, matchedSpent = 0, cups = 0, grabRides = 0, unCount = 0, unTotal = 0
  for (const t of list) {
    spent += t.amount
    months[Number(t.date.slice(5, 7)) - 1] += t.amount
    const brand = match(t.text) ?? (t.party ? match(t.party) : null)
    if (!brand) {
      unCount++
      unTotal += t.amount
      const k = lineKey(t.text || t.party) || "?"
      const l = lines.get(k) ?? { key: k, count: 0, total: 0, example: t.text || t.party }
      l.count++
      l.total += t.amount
      lines.set(k, l)
      continue
    }
    matched++
    matchedSpent += t.amount
    tally(brands, brand.id, { id: brand.id, name: brand.name, category: brand.category, background: brand.background }, t.amount)
    tally(categories, brand.category, brand.category, t.amount)
    if (isCup(brand)) cups++
    if (brand.id === "grab" && isGrabRide(t.text)) grabRides++
  }
  const biggestMonth = months.reduce((best, v, i) => (v > months[best] ? i : best), 0)
  return {
    year: y, years, count: list.length, spent, matched, matchedSpent,
    brands: [...brands.values()].sort(byTotal),
    categories: [...categories.values()].sort(byTotal),
    months, biggestMonth, cups, grabRides,
    unmatched: { count: unCount, total: unTotal, top: [...lines.values()].sort((a, b) => b.count - a.count || b.total - a.total).slice(0, 12) },
    first: list[0]?.date ?? "", last: list.at(-1)?.date ?? "",
  }
}

/** 12_340_000 → "12,3 tr" / "12.3M"; 980_000 → "980k"; for the card and the tiles. */
export function shortVnd(n: number, vi: boolean): string {
  const f = (v: number, unit: string) => `${(Math.round(v * 10) / 10).toLocaleString(vi ? "vi-VN" : "en-US")}${unit}`
  if (n >= 1e9) return f(n / 1e9, vi ? " tỷ" : "B")
  if (n >= 1e6) return f(n / 1e6, vi ? " tr" : "M")
  if (n >= 1e3) return `${Math.round(n / 1e3).toLocaleString(vi ? "vi-VN" : "en-US")}k`
  return String(Math.round(n))
}
export const fullVnd = (n: number, vi: boolean) => (vi ? `${Math.round(n).toLocaleString("vi-VN")} ₫` : `₫${Math.round(n).toLocaleString("en-US")}`)
