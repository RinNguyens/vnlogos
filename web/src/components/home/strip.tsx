// Under the hero: one rail of logos gliding past (SenUI Logo Marquee), brands of every category
// with a bank now and then. It stops under the pointer or focus; under reduced motion it stands still.
import { LogoMarquee } from "@/components/sen/logo-marquee"
import { SiteLink } from "@/components/site/site-link"
import { banks, brands, type Bank, type Brand } from "@/lib/data"
import { useT } from "@/lib/i18n"

type Tag = { kind: "brand"; e: Brand } | { kind: "bank"; e: Bank }

function TagLink({ tag }: { tag: Tag }) {
  const { kind, e } = tag
  return (
    <SiteLink to={`logo/${e.id}/`} className="hm-tag">
      {kind === "brand" ? (
        <img src={`/thumbs/brands/${e.id}.png`} alt="" width={28} height={28} loading="lazy" style={{ background: e.background }} />
      ) : (
        <span className="hm-plate">
          <img src={`/logos/${e.logos.color!.file}`} alt="" width={e.logos.color!.width} height={e.logos.color!.height} loading="lazy" />
        </span>
      )}
      {e.name}
    </SiteLink>
  )
}

// Every fourth brand, so the rail crosses every category, and a bank after every fifth of them.
const WITH_BANKS = banks.filter((b) => b.logos.color).slice(0, 18)
const RAIL: Tag[] = brands.filter((_, i) => i % 4 === 0).flatMap((e, i): Tag[] => (i % 5 === 4 && WITH_BANKS[(i - 4) / 5] ? [{ kind: "brand", e }, { kind: "bank", e: WITH_BANKS[(i - 4) / 5] }] : [{ kind: "brand", e }]))

export function Strip() {
  const t = useT()
  return (
    <section className="hm-rail relative overflow-hidden pt-2 pb-9 text-foreground sm:pb-11" aria-label={t("Logos in the library", "Logo trong thư viện")}>
      <p className="mb-4 px-4 text-center text-[13.5px] text-muted-foreground">{t("From the phở stall and the corner café to supermarkets, airlines and banks", "Từ quán phở, quán cà phê đầu ngõ đến siêu thị, hãng bay và ngân hàng")}</p>
      <LogoMarquee speed={1} gap={10} fade={96} dim={1} label={t("Brands and banks", "Thương hiệu và ngân hàng")} className="min-w-0 py-[3px]">
        {RAIL.map((tag) => <TagLink key={`${tag.kind}:${tag.e.id}`} tag={tag} />)}
      </LogoMarquee>
    </section>
  )
}
