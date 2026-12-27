// The gifts for sponsors (web/src/content/sponsor-offer.json, `gifts`): five events where the sponsor
// card costs less and stays longer. The Worker says which run today (/api/sponsors, worker/gifts.js),
// so a gift is only ever shown while its code works; the prices come from the shared settings file.
// Which gifts this browser has been shown is kept in local storage (vn-gift, see /privacy/#storage).
import { useEffect, useState } from "react"
import { OFFER } from "@/content/sponsor"
import { sponsorsNow } from "@/lib/sponsor-api"

export type GiftId = "new-year" | "stars" | "v1" | "black-friday" | "birthday"
export type Gift = { id: GiftId; code: string; vnd: number; usd: number; days: number; from: string; to: string; /** Percent off. */ off: number }

const KEY = "vn-gift"

/** 7.3 → "7.30", 8 → "8". */
export const dollars = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2))

function gift(id: string, from: string, to: string): Gift | null {
  const g = OFFER.gifts.find((x) => x.id === id)
  return g ? { id: g.id as GiftId, code: g.code, vnd: g.vnd, usd: g.usd, days: g.days, from, to, off: Math.round((1 - g.vnd / OFFER.card.vnd) * 100) } : null
}

/** The gifts running now, the lowest price first; none when every sponsor slot is taken or the server is away. */
export const giftsNow = (): Promise<Gift[]> => sponsorsNow().then(
  (r) => (r.taken < r.slots ? (r.gifts ?? []).flatMap((g) => gift(g.id, g.from, g.to) ?? []) : []),
  () => [],
)

export function useGifts(): Gift[] {
  const [list, setList] = useState<Gift[]>([])
  useEffect(() => {
    let on = true
    giftsNow().then((l) => on && setList(l))
    return () => { on = false }
  }, [])
  return list
}

/** Any gift out of its days, to look at: ?gift=new-year, stars, v1, black-friday or birthday. */
export function giftPreview(): Gift | null {
  const id = new URLSearchParams(location.search).get("gift")
  if (!id) return null
  const g = OFFER.gifts.find((x) => x.id === id)
  const day = (n: number) => new Date(Date.now() + n * 864e5).toLocaleDateString("sv-SE")
  return g ? gift(id, g.from ?? day(0), g.to ?? day(g.run - 1)) : null
}

const seen = () => (localStorage.getItem(KEY) || "").split(",")

let up: Promise<Gift | null> | null = null
/**
 * The gift that opens by itself during this page load, or null: a running one this browser has not been
 * shown. Decided once, so the home page's hello (welcome.tsx) knows to wait for another day.
 */
export const giftUp = (): Promise<Gift | null> => (up ??= giftsNow().then((list) => {
  try {
    const had = seen()
    return list.find((g) => !had.includes(g.code)) ?? null
  } catch {
    return null // no storage, no way to remember it was shown: don't
  }
}))

export function rememberGift(code: string) {
  try { localStorage.setItem(KEY, [...new Set([...seen(), code])].filter(Boolean).join(",")) } catch { /* storage blocked */ }
}
