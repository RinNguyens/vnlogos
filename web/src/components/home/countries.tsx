// Where vnlogos is used (#countries): every country vnlogos.com has been opened from since launch, on
// a globe that unrolls into a flat map, and in a list. /api/countries sends each one with a shade
// from 1 to 10, never a count. The globe, the atlas and the flags are a chunk of their own, loaded as
// the section comes near; when the list can't be had the section is left out.
import { Suspense, lazy, useEffect, useState } from "react"
import { useT } from "@/lib/i18n"
import type { Shade } from "./countries-map"
import { Head, Part } from "./head"
import { useOnScreen } from "./motion"

const CountriesMap = lazy(() => import("./countries-map"))
/** The dev server has no Worker, so it asks the site itself (the endpoint is open to any origin). */
const URL = import.meta.env.DEV ? "https://vnlogos.com/api/countries" : "/api/countries"

export function Countries() {
  const t = useT()
  const [box, near] = useOnScreen<HTMLDivElement>("900px 0px")
  const [rows, setRows] = useState<Shade[] | null>(null)
  const [failed, setFailed] = useState(false)
  const wanted = near && !rows && !failed
  useEffect(() => {
    if (!wanted) return
    const stop = new AbortController()
    fetch(URL, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { countries?: unknown }) => {
        // Only well-formed rows: one odd code would make Intl.DisplayNames throw and take the page with it.
        const got = (Array.isArray(j.countries) ? j.countries : []).filter((r): r is Shade => /^[A-Z]{2}$/.test(r?.k) && r.s >= 1 && r.s <= 10)
        if (got.length) setRows(got)
        else setFailed(true)
      })
      .catch(() => { if (!stop.signal.aborted) setFailed(true) })
    return () => stop.abort()
  }, [wanted])
  if (failed) return null
  const wait = <div className="h-full rounded-[26px] bg-card" />
  return (
    <Part id="countries" aria-labelledby="countries-title">
      <Head id="countries-title" title={t("vnlogos around the world", "vnlogos đi khắp thế giới")}
        lead={t("Everywhere vnlogos.com has been opened from since it launched on 29 November 2026.", "Những nơi đã mở vnlogos.com từ ngày ra mắt, 29/11/2026.")} />
      <div ref={box} className="mt-7 h-[760px] rounded-[34px] bg-muted p-2 md:mt-11 md:h-[560px]">
        {rows ? <Suspense fallback={wait}><CountriesMap rows={rows} /></Suspense> : wait}
      </div>
    </Part>
  )
}
