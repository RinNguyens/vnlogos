// Ecosystems (#ecosystems): the Vietnamese groups in data/groups.json (the tech companies are on
// /groups/#tech). Pick a parent company on the left and its
// map turns on the right, the same map as on its page (/group/<id>/), with the way to that page and to
// every group (/groups/).
import { useState } from "react"
import { ArrowRightIcon } from "lucide-react"
import { EcosystemMap } from "@/components/logo/family"
import { LogoArt } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { groupHref, groups, memberCount, parentOf, viGroups } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { Sec, SecHead } from "./section"

const stage = "lc-stage !h-10 !w-10 shrink-0 rounded-lg [&_.lc-plate]:h-7 [&_.lc-plate]:w-9 [&_.lc-plate]:rounded-md [&_.lc-plate]:px-0.5 [&_.lc-sq]:size-8 [&_.lc-sq]:rounded-lg"

export function Ecosystems() {
  const t = useT()
  const [id, setId] = useState(viGroups[0].id)
  const g = viGroups.find((x) => x.id === id) ?? viGroups[0]
  const parent = parentOf(g)
  return (
    <Sec id="ecosystems" aria-labelledby="eco-title">
      <SecHead
        id="eco-title" eyebrow={t("Ecosystems", "Hệ sinh thái")}
        title={t("One group, every logo under it", "Một tập đoàn, mọi logo bên dưới")}
        lead={t("The big Vietnamese groups and banks with the companies and brands they own. Pick one to see its map; every logo on it opens its own page.", "Các tập đoàn và ngân hàng lớn của Việt Nam cùng những công ty, thương hiệu họ sở hữu. Chọn một nhóm để xem sơ đồ; logo nào trên đó cũng mở ra trang riêng.")}
      />
      <div className="grid gap-px overflow-hidden rounded-[18px] border bg-border lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* On wide screens the list scrolls inside the map's height; on narrow ones it is a row that scrolls sideways. */}
        <div className="relative min-w-0 bg-panel" role="group" aria-label={t("Pick a group", "Chọn một nhóm")}>
          <div className="flex gap-1.5 overflow-x-auto p-3 lg:absolute lg:inset-0 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto">
            {viGroups.map((x) => {
              const p = parentOf(x)
              return (
                <button key={x.id} type="button" aria-pressed={x.id === g.id} onClick={() => setId(x.id)}
                  className="flex min-h-11 flex-none items-center gap-3 rounded-xl border border-transparent py-1.5 pr-3 pl-1.5 text-left transition-colors hover:bg-card aria-pressed:border-gold aria-pressed:bg-gold/10">
                  <span className={stage} aria-hidden="true"><LogoArt entry={p} /></span>
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap">{p.name}</span>
                    <span className="block font-mono text-[11px] whitespace-nowrap text-muted-foreground">{t(`${memberCount(x)} logos`, `${memberCount(x)} logo`)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex min-w-0 flex-col bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
            <div className="min-w-0">
              <p className="text-[18px] font-semibold tracking-[-0.02em]">{parent.name}</p>
              <p className="text-[13px] text-muted-foreground">{t(`${memberCount(g)} companies and brands`, `${memberCount(g)} công ty và thương hiệu`)}</p>
            </div>
            <SiteLink to={groupHref(g)} className="group inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors outline-none hover:border-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              {t("See the ecosystem", "Xem hệ sinh thái")}<ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </SiteLink>
          </div>
          <EcosystemMap key={g.id} group={g} />
        </div>
      </div>
      <p className="mt-4">
        <SiteLink to="groups/" className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground">
          {t(`All ${groups.length} ecosystems`, `Cả ${groups.length} hệ sinh thái`)}<ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </SiteLink>
      </p>
    </Sec>
  )
}
