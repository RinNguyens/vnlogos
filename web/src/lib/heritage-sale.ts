// The Di sản event running now (`sales` in web/src/content/heritage-pay.json), on Vietnam's clock like
// the Worker that prices the order (worker/heritage.js).
import { useEffect, useState } from "react"
import { SALES, saleOn, type Sale } from "@/content/heritage"

/** null in the prerendered page, so a page built during an event never shows it afterwards. */
export function useSale(): Sale | null {
  const [sale, setSale] = useState<Sale | null>(null)
  useEffect(() => {
    // In `pnpm dev` only, to look at one out of its days: ?sale=new-year. The Worker still charges the day's price.
    const look = import.meta.env.DEV ? new URLSearchParams(location.search).get("sale") : null
    setSale(look ? SALES.find((s) => s.id === look) ?? null : saleOn(new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)))
  }, [])
  return sale
}
