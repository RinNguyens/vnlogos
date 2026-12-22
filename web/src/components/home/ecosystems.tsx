// Ecosystems (#ecosystems): every group in data/groups.json as a card on a moving rail (SenUI Logo
// Marquee), two rails of Vietnamese groups and two of tech companies, neighbours running opposite ways.
// A card is the parent company, how much is under it and the first few logos, and opens the group's page
// (/group/<id>/, /tech/group/<id>/). A rail stops under the pointer or focus; under reduced motion it
// stands still and scrolls sideways (styles/home.css).
import type { CSSProperties } from "react"
import { ArrowRightIcon } from "lucide-react"
import { LogoMarquee } from "@/components/sen/logo-marquee"
import { LogoArt } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { groupHref, groupIds, groups, memberCount, memberOf, parentOf, techGroups, viGroups, type Group } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { Sec, SecHead } from "./section"

const SHOWN = 6

function GroupTag({ g }: { g: Group }) {
  const t = useT()
  const parent = parentOf(g), n = memberCount(g)
  // One left over would take the room of its own "+1": show it instead.
  const some = groupIds(g).slice(1, n === SHOWN + 1 ? n + 1 : SHOWN + 1)
  return (
    <SiteLink to={groupHref(g)} className="eco-card" style={{ "--b": parent.accent } as CSSProperties}>
      <span className="eco-top">
        <span className="eco-art eco-parent" aria-hidden="true"><LogoArt entry={parent} /></span>
        <span>
          <b>{parent.name}</b>
          <small>{g.tech ? t(`${n} products and brands`, `${n} sản phẩm và thương hiệu`) : t(`${n} companies and brands`, `${n} công ty và thương hiệu`)}</small>
        </span>
      </span>
      <span className="eco-row" aria-hidden="true">
        {some.map((id) => <span key={id} className="eco-art"><LogoArt entry={memberOf(id)} /></span>)}
        {n > some.length && <span className="eco-more">+{n - some.length}</span>}
      </span>
    </SiteLink>
  )
}

/** Dealt out in turn, so both rails open with big groups. */
const deal = (list: Group[]) => [list.filter((_, i) => i % 2 === 0), list.filter((_, i) => i % 2 === 1)]
const VN = deal(viGroups), TECH = deal(techGroups)

function Rails({ rows, label, to }: { rows: Group[][]; label: string; to: string }) {
  return (
    <div>
      <h3 className="px-4 text-[15px] font-semibold tracking-[-0.02em] sm:px-5 lg:px-8 2xl:px-12">
        <SiteLink to={to} className="group inline-flex min-h-11 items-center gap-2 outline-none hover:text-gold focus-visible:underline">
          {label}<span className="font-mono text-[12px] font-normal tracking-normal text-muted-foreground">{rows.flat().length}</span>
          <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </SiteLink>
      </h3>
      <div className="grid gap-1">
        {rows.map((list, i) => (
          <LogoMarquee key={i} direction={i ? "right" : "left"} speed={0.8} gap={12} fade={72} dim={1} label={label} className="min-w-0 py-1">
            {list.map((g) => <GroupTag key={g.id} g={g} />)}
          </LogoMarquee>
        ))}
      </div>
    </div>
  )
}

export function Ecosystems() {
  const t = useT()
  return (
    <Sec id="ecosystems" aria-labelledby="eco-title">
      <SecHead
        id="eco-title" eyebrow={t("Ecosystems", "Hệ sinh thái")}
        title={t("One group, every logo under it", "Một tập đoàn, mọi logo bên dưới")}
        lead={t("The big Vietnamese groups and banks, and tech companies from Google to xAI, with the companies, brands and products they own. Pick one to see everything under it.", "Các tập đoàn, ngân hàng lớn của Việt Nam và các hãng công nghệ từ Google đến xAI, cùng những công ty, thương hiệu và sản phẩm của họ. Chọn một nhóm để xem mọi thứ bên trong.")}
      />
      {/* The rails run to the frame's sides, past the section's padding. */}
      <div className="eco-rails -mx-4 grid gap-6 overflow-hidden sm:-mx-5 lg:-mx-8 2xl:-mx-12">
        <Rails rows={VN} label={t("Vietnamese groups", "Tập đoàn Việt Nam")} to="groups/" />
        <Rails rows={TECH} label={t("Tech companies", "Hãng công nghệ")} to="groups/#tech" />
      </div>
      <p className="mt-5">
        <SiteLink to="groups/" className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground">
          {t(`All ${groups.length} ecosystems`, `Cả ${groups.length} hệ sinh thái`)}<ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </SiteLink>
      </p>
    </Sec>
  )
}
