// Where vnlogos is used (#countries): the stats page's world map (Fig. 10, components/stats/geo.tsx) for
// everyone, since launch and without its numbers: /api/countries sends each country with a shade from 1
// to 10, no counts. The map, the atlas and the flags are a chunk of their own, loaded as the section
// comes near; when the list can't be had the section is left out.
import { Suspense, lazy, useEffect, useRef, useState } from "react"
import type { Shade } from "./countries-map"
import { useT } from "@/lib/i18n"
import { Sec, SecHead } from "./section"

const CountriesMap = lazy(() => import("./countries-map"))

export function Countries() {
  const t = useT()
  const box = useRef<HTMLDivElement>(null)
  const [rows, setRows] = useState<Shade[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const stop = new AbortController()
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetch("/api/countries", { signal: stop.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j: { countries?: unknown }) => {
          // Only well-formed rows: one odd code would make Intl.DisplayNames throw and take the page with it.
          const got = (Array.isArray(j.countries) ? j.countries : []).filter((r): r is Shade => /^[A-Z]{2}$/.test(r?.k) && r.s >= 1 && r.s <= 10)
          if (got.length) setRows(got)
          else setFailed(true)
        })
        .catch(() => { if (!stop.signal.aborted) setFailed(true) })
    }, { rootMargin: "900px 0px" })
    io.observe(el)
    return () => { stop.abort(); io.disconnect() }
  }, [])
  if (failed) return null
  const wait = <div className="aspect-[960/500] w-full" />
  return (
    <Sec id="countries" aria-labelledby="countries-title">
      <SecHead
        id="countries-title" eyebrow={t("Around the world", "Khắp thế giới")}
        title={t("Where vnlogos is used", "Người dùng vnlogos đến từ đâu")}
        lead={t("The countries people have opened vnlogos.com from since it launched on 29 November 2026. Point at one, or tap it, to see its name.", "Các quốc gia đã dùng vnlogos từ ngày ra mắt, 29/11/2026. Rê chuột hoặc chạm vào một nước để xem tên.")}
      />
      <div ref={box}>{rows ? <Suspense fallback={wait}><CountriesMap rows={rows} /></Suspense> : wait}</div>
    </Sec>
  )
}
