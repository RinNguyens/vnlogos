// A page per Studio component: /studio/<id>/. The demo with its controls, where the idea comes
// from, how to install it (shadcn CLI or by hand), the code for the current settings, the props,
// and the whole source, which is the one file in src/bits/.
import { Suspense, useEffect, useState } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowLeftIcon, ArrowRightIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeBlock, PmTabs, RUN } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { Controls, DemoBoundary, catName } from "@/components/studio/bits"
import { METAS, bitView, registryUrl } from "@/components/studio/catalog"
import type { Bit } from "@/components/studio/kit"
import { Stage } from "@/components/studio/parts"
import { tFor, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

const sources: Record<string, (() => Promise<string>) | undefined> = import.meta.glob<string>("/src/bits/*.tsx", { query: "?raw", import: "default" })

export const Route = createFileRoute("/{-$lang}/studio/$id")({
  // The catalog comes in with the page, not with every page of the site: the route's loader and
  // head stay in the main bundle, so they must not import it.
  loader: async ({ params }) => {
    const { BY: by } = await import("@/components/studio/catalog")
    const b = by.get(params.id)
    if (!b) throw notFound()
    return { id: b.id, name: b.name, desc: b.desc }
  },
  head: ({ params, loaderData: b }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    if (!b) return {}
    const t = tFor(lang)
    return seo({ lang, path: `studio/${b.id}/`, noindex: true, title: t(`${b.name} · React component · vnlogos Studio`, `${b.name} · Component React · vnlogos Studio`), description: t(b.desc[0], b.desc[1]) })
  },
  component: () => {
    const { id } = Route.useParams()
    const View = bitView(id, BitPage)
    // A new id remounts the page, so the controls start fresh.
    return <Suspense fallback={<main id="main" className="min-h-[70vh]" />}><View key={id} /></Suspense>
  },
})

const H2 = "mb-3 text-[19px] font-[650] tracking-[-0.02em]"

function BitPage({ bit }: { bit: Bit }) {
  const t = useT()
  const [v, setV] = useState(bit.defaults)
  const [run, setRun] = useState(0)
  const [source, setSource] = useState("")
  useEffect(() => {
    let on = true
    void sources[`/src/bits/${bit.id}.tsx`]?.().then((s) => { if (on) setSource(s) })
    return () => { on = false }
  }, [bit.id])

  const at = METAS.findIndex((m) => m.id === bit.id)
  const prev = METAS[(at + METAS.length - 1) % METAS.length], next = METAS[(at + 1) % METAS.length]
  const changed = Object.keys(v).some((k) => v[k] !== bit.defaults[k])
  return (
    <main id="main" className="min-w-0">
      <header className="px-4 pt-10 pb-8 sm:px-6 lg:px-10 lg:pt-14">
        <nav aria-label={t("Where you are", "Vị trí")} className="mb-5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <SiteLink to="studio/" className="hover:text-foreground">Studio</SiteLink><span aria-hidden="true">/</span>
          <span>{catName(t, bit.cat)}</span><span aria-hidden="true">/</span>
          <span className="text-foreground">{bit.name}</span>
        </nav>
        <h1 className="font-mono text-[clamp(28px,4vw,42px)] leading-[1.05] font-[650] tracking-[-0.03em]">{bit.name}</h1>
        <p className="mt-3 max-w-[40em] text-lg text-pretty text-muted-foreground">{t(bit.desc[0], bit.desc[1])}</p>
      </header>

      <section aria-label={t("Demo", "Chạy thử")} className="grid gap-5 border-t px-4 py-8 sm:px-6 xl:grid-cols-[minmax(0,1fr)_280px] lg:px-10">
        <Stage className={cn("grid place-items-center p-6", bit.fill ? "h-[420px]" : "min-h-[420px]", bit.stage)}>
          <DemoBoundary key={run} fallback={<p className="text-sm text-muted-foreground">{t("This demo hit an error.", "Bản chạy thử này gặp lỗi.")}</p>}><bit.Demo v={v} /></DemoBoundary>
        </Stage>
        <div className="flex flex-col gap-4">
          <Controls bit={bit} v={v} set={setV} />
          <div className="mt-1 flex flex-wrap gap-2 border-t pt-4">
            <Button variant="outline" size="sm" onClick={() => setRun((n) => n + 1)}><RotateCcwIcon />{t("Play again", "Chạy lại")}</Button>
            {changed && <Button variant="ghost" size="sm" onClick={() => setV(bit.defaults)}>{t("Reset", "Về mặc định")}</Button>}
          </div>
        </div>
      </section>

      <section className="grid gap-x-10 gap-y-8 border-t px-4 py-10 sm:px-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-10">
        <div>
          <h2 className={H2}>{t("Where it comes from", "Ý tưởng từ đâu")}</h2>
          <p className="max-w-[36em] text-pretty text-muted-foreground">{t(bit.origin[0], bit.origin[1])}</p>
        </div>
        <div className="min-w-0">
          <h2 className={H2}>{t("Install", "Cài đặt")}</h2>
          <PmTabs cmd={(p) => `${RUN[p]} shadcn@latest add ${registryUrl(bit.id)}`}
            foot={t(<>Writes <code>components/vnlogos/{bit.id}.tsx</code>. No shadcn? Copy the source at the bottom of this page into a file. It needs React 19 and nothing else: no Tailwind, no animation library.</>,
              <>Ghi ra <code>components/vnlogos/{bit.id}.tsx</code>. Không dùng shadcn? Chép phần mã nguồn ở cuối trang vào một file. Chỉ cần React 19, không cần Tailwind hay thư viện animation nào.</>)} />
        </div>
      </section>

      <section className="grid gap-x-10 gap-y-8 border-t px-4 py-10 sm:px-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-10">
        <div className="min-w-0">
          <h2 className={H2}>{t("Use it", "Cách dùng")}</h2>
          <p className="mb-3 text-sm text-muted-foreground">{t("The code follows the controls above.", "Đoạn code đổi theo các nút chỉnh ở trên.")}</p>
          <CodeBlock title="app.tsx" code={bit.usage(v)} />
        </div>
        <div className="min-w-0">
          <h2 className={H2}>Props</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b bg-card text-xs text-muted-foreground">
                <tr><th className="px-3 py-2 font-medium">{t("Prop", "Prop")}</th><th className="px-3 py-2 font-medium">{t("Type", "Kiểu")}</th><th className="px-3 py-2 font-medium">{t("Default", "Mặc định")}</th></tr>
              </thead>
              <tbody>
                {bit.props.map(([name, type, initial, en, vi]) => (
                  <tr key={name} className="border-b align-top last:border-b-0">
                    <td className="px-3 py-2.5">
                      <code className="font-mono font-semibold">{name}</code>
                      <p className="mt-1 max-w-[30em] text-muted-foreground">{t(en, vi)}</p>
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">{type}</td>
                    <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap text-muted-foreground">{initial || "·"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t px-4 py-10 sm:px-6 lg:px-10">
        <h2 className={H2}>{t("Source", "Mã nguồn")}</h2>
        <p className="mb-3 max-w-[44em] text-sm text-muted-foreground">
          {t("One file, MIT. It stops moving for readers who ask for less motion and pauses when it is off screen.", "Một file, giấy phép MIT. Component đứng yên với người bật giảm chuyển động và tạm nghỉ khi ra khỏi màn hình.")}
        </p>
        <CodeBlock className="[&_pre]:max-h-[520px] [&_pre]:overflow-y-auto" title={`components/vnlogos/${bit.id}.tsx`} code={source || "…"} />
      </section>

      <nav aria-label={t("Other components", "Component khác")} className="grid grid-cols-2 border-t">
        <SiteLink to={`studio/${prev.id}/`} className="flex items-center gap-2 px-4 py-5 font-mono text-sm text-muted-foreground hover:bg-accent hover:text-foreground sm:px-6 lg:px-10"><ArrowLeftIcon className="size-4" />{prev.name}</SiteLink>
        <SiteLink to={`studio/${next.id}/`} className="flex items-center justify-end gap-2 border-l px-4 py-5 font-mono text-sm text-muted-foreground hover:bg-accent hover:text-foreground sm:px-6 lg:px-10">{next.name}<ArrowRightIcon className="size-4" /></SiteLink>
      </nav>
    </main>
  )
}
