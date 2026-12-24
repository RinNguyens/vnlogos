// /icons/: every line icon, by region and province (#<province> anchors), with a text filter,
// region chips, and a copy button in each tile's corner.
import { useEffect, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { CopyIcon, SearchIcon } from "lucide-react"
import { AdSlot } from "@/components/site/ad-slot"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Toggle } from "@/components/ui/toggle"
import { SiteLink } from "@/components/site/site-link"
import { SponsorCells } from "@/components/site/sponsor-card"
import { FRAME, Note, SEC, SvgSource, UseBlock, copySvg } from "@/components/logo/parts"
import { publicText, tileSvg } from "@/components/logo/svg"
import { CDN, REGION, camel, componentFile, fold, lineCount, maskVar, provinceCount, provinceHref, setPage, type Line, type LineRegion } from "@/lib/data"
import { lines, provinces } from "@/lib/lines"
import { fileText } from "@/lib/actions"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"

const sample = lines.find((l) => l.id === "khue-van-cac") || lines[0]
const hay = new Map(lines.map((l) => [l.id, fold(`${l.name} ${l.id} ${l.provinceName} ${l.oldProvince} ${l.place ?? ""}`)]))

export const Route = createFileRoute("/{-$lang}/icons/")({
  // A fixed file, not `sample`: this part of the route is in the main bundle, which has no line data.
  loader: async () => ({ svg: await publicText("logos/lines/khue-van-cac.svg") }),
  head: ({ params }) => {
    const lang: Lang = toLang(params.lang)
    const t = tFor(lang)
    return seo({
      lang, path: "icons/",
      title: t(`${lineCount} free line icons of Vietnam's provinces · vnlogos`, `${lineCount} line icon miễn phí của các tỉnh, thành Việt Nam · vnlogos`),
      description: t(`${lineCount} MIT line icons of landmarks, festivals, crafts and food from ${provinceCount} Vietnamese provinces and cities, in currentColor on a 24 px grid. SVG, React and data URIs.`, `${lineCount} line icon MIT về danh thắng, lễ hội, nghề thủ công và món ăn của ${provinceCount} tỉnh, thành Việt Nam, vẽ bằng currentColor trên lưới 24 px. SVG, React và data URI.`),
    })
  },
  component: IconsPage,
})

function IconsPage() {
  const t = useT()
  const lang = useLang()
  const { svg } = Route.useLoaderData()
  const REG = REGION(lang)
  const [q, setQ] = useState("")
  const [region, setRegion] = useState<"all" | LineRegion>("all")
  const words = fold(q).trim().split(/\s+/).filter(Boolean)
  const shown = lines.filter((l) => (region === "all" || l.region === region) && words.every((w) => hay.get(l.id)!.includes(w)))
  const on = new Set(shown.map((l) => l.id))
  const n = shown.length

  // A link to /icons/#<province> lands on that province once the page is in.
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [])

  const sampleFile = componentFile(sample.id, "line")
  return (
    <main id="main" className={FRAME}>
      <section className="px-4 py-12 sm:px-8 2xl:px-12 md:py-16" aria-labelledby="h-icons">
        <span className="eyebrow">{t("Free · MIT", "Miễn phí · MIT")}</span>
        <h1 id="h-icons" className="mt-3 mb-3.5 text-[clamp(32px,4.6vw,52px)] leading-[1.05] font-bold tracking-[-0.03em] text-balance">{t("Line icons of every province", "Line icon của mọi tỉnh, thành")}</h1>
        <p className="max-w-[38em] text-muted-foreground [&_code]:font-mono [&_code]:text-[.9em] [&_code]:text-foreground/80">
          <Note html={t(`${lines.length} line icons of places, festivals, crafts and food from ${provinceCount} provinces and cities of Vietnam, grouped by the provinces formed on 1 July 2025. Each is a 24 × 24 stroke drawing in <code>currentColor</code>, on the same grid as Lucide, so it takes your text colour. Click one to open it, or use its copy button to copy the SVG.`, `${lines.length} line icon về địa danh, lễ hội, nghề thủ công và món ăn của ${provinceCount} tỉnh, thành Việt Nam, xếp theo địa giới mới từ 1/7/2025. Mỗi icon là nét vẽ 24 × 24 bằng <code>currentColor</code>, cùng lưới với Lucide, nên tự lấy màu chữ của bạn. Bấm vào một icon để mở trang của nó, hoặc bấm nút chép ở góc để chép SVG.`)} />
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <InputGroup className="h-10 max-w-[420px] flex-[1_1_280px] bg-card">
            <InputGroupAddon><SearchIcon /></InputGroupAddon>
            <InputGroupInput type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
              aria-label={t("Filter icons", "Lọc icon")} placeholder={`${t("Filter", "Lọc")}: chùa, cầu, Huế, chợ nổi…`} className="text-[14.5px]" />
          </InputGroup>
          <div role="group" aria-label={t("Region", "Vùng")} className="flex flex-wrap gap-1.5">
            {([["all", t("All", "Tất cả")], ...Object.entries(REG)] as ["all" | LineRegion, string][]).map(([k, label]) => (
              <Toggle key={k} variant="outline" size="sm" pressed={region === k} onPressedChange={() => setRegion(k)}
                className="h-[30px] rounded-full px-[11px] text-[12.5px] font-normal text-secondary-foreground data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background">
                {label}
              </Toggle>
            ))}
          </div>
          <span className="font-mono text-[12.5px] text-muted-foreground" aria-live="polite">{n === 1 ? t("1 icon", "1 icon") : t(`${n} icons`, `${n} icon`)}</span>
        </div>
        {!q.trim() && region === "all" && (
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(156px,1fr))]"><SponsorCells /></div>
        )}
      </section>

      <section className={SEC} aria-labelledby="h-use">
        <div className="mb-[26px]">
          <h2 id="h-use" className="text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{t("Use them", "Cách dùng")}</h2>
          <p className="mt-2 max-w-[36em] text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-3">
            {t(<>Shown here with <SiteLink to={`icons/${sample.id}/`}>{sample.name}</SiteLink>. Every icon has its own page with the same code and its SVG.</>,
              <>Ví dụ dưới đây dùng <SiteLink to={`icons/${sample.id}/`}>{sample.name}</SiteLink>. Mỗi icon đều có trang riêng với đoạn code này và file SVG của nó.</>)}
          </p>
        </div>
        <UseBlock
          id={`line:${sample.id}`} cli={`add ${sample.id}`}
          cliNote={<Note html={t(`Writes <code>components/logos/${sampleFile}.tsx</code>, an inline SVG with <code>size</code>, <code>color</code> and <code>strokeWidth</code>.`, `Ghi file <code>components/logos/${sampleFile}.tsx</code>, SVG nội tuyến có <code>size</code>, <code>color</code> và <code>strokeWidth</code>.`)} />}
          panes={[
            { tab: "React", code: `import { LineIcon } from "vnlogos/react";\n\n<LineIcon icon="${sample.id}" />\n<LineIcon icon="${sample.id}" size={32} color="#A8541F" />` },
            { tab: "Inline", code: `import ${camel(sample.id)} from "vnlogos/inline/lines/${sample.id}";\n// data:image/svg+xml URI` },
            { tab: "CDN", code: `<img src="${CDN}/logos/lines/${sample.id}.svg"\n     width="24" height="24" alt="${sample.name}">`, note: <Note html={t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline, use <code>LineIcon</code> (a CSS mask), or set it as a mask yourself.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Hãy dán thẳng SVG, dùng <code>LineIcon</code> (một CSS mask), hoặc tự đặt nó làm mask.")} /> },
          ]}
          source={<SvgSource id={`line:${sample.id}`} src={`logos/${sample.logo.file}`} text={svg} onCopy={() => copySvg(t, sample.name, Promise.resolve(svg), `line:${sample.id}`)} />}
          downloads={[{ label: `${sample.name} SVG`, src: `logos/${sample.logo.file}` }]}
        />
      </section>

      <AdSlot place="list" className="border-t px-4 sm:px-8 2xl:px-12 py-10" />
      {(Object.entries(REG) as [LineRegion, string][]).map(([k, label]) => {
        const provs = provinces.filter((p) => p.region === k)
        const visible = provs.filter((p) => lines.some((l) => l.province === p.id && on.has(l.id)))
        if (!visible.length) return null
        return (
          <section key={k} className={SEC} data-region={k} aria-labelledby={`h-${k}`}>
            <span className="eyebrow">{label}</span>
            <h2 id={`h-${k}`} className="mt-2 text-[clamp(24px,2.6vw,30px)] font-semibold tracking-[-0.03em]">{k === "ca-nuoc" ? (provs.length === 1 ? t("1 set", "1 bộ") : t(`${provs.length} sets`, `${provs.length} bộ`)) : `${provs.length} ${t("provinces", "tỉnh, thành")}`}</h2>
            {visible.map((p) => (
              <div key={p.id} id={p.id} className="lg-prov mt-[26px]">
                <h3 className="mb-3 text-base font-semibold"><SiteLink to={p.region === "ca-nuoc" ? setPage(p.id) : provinceHref(p.id)} className="underline underline-offset-3">{p.name}</SiteLink></h3>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))]">
                  {lines.filter((l) => l.province === p.id && on.has(l.id)).map((l) => <Tile key={l.id} l={l} />)}
                </div>
              </div>
            ))}
          </section>
        )
      })}
      {n === 0 && <p className="border-t px-4 py-10 text-center text-muted-foreground">{t("No icon matches. Try a place, a province or a word like “chùa”.", "Không có icon nào khớp. Thử tên địa danh, tên tỉnh hoặc một từ như “chùa”.")}</p>}
    </main>
  )
}

/** A tile opens the icon's page; its corner button copies the SVG. Kept lean: there are hundreds (styles in logo.css). */
function Tile({ l }: { l: Line }) {
  const t = useT()
  return (
    <div className="lg-tile" id={`li-${l.id}`}>
      <SiteLink to={`icons/${l.id}/`} title={`${l.name}${l.place ? ` · ${l.place}` : ""} · ${l.oldProvince}`}>
        <i className="mask-art" style={maskVar(`/logos/${l.logo.file}`)} aria-hidden="true" />
        <span>{l.name}</span>
      </SiteLink>
      <button type="button" className="lg-copy" title={t("Copy SVG", "Chép SVG")} aria-label={t(`Copy the ${l.name} SVG`, `Chép SVG ${l.name}`)}
        onClick={() => copySvg(t, l.name, fileText(`/logos/${l.logo.file}`).then(tileSvg), `line:${l.id}`)}>
        <CopyIcon aria-hidden="true" />
      </button>
    </div>
  )
}
