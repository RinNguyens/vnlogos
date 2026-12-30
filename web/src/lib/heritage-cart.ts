// The Di sản cart: the provinces picked one by one (Personal), or one tier that opens every province
// (Commercial, Extended), never both, since every province already holds the ones picked. Kept in
// localStorage, the same on every tab (the storage event), until an order is made from it on
// /heritage/pay/. worker/heritage.js checks it again and prices it; nothing here is trusted.
import { useSyncExternalStore } from "react"
import { TIERS, editionById, personalTier, priceNow, type Sale, type Tier } from "@/content/heritage"
import type { Price } from "@/content/sponsor"

export type Cart = { all: string | null; editions: string[] }

const KEY = "vnlogos:heritage-cart"
const EMPTY: Cart = { all: null, editions: [] }
const onSale = (id: string) => TIERS.some((t) => t.id === id && t.price > 0 && t !== personalTier)

let current: Cart = EMPTY
let loaded = false
const listeners = new Set<() => void>()

function read(): Cart {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null")
    const all = typeof v?.all === "string" && onSale(v.all) ? v.all : null
    const editions = Array.isArray(v?.editions) ? [...new Set(v.editions.filter((e: unknown) => typeof e === "string" && editionById.has(e)))] as string[] : []
    return all ? { all, editions: [] } : { all: null, editions }
  } catch {
    return EMPTY
  }
}

function load() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  current = read()
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return
    current = read()
    listeners.forEach((f) => f())
  })
}

function write(next: Cart) {
  current = next
  try {
    if (!next.all && !next.editions.length) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, JSON.stringify(next))
  } catch { /* private mode: the cart lasts as long as the tab */ }
  listeners.forEach((f) => f())
}

const subscribe = (f: () => void) => {
  load()
  listeners.add(f)
  return () => listeners.delete(f)
}
const snapshot = () => (load(), current)

/** The cart, empty on the server and in the first render (prerendered pages have none). */
export const useCart = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY)

export const cart = {
  get: snapshot,
  has: (id: string) => snapshot().editions.includes(id),
  /** Adds a province; a tier that opens every province gives way to it. */
  add: (id: string) => {
    const c = snapshot()
    if (!editionById.has(id) || c.editions.includes(id)) return false
    write({ all: null, editions: [...c.editions, id] })
    return true
  },
  remove: (id: string) => write({ ...snapshot(), editions: snapshot().editions.filter((e) => e !== id) }),
  toggle: (id: string) => (cart.has(id) ? (cart.remove(id), false) : cart.add(id)),
  /** One tier for every province: the provinces picked one by one go. */
  setAll: (tier: string | null) => write(tier && onSale(tier) ? { all: tier, editions: [] } : { all: null, editions: snapshot().editions }),
  clear: () => write(EMPTY),
}

export type Line = { tier: Tier; edition: string | null; price: Price }

/** The cart as the lines of an order, at the prices of the running event: what the page shows, and the items sent to the Worker. */
export function linesOf(c: Cart, sale: Sale | null): Line[] {
  const all = c.all ? TIERS.find((t) => t.id === c.all) : null
  if (all) return [{ tier: all, edition: null, price: priceNow(all, sale) }]
  if (!personalTier) return []
  const tier = personalTier
  return c.editions.filter((e) => editionById.has(e)).map((e) => ({ tier, edition: e, price: priceNow(tier, sale) }))
}

export const total = (lines: Line[]): Price => lines.reduce((n, l) => ({ vnd: n.vnd + l.price.vnd, usd: n.usd + l.price.usd }), { vnd: 0, usd: 0 })
/** How much more `to` costs than `from`. */
export const gapOf = (to: Price, from: Price): Price => ({ vnd: to.vnd - from.vnd, usd: to.usd - from.usd })
export const count = (c: Cart) => (c.all ? 1 : c.editions.length)
