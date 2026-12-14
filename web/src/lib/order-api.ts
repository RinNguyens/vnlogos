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
  buyer: { name: string; email: string }
  /** To a signed-in visitor: whether the order is in their account, in nobody's, or in someone else's. */
  account?: "mine" | "none" | "other" | null
  qr: string; bank: { bin: string; name: string; account: string; holder: string }; content: string
  sponsor?: {
    days: number; promo: string | null; lapsed: boolean; promoUntil: string | null; renews: string | null
    card: { name: string; status: "live" | "waiting" | "off"; from: string | null; to: string | null } | null
  }
  commission?: { package: string; days: number; brief: string; refs: string[] }
  heritage?: {
    tier: string; edition: string | null; editionName: string | null; downloads: number
    items?: { tier: string; edition: string | null; editionName: string | null; price: number }[]
  }
}

export async function orderView(code: string, token: string): Promise<OrderView> {
  let res: Response
  try {
    res = await fetch(`/api/order?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}`, { cache: "no-store" })
  } catch {
    throw new ApiError("network", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(String(data.error || "server"), res.status)
  return data as OrderView
}

/** Drops this browser's saved order of that kind, so its pay page shows a fresh form. */
export function forgetSaved(kind: OrderKind) {
  if (kind === "commission") forgetCommission()
  else if (kind === "heritage") forgetHeritage()
  else forgetOrder()
}
