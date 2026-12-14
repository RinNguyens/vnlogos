// The browser side of Đặt vẽ riêng (/commission/): talks to worker/commission.js on the same origin
// (in `pnpm dev`, Vite proxies /api to `wrangler dev`). The order's code and token are kept in
// localStorage, so a reload or a closed tab comes back to the same payment.
import { ApiError } from "@/lib/sponsor-api"

export { ApiError }

export type CommissionOrder = {
  code: string; token: string; amount: number; days: number; package: string
  status: "pending" | "paid"; paid: number; qr: string
  bank: { bin: string; name: string; account: string; holder: string }; content: string
}
export type CommissionStatus = Omit<CommissionOrder, "token">
export type Availability = { open: boolean; left: number; perMonth: number; next: string | null }
export type Brief = { package: string; brief: string; refs: string; name: string; email: string; agree: boolean; lang: string }

const KEY = "vnlogos:commission-order"

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, init)
  } catch {
    throw new ApiError("network", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new ApiError(String(data.error || "server"), res.status), { next: data.next as string | undefined })
  return data as T
}

export const availability = () => call<Availability>("/api/commission/open", { cache: "no-store" })

export const createCommission = (b: Brief) =>
  call<CommissionOrder>("/api/commission/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) })

export const commissionStatus = (code: string, token: string) =>
  call<CommissionStatus>(`/api/commission/status?code=${encodeURIComponent(code)}&t=${encodeURIComponent(token)}`)

export function savedCommission(): { code: string; token: string } | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null")
    return v && typeof v.code === "string" && typeof v.token === "string" ? v : null
  } catch {
    return null
  }
}
export const saveCommission = (code: string, token: string) => localStorage.setItem(KEY, JSON.stringify({ code, token }))
export const forgetCommission = () => localStorage.removeItem(KEY)
