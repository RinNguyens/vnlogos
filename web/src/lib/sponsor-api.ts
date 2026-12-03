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
export type Status = Omit<Order, "token"> & { sponsor: CardState | null }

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

export const createOrder = (promo: string, lang: string) =>
  call<Order>("/api/sponsor/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ promo: promo || undefined, lang }) })

export const orderStatus = (code: string, token: string) =>
  call<Status>(`/api/sponsor/status?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}`)

export const submitCard = (form: FormData) =>
  call<{ ok: true; status: "live" | "waiting"; card: Sponsor }>("/api/sponsor/submit", { method: "POST", body: form })

// Always ask the server: browsers that loaded the list while it was sent with a max-age (raised to
// 4 hours by the zone's Browser Cache TTL) would otherwise keep showing an old one.
export const runningSponsors = () => call<{ sponsors: Sponsor[]; slots: number; taken: number }>("/api/sponsors", { cache: "no-cache" })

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
