// The browser side of the order page (/order/): one call to worker/receipt.js on the same origin, for any
// order sold by VietQR (sponsor card VNL, hand-drawn set VNV, Di sản pack VNH). Each kind keeps its own
// last order in localStorage (sponsor-api, commission-api, heritage-api); the page forgets it when the
// buyer starts over.
import { forgetCommission } from "@/lib/commission-api"
import { forgetHeritage } from "@/lib/heritage-api"
import { ApiError, forgetOrder } from "@/lib/sponsor-api"

export { ApiError }

export type OrderKind = "sponsor" | "commission" | "heritage"

export type OrderView = {
  code: string; kind: OrderKind; status: "pending" | "paid"; amount: number; paid: number; lang: "vi" | "en"
  created: string; paidAt: string | null
  /** How it was paid, once it is; and whether it can be paid on Polar while it isn't. */
  via: "vietqr" | "polar" | null; polar: boolean
  /** Asked with a checkout id: that Polar checkout's status, or null when Polar didn't say. */
  checkout: "open" | "confirmed" | "succeeded" | "failed" | "expired" | "missing" | null
  buyer: { name: string; email: string }
  /** To a signed-in visitor: whether the order is in their account, in nobody's, or in someone else's. */
  account?: "mine" | "none" | "other" | null
  qr: string; bank: { bin: string; name: string; account: string; holder: string }; content: string
  sponsor?: {
    days: number; promo: string | null; lapsed: boolean; /** A gift order left unpaid for 72 hours. */ ended: boolean; promoUntil: string | null; renews: string | null
    card: { name: string; status: "live" | "waiting" | "off"; from: string | null; to: string | null } | null
  }
  commission?: { package: string; days: number; brief: string; refs: string[] }
  heritage?: {
    tier: string; edition: string | null; editionName: string | null; downloads: number
    items?: { tier: string; edition: string | null; editionName: string | null; price: number }[]
  }
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, { cache: "no-store", ...init })
  } catch {
    throw new ApiError("network", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(String(data.error || "server"), res.status)
  return data as T
}

/** `checkout` is the Polar checkout the buyer just came back from; the Worker asks Polar about it. */
export const orderView = (code: string, token: string, checkout?: string | null) =>
  call<OrderView>(`/api/order?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}${checkout ? `&checkout=${encodeURIComponent(checkout)}` : ""}`)

/** Which kinds of order can be paid on Polar right now. */
export const payMethods = () => call<{ polar: { heritage: boolean; sponsor: boolean } }>("/api/order/methods")

/** Makes a Polar checkout for an unpaid order and goes to it. Rejects when there is none to go to. */
export async function goToPolar(code: string, token: string) {
  const { url } = await call<{ url: string }>("/api/order/polar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code, t: token }) })
  location.assign(url)
}

/** Drops this browser's saved order of that kind, so its pay page shows a fresh form. */
export function forgetSaved(kind: OrderKind) {
  if (kind === "commission") forgetCommission()
  else if (kind === "heritage") forgetHeritage()
  else forgetOrder()
}
