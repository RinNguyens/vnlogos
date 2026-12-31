// One order as worker/orders-admin.js reports it, and the words /stats/orders/ uses for it.
export type Order = {
  code: string; kind: "sponsor" | "commission" | "heritage"; what: string; amount: number; status: "pending" | "paid"; lang: string
  name: string; email: string; created: string; paid_at: string | null; via: "vietqr" | "polar" | null
  /** Bought while signed in. `checkout`: the Polar checkout that paid it. `renews`: the code of the card it adds days to. */
  account: boolean; checkout: string | null; renews: string | null
  /** Sponsor cards: days bought, the offer code, and until when an unpaid order keeps the offer. */
  days?: number; promo?: string | null; promoUntil?: string | null; lapsed?: boolean; ended?: boolean
  /** Di sản: one line per province, or one for every province. */
  items: { name: string; price: number }[]
  card: { name: string; url: string; status: string; from: string | null; to: string | null; views: number; clicks: number } | null
  brief: string | null; refs: string | null; downloads: number | null; link: string
}
export type Bank = { name: string; account: string; holder: string }
export type Data = { stamp: string; bank: Bank; orders: Order[] }
export type Result = { code: string; ok: boolean; notes: string[] }
export type Act = "paid" | "delete"
/** The Worker takes this many codes at a time. */
export const MAX_CODES = 50

export const KIND = { sponsor: "Thẻ tài trợ", heritage: "Di sản", commission: "Đặt vẽ" } as const
export const VIA = { vietqr: "VietQR", polar: "Polar" } as const
export const CARD_STATUS: Record<string, string> = { live: "Đang chạy", waiting: "Chờ vẽ lại logo", off: "Đã tắt" }
export const NOTES: Record<string, string> = {
  lapsed: "trả sau 72 giờ nên mất ưu đãi ra mắt: thẻ chạy như thẻ thường. Muốn giữ ưu đãi thì sửa days của đơn bằng tay.",
  over: "trả tiền khi đã hết chỗ (hai người cùng mở mã QR). Cần hoàn tiền hoặc hẹn người mua chờ.",
  "renew-dead": "là đơn gia hạn cho một thẻ không còn chạy. Cần hoàn tiền hoặc bật lại thẻ bằng tay.",
}

const TZ = "Asia/Ho_Chi_Minh"
export const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
export const total = (list: Order[]) => list.reduce((s, o) => s + o.amount, 0)
export const full = (iso: string) => new Date(iso).toLocaleString("vi-VN", { timeZone: TZ, hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" })
export const hour = (iso: string) => new Date(iso).toLocaleTimeString("vi-VN", { timeZone: TZ, hour: "2-digit", minute: "2-digit" })
/** The day in Vietnam, YYYY-MM-DD. */
export const dayOf = (at: string | number) => new Date(at).toLocaleDateString("en-CA", { timeZone: TZ })
export const dmy = (day: string) => day.split("-").reverse().join("/")
export function dayName(day: string) {
  const back = Math.round((Date.parse(dayOf(Date.now())) - Date.parse(day)) / 864e5)
  return back === 0 ? "Hôm nay" : back === 1 ? "Hôm qua" : dmy(day)
}
/** Orders from before the name was asked: the start of the email, or "Đơn cũ". */
export const buyerOf = (o: Order) => o.name || o.email.split("@")[0] || "Đơn cũ, chưa hỏi tên"

/** What was bought, in one line. */
export const whatOf = (o: Order) => (o.kind === "sponsor" ? `${KIND.sponsor} ${o.days} ngày` : `${KIND[o.kind]}: ${o.what}`)

/** Lower case, no accents, for the search box. */
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d")
export function matches(o: Order, q: string) {
  const hay = plain([o.code, o.name, o.email, o.what, KIND[o.kind], o.card?.name, o.card?.url, o.promo, o.via && VIA[o.via], o.amount].filter(Boolean).join(" "))
  // A short word ("ha") has to start a word, or it would be found inside most names; numbers match anywhere.
  const words = hay.split(/[^a-z0-9]+/)
  return plain(q).trim().split(/\s+/).every((w) => (/^[a-z]{1,3}$/.test(w) ? words.some((x) => x.startsWith(w)) : hay.includes(w)))
}

export async function act(action: Act, codes: string[]): Promise<Result[]> {
  const results: Result[] = []
  for (let i = 0; i < codes.length; i += MAX_CODES) {
    const r = await fetch("/stats/orders/api", { credentials: "same-origin", method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, codes: codes.slice(i, i + MAX_CODES) }) })
    // The session ran out: back to the sign-in page.
    if (r.status === 401) location.assign("/stats/login/")
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    results.push(...((await r.json()) as { results: Result[] }).results)
  }
  return results
}

/** The chosen orders as a CSV file, the same columns as the Worker's. */
export function download(list: Order[]) {
  const cell = (v: unknown) => {
    const s = String(v ?? "")
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
    return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
  }
  const head = ["code", "kind", "what", "amount", "status", "name", "email", "lang", "created", "paid_at", "via"]
  const lines = list.map((o) => [o.code, o.kind, o.what, o.amount, o.status, o.name, o.email, o.lang, o.created, o.paid_at, o.via].map(cell).join(","))
  const url = URL.createObjectURL(new Blob([`\ufeff${[head.join(","), ...lines].join("\r\n")}\r\n`], { type: "text/csv;charset=utf-8" }))
  const a = Object.assign(document.createElement("a"), { href: url, download: "vnlogos-orders-selected.csv" })
  a.click()
  URL.revokeObjectURL(url)
}
