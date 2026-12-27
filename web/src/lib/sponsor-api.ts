// The browser side of sponsor-card payments: talks to worker/sponsor.js on the same origin
// (in `pnpm dev`, Vite proxies /api to `wrangler dev` on port 8788). The order's code and token are
// kept in localStorage, so a reload or a closed tab picks up the same payment.
import type { Sponsor } from "@/content/sponsor"

export type Order = {
  code: string; token: string; amount: number; days: number; promo: string | null
  status: "pending" | "paid"; paid: number; qr: string
  bank: { bin: string; name: string; account: string; holder: string }; content: string
}
export type CardState = Sponsor & { email: string; status: "live" | "waiting" | "off"; upload: boolean }
export type Renewal = Omit<Order, "token"> & { renews: string }
export type Stats = { days: { d: string; views: number; clicks: number }[]; views: number; clicks: number }
export type Packs = { limit: number; picked: { id: string; name: string; downloads: number }[] }
/** A paid first order also carries its packs, any unpaid renewal, how many were paid, and the card's counts. */
export type Status = Omit<Order, "token"> & {
  renews: string | null; sponsor: CardState | null
  packs?: Packs; renewal?: Renewal | null; renewed?: number; stats?: Stats
}

const KEY = "vnlogos:sponsor-order"

export class ApiError extends Error {
  constructor(public code: string, public status: number) { super(code) }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, init)
  } catch {
    throw new ApiError("network", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(String(data.error || "server"), res.status)
  return data as T
}

export const createOrder = (promo: string, lang: string, buyer: { name: string; email: string }) =>
  call<Order>("/api/sponsor/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ promo: promo || undefined, lang, name: buyer.name.trim(), email: buyer.email.trim() }) })

export const orderStatus = (code: string, token: string) =>
  call<Status>(`/api/sponsor/status?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}`)

export const submitCard = (form: FormData) =>
  call<{ ok: true; status: "live" | "waiting"; card: Sponsor }>("/api/sponsor/submit", { method: "POST", body: form })

const postJson = <T,>(path: string, body: object) =>
  call<T>(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })

/** Another 30 days for the card: a new payment code and QR (the same one while it is unpaid). */
export const renewCard = (code: string, token: string) => postJson<Renewal>("/api/sponsor/renew", { code, t: token })
/** The buyer takes the card down. Final. */
export const takeDown = (code: string, token: string) => postJson<{ ok: true }>("/api/sponsor/off", { code, t: token })
/** One of the Di sản packs that come with the card. Final. */
export const pickPack = (code: string, token: string, edition: string) => postJson<{ ok: true; picked: string[] }>("/api/sponsor/pick", { code, t: token, edition })
export const packUrl = (code: string, token: string, edition: string) =>
  `/api/sponsor/pack?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}&e=${encodeURIComponent(edition)}`

// Always ask the server: browsers that loaded the list while it was sent with a max-age (raised to
// 4 hours by the zone's Browser Cache TTL) would otherwise keep showing an old one.
type Running = { sponsors: Sponsor[]; slots: number; taken: number; gifts?: { id: string; from: string; to: string }[] }
let now: Promise<Running> | null = null
/** The running cards and gifts (lib/gifts.ts): one request per page load, shared by all who ask. */
export const sponsorsNow = () => (now ??= call<Running>("/api/sponsors", { cache: "no-cache" }))

export function savedOrder(): { code: string; token: string } | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null")
    return v && typeof v.code === "string" && typeof v.token === "string" ? v : null
  } catch {
    return null
  }
}
export const saveOrder = (code: string, token: string) => localStorage.setItem(KEY, JSON.stringify({ code, token }))
export const forgetOrder = () => localStorage.removeItem(KEY)

// ---------- Counting views and clicks of sponsor cards ----------
// Each card on screen is reported once per page (path), batched for a second; a click goes at once.
// sendBeacon survives the page closing and carries no cookie the site sets (it sets none).

const shown = new Set<string>()
let queue: string[] = []
let timer: ReturnType<typeof setTimeout> | null = null

function beacon(body: object) {
  try {
    navigator.sendBeacon("/api/sponsor/seen", new Blob([JSON.stringify(body)], { type: "text/plain" }))
  } catch { /* counting is best effort */ }
}

export function cardSeen(id: string) {
  const key = `${location.pathname}|${id}`
  if (shown.has(key)) return
  shown.add(key)
  queue.push(id)
  timer ??= setTimeout(() => { beacon({ v: queue }); queue = []; timer = null }, 1000)
}

export const cardClicked = (id: string) => beacon({ c: id })

/** The sponsor's link with utm_source=vnlogos, unless it already names a source. */
export function withUtm(url: string) {
  try {
    const u = new URL(url)
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", "vnlogos")
      u.searchParams.set("utm_medium", "sponsor")
    }
    return u.toString()
  } catch {
    return url
  }
}
