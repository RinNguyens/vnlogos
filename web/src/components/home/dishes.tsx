// Dishes (#dishes): the round seals, grouped north to south, and how to use them.
import { CodeBlock } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { REGION, dishes, type Region } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { Sec, SecHead } from "./section"

export function Dishes() {
  const t = useT()
  const lang = useLang()
  return (
    <Sec id="dishes" aria-labelledby="dishes-title">
      <SecHead
        eyebrow={t("Dishes", "Món ăn")} id="dishes-title"
        title={t(`${dishes.length} dishes, north to south`, `${dishes.length} món ăn, từ Bắc vào Nam`)}
        lead={t("From beef noodle soup to iced milk coffee, drawn for vnlogos. Each dish has an icon on a clear ground and a round seal with its name and hometown, both SVG.", "Từ phở bò đến cà phê sữa đá, vẽ riêng cho vnlogos. Mỗi món có một icon nền trong và một con dấu tròn ghi tên món và quê của món, đều là SVG.")}
      />
      <div className="mb-4 grid gap-3 md:grid-cols-3">
        {(Object.entries(REGION(lang)) as [Region, string][]).map(([k, label]) => (
          <div key={k} className="min-w-0 rounded-xl border bg-panel p-4">
            <h3 className="mb-3 text-[15px] font-semibold">{label}</h3>
            <div className="grid grid-cols-4 gap-2">
              {dishes.filter((d) => d.region === k).map((d) => (
                <SiteLink key={d.id} to={`logo/${d.id}/`} title={`${d.name} · ${d.place}`} className="hm-seal block rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                  <img src={`/logos/${d.logos.seal.file}`} alt={d.name} width={96} height={96} loading="lazy" className="block h-auto w-full" />
                </SiteLink>
              ))}
            </div>
          </div>
        ))}
      </div>
      <CodeBlock title="dish.tsx" code={`import { DishLogo } from "vnlogos/react";\n\n<DishLogo dish="pho-bo" size={48} tile />\n<DishLogo dish="bun-bo-hue" variant="seal" size={96} />`} />
    </Sec>
  )
}
