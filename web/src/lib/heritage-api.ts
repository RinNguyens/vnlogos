// The browser side of Di sản packs paid by VietQR: talks to worker/heritage.js on the same origin
// (in `pnpm dev`, Vite proxies /api to `wrangler dev`). The last order's code and token are kept in
// localStorage, so a reload or a closed tab comes back to the same payment.
import { ApiError } from "@/lib/sponsor-api"

export { ApiError }

export type HeritageOrder = {
  code: string; token: string; amount: number; tier: string; edition: string | null
  /** The cart's lines: Personal provinces, or one tier that opens every province. */
  items: { tier: string; edition: string | null; price: number }[]
  status: "pending" | "paid"; paid: number; qr: string
  bank: { bin: string; name: string; account: string; holder: string }; content: string
}
/** Once paid, the packs the order opens: its province, or every province on sale. */
export type HeritageStatus = Omit<HeritageOrder, "token"> & { packs?: { id: string; name: string; version: string }[] }

const KEY = "vnlogos:heritage-order"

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

export type CartItem = { tier: string; edition: string | null }

/** One order for the whole cart: one payment code, one VietQR. The Worker prices it. */
export const createHeritageOrder = (items: CartItem[], lang: string, buyer: { name: string; email: string }) =>
  call<HeritageOrder>("/api/heritage/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ items, lang, name: buyer.name.trim(), email: buyer.email.trim() }) })

export const heritageStatus = (code: string, token: string) =>
  call<HeritageStatus>(`/api/heritage/status?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}`, { cache: "no-store" })

export const zipUrl = (code: string, token: string, edition: string) =>
  `/api/heritage/zip?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}&e=${encodeURIComponent(edition)}`

export function savedHeritage(): { code: string; token: string } | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null")
    return v && typeof v.code === "string" && typeof v.token === "string" ? v : null
  } catch {
    return null
  }
}
export const saveHeritage = (code: string, token: string) => localStorage.setItem(KEY, JSON.stringify({ code, token }))
export const forgetHeritage = () => localStorage.removeItem(KEY)
