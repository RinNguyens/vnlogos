// /icons/: every line icon, laid out as the library (components/logos/tiles.tsx): the search row, the
// icon size and the regions in trays down the side, and the tiles by region and province
// (#<province> anchors), each with a copy button. How to use them follows under the tiles.
import { useEffect, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { SiteLink } from "@/components/site/site-link"
import { SponsorCells } from "@/components/site/sponsor-card"
import { Label, SectionTop } from "@/components/site/page-kit"
import { LineGrid } from "@/components/logos/line-tile"
import { GROUP_COUNT, GROUP_ROW, GROUP_RULE, GroupsTray, LIB_NOTE, LibraryShell, SearchField, SizeTray, TILE_SIZE } from "@/components/logos/tiles"
import { FRAME, Note, SvgSource, UseBlock, copySvg } from "@/components/logo/parts"
import { publicText } from "@/components/logo/svg"
import { CDN, REGION, camel, componentFile, fold, lineCount, provinceCount, provinceHref, setPage, type LineRegion } from "@/lib/data"
import { lines, provinces } from "@/lib/lines"
import { useMissedSearch } from "@/lib/missed-search"
import { toLang, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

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
  const [size, setSize] = useState(TILE_SIZE)
  const words = fold(q).trim().split(/\s+/).filter(Boolean)
  const shown = lines.filter((l) => (region === "all" || l.region === region) && words.every((w) => hay.get(l.id)!.includes(w)))
  const on = new Set(shown.map((l) => l.id))
  const n = shown.length
  useMissedSearch(q, words.length > 0 && n === 0)

  // A link to /icons/#<province> lands on that province once the page is in.
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [])

  const sampleFile = componentFile(sample.id, "line")
  return (
    <main id="main" className={cn(FRAME, "lib")}>
      <LibraryShell
        title={t("Line icons of every province", "Line icon của mọi tỉnh, thành")} sideLabel={t("Region", "Vùng")}
        bar={<>
          <SearchField value={q} onChange={setQ} placeholder={`${t("Filter", "Lọc")}: chùa, cầu, Huế, chợ nổi…`} className="flex-[1_1_220px] min-[861px]:max-w-[460px]" />
          <span aria-live="polite" className="ml-auto pr-1 pl-4 text-[13px] font-medium whitespace-nowrap text-muted-foreground tabular-nums">{n === 1 ? t("1 icon", "1 icon") : t(`${n} icons`, `${n} icon`)}</span>
        </>}
        side={<>
          <SizeTray size={size} onSize={setSize} />
          <GroupsTray title={t("Region", "Vùng")}>
            <button type="button" className={cn(GROUP_ROW, "text-foreground")} aria-pressed={region === "all"} onClick={() => setRegion("all")}>
              <span>{t("All", "Tất cả")}</span><span className={GROUP_COUNT}>{lines.length}</span>
            </button>
            <span aria-hidden="true" className={GROUP_RULE} />
            {(Object.entries(REG) as [LineRegion, string][]).map(([k, label]) => (
              <button key={k} type="button" className={GROUP_ROW} aria-pressed={region === k} onClick={() => setRegion(k)}>
                <span>{label}</span><span className={GROUP_COUNT}>{lines.filter((l) => l.region === k).length}</span>
              </button>
            ))}
          </GroupsTray>
        </>}
      >
        <div className="flex flex-col gap-14">
          {!q.trim() && region === "all" && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(156px,1fr))]"><SponsorCells /></div>
          )}
          {(Object.entries(REG) as [LineRegion, string][]).map(([k, label]) => {
            const provs = provinces.filter((p) => p.region === k)
            const visible = provs.filter((p) => lines.some((l) => l.province === p.id && on.has(l.id)))
            if (!visible.length) return null
            return (
              <section key={k} data-region={k} aria-labelledby={`h-${k}`}>
                <Label>{label}</Label>
                <h2 id={`h-${k}`} className="mt-0.5 text-[26px] leading-[1.2] font-bold tracking-[-.7px]">{k === "ca-nuoc" ? (provs.length === 1 ? t("1 set", "1 bộ") : t(`${provs.length} sets`, `${provs.length} bộ`)) : `${provs.length} ${t("provinces", "tỉnh, thành")}`}</h2>
                {visible.map((p) => (
                  <div key={p.id} id={p.id} className="lg-prov mt-6">
                    <h3 className="mb-2.5 text-[15px] leading-5 font-semibold"><SiteLink to={p.region === "ca-nuoc" ? setPage(p.id) : provinceHref(p.id)} className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">{p.name}</SiteLink></h3>
                    <LineGrid size={size} list={lines.filter((l) => l.province === p.id && on.has(l.id))} />
                  </div>
                ))}
              </section>
            )
          })}
          {n === 0 && <p className="rounded-[24px] bg-muted px-5 py-[72px] text-center text-[15px] font-medium text-muted-foreground">{t("No icon matches. Try a place, a province or a word like “chùa”.", "Không có icon nào khớp. Thử tên địa danh, tên tỉnh hoặc một từ như “chùa”.")}</p>}
        </div>

        <section aria-labelledby="h-use" className="font-medium">
          <SectionTop id="h-use" label={t("Free · MIT", "Miễn phí · MIT")} title={t("Use them", "Cách dùng")}
            lead={<p className="[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-3">
              {t(<>Shown here with <SiteLink to={`icons/${sample.id}/`}>{sample.name}</SiteLink>. Every icon has its own page with the same code and its SVG.</>,
              <>Ví dụ dưới đây dùng <SiteLink to={`icons/${sample.id}/`}>{sample.name}</SiteLink>. Mỗi icon đều có trang riêng với đoạn code này và file SVG của nó.</>)}
            </p>} />
          <UseBlock
            id={`line:${sample.id}`} cli={`add ${sample.id}`}
            cliNote={<Note html={t(`Writes <code>components/logos/${sampleFile}.tsx</code>, an inline SVG with <code>size</code>, <code>color</code> and <code>strokeWidth</code>.`, `Ghi file <code>components/logos/${sampleFile}.tsx</code>, SVG nội tuyến có <code>size</code>, <code>color</code> và <code>strokeWidth</code>.`)} />}
            panes={[
              { tab: "React", code: `import { LineIcon } from "vnlogos/react";\n\n<LineIcon icon="${sample.id}" />\n<LineIcon icon="${sample.id}" size={32} color="#A8541F" />` },
              { tab: "Inline", code: `import ${camel(sample.id)} from "vnlogos/inline/lines/${sample.id}";\n// data:image/svg+xml URI` },
              { tab: "CDN", code: `<img\n  src="${CDN}/logos/lines/${sample.id}.svg"\n  alt="${sample.name}"\n  width="24" height="24"\n>`, note: <Note html={t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline, use <code>LineIcon</code> (a CSS mask), or set it as a mask yourself.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Hãy dán thẳng SVG, dùng <code>LineIcon</code> (một CSS mask), hoặc tự đặt nó làm mask.")} /> },
            ]}
            source={<SvgSource id={`line:${sample.id}`} src={`logos/${sample.logo.file}`} text={svg} onCopy={() => copySvg(t, sample.name, Promise.resolve(svg), `line:${sample.id}`)} />}
            downloads={[{ label: `${sample.name} SVG`, src: `logos/${sample.logo.file}` }]}
          />
        </section>
        {/* What the page is: small print under the tiles, as in the library. */}
        <p className={cn(LIB_NOTE, "mt-[26px] font-medium [&_code]:font-mono [&_code]:text-[.92em]")}>
          <Note html={t(`${lines.length} line icons of places, festivals, crafts and food from ${provinceCount} provinces and cities of Vietnam, grouped by the provinces formed on 1 July 2025. Each is a 24 × 24 stroke drawing in <code>currentColor</code>, on the same grid as Lucide, so it takes your text colour. Click one to open it, or use its copy button to copy the SVG.`, `${lines.length} line icon về địa danh, lễ hội, nghề thủ công và món ăn của ${provinceCount} tỉnh, thành Việt Nam, xếp theo địa giới mới từ 1/7/2025. Mỗi icon là nét vẽ 24 × 24 bằng <code>currentColor</code>, cùng lưới với Lucide, nên tự lấy màu chữ của bạn. Bấm vào một icon để mở trang của nó, hoặc bấm nút chép ở góc để chép SVG.`)} />
        </p>
      </LibraryShell>
    </main>
  )
}
