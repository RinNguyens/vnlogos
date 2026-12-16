// A page per line icon: /icons/<id>/. Preview at 24, 48 or 128 px on four grounds, the Customise
// panel (stroke colour, drop shadow), facts, the code to use it, the SVG source and related icons.
import { useState } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { LogoCard } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import {
  BgDots, Canvas, CanvasTools, FRAME, Facts, Mini, Note, PageHead, Related, Seg, Show, SideCta, SvgSource,
  UseBlock, UseSection, ViewerFoot, copySvg, savePng, saveSvg, type Bg, type Fact,
} from "@/components/logo/parts"
import { frameworkPanes, nativePanes } from "@/components/logo/frameworks"
import { isTuned, lineGlyph, publicText, tuneJsx, tunePreview, tuneSvg } from "@/components/logo/svg"
import { TunePanel, useTune } from "@/components/logo/tune"
import { CDN, REGION, REGION_LONG, SHADCN, VERSION, bankById, brandById, camel, componentFile, componentName, dishById, kb, provinceHref, setPage, shortProvince, type Line } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { count } from "@/lib/actions"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"

function descOf(lang: Lang, l: Line) {
  const t = tFor(lang)
  const prov = shortProvince(l)
  if (l.region === "ca-nuoc")
    return t(`${l.name} is a line icon from the ${prov} set${l.place ? ` (${l.place})` : ""}, for all of Vietnam. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
      `${l.name} là line icon trong bộ ${prov}${l.place ? ` (${l.place})` : ""}, dùng cho cả nước. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`)
  const where = [...new Set([l.place, l.oldProvince].filter(Boolean))].join(", ")
  const now = prov !== l.oldProvince ? t(` (now part of ${prov})`, ` (nay thuộc ${prov})`) : ""
  return t(`${l.name} is a line icon from ${where}${now}, in ${REGION_LONG(lang)[l.region]}. It is a 24 × 24 stroke drawing in currentColor on the same grid as Lucide, MIT licensed: copy the SVG, download it, or add it to a React app.`,
    `${l.name} là line icon về ${where}${now}, ${REGION_LONG(lang)[l.region]}. Nét vẽ 24 × 24 bằng currentColor, cùng lưới với Lucide, giấy phép MIT: chép SVG, tải về hoặc thêm vào app React.`)
}

export const Route = createFileRoute("/{-$lang}/icons/$id")({
  // The line data is imported here, not at the top: the loader and head stay in the main bundle,
  // and the icon reaches the head through the loader's data.
  loader: async ({ params }) => {
    const l = (await import("@/lib/lines")).lineById.get(params.id)
    if (!l) throw notFound()
    return { line: l, svg: await publicText(`logos/${l.logo.file}`) }
  },
  head: ({ params, loaderData }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const l = loaderData?.line
    if (!l) return {}
    const path = `icons/${l.id}/`, description = descOf(lang, l)
    return seo({ lang, path, title: tFor(lang)(`${l.name} line icon · SVG and React · vnlogos`, `Line icon ${l.name} · SVG và React · vnlogos`), description, image: ogCard("icon", l.id),
      ld: { "@graph": [imageLd({ lang, path, name: l.name, description, image: `logos/${l.logo.file}`, own: true }), breadcrumbLd(lang, [[tFor(lang)("Line icons", "Line icon"), "icons/"], ...(l.region === "ca-nuoc" ? [] : [[shortProvince(l), provinceHref(l.province)] as [string, string]]), [l.name, path]])] } })
  },
  component: () => {
    const { id } = Route.useParams()
    const { svg } = Route.useLoaderData()
    return <IconPage key={id} l={lineById.get(id)!} svg={svg} />
  },
})

function IconPage({ l, svg }: { l: Line; svg: string }) {
  const t = useT()
  const lang = useLang()
  const name = componentName(l.id, "line"), file = componentFile(l.id, "line")
  const prov = shortProvince(l)
  const src = `logos/${l.logo.file}`
  const clash = bankById.has(l.id) || brandById.has(l.id) || dishById.has(l.id) ? " --lines" : ""
  const [T, setTune] = useTune()
  const [bg, setBg] = useState<Bg>("light")
  const [size, setSize] = useState<24 | 48 | 128>(128)
  const tuned = isTuned(T)
  // What Copy SVG, the downloads and the source panel give out.
  const out = tuneSvg(svg, T, l.id)
  const copyNow = () => copySvg(t, l.name, Promise.resolve(out), `line:${l.id}`)
  const download = (e: React.MouseEvent) => {
    if (!tuned) return count("download", `line:${l.id}`)
    e.preventDefault()
    saveSvg(out, `${l.id}.svg`, `line:${l.id}`)
  }

  const facts: Fact[] = [
    l.region === "ca-nuoc"
      ? [t("Set", "Bộ"), <Mini to={setPage(l.province)}>{prov}</Mini>] as Fact
      : [t("Province", "Tỉnh, thành"), <Mini to={provinceHref(l.province)}>{prov}</Mini>] as Fact,
    ...(l.region !== "ca-nuoc" && prov !== l.oldProvince ? [[t("Before 1 Jul 2025", "Trước 1/7/2025"), <Mini>{l.oldProvince}</Mini>] as Fact] : []),
    ...(l.place ? [[t("Place", "Địa danh"), <Mini lang="vi">{l.place}</Mini>] as Fact] : []),
    [t("Region", "Vùng"), <Mini>{REGION(lang)[l.region]}</Mini>],
    [t("Grid", "Lưới"), `24 × 24 · ${t("stroke", "nét")} 1.75 · currentColor`],
    ["File", `SVG · ${kb(l.logo.bytes)} · MIT`],
    [t("Background", "Nền"), t("Clear, as SVG or PNG", "Trong suốt, SVG hoặc PNG")],
  ]
  const related = lines.filter((x) => x.province === l.province && x.id !== l.id).slice(0, 12)

  return (
    <main id="main" className={FRAME}>
      <PageHead back="icons/" crumbs={[["Icons", "icons/"], [prov, l.region === "ca-nuoc" ? setPage(l.province) : provinceHref(l.province)], [l.name, ""]]} title={l.name} titleLang="vi" desc={descOf(lang, l)} />
      <Show brand="var(--primary)" side={<>
        <Facts facts={facts} />
        <SideCta title={t("Missing a place?", "Thiếu địa danh?")} text={t("Ask for an icon and we will draw it.", "Yêu cầu một icon, chúng tôi sẽ vẽ.")} link={t("Request an icon", "Gửi yêu cầu")} to="request/?kind=icon" />
      </>}>
        <Canvas bg={bg} data-size={size}
          tools={<CanvasTools name={l.name} id={`line:${l.id}`} svg={() => Promise.resolve(out)} cdnFile={l.logo.file} download={`/${src}`} downloadName={`${l.id}.svg`} onDownload={download} />}>
          <span className="lg-line" style={T.color ? { color: T.color } : undefined} dangerouslySetInnerHTML={{ __html: tunePreview(lineGlyph(svg), T, l.id) }} />
        </Canvas>
        <ViewerFoot>
          <Seg mono label={t("Size", "Cỡ")} options={[24, 48, 128].map((s) => [s as 24 | 48 | 128, String(s)])} value={size} onChange={setSize} />
          <BgDots value={bg} onChange={setBg} brand="var(--primary)" brandLabel={t("Accent background", "Nền màu nhấn")} />
        </ViewerFoot>
        <TunePanel T={T} set={setTune} />
      </Show>

      <UseSection title={t(`Use the ${l.name} icon`, `Dùng icon ${l.name}`)} lead={t("Add it as a component, import it from the package, or paste the SVG. It draws in the text colour.", "Thêm dạng component, import từ gói npm, hoặc dán thẳng SVG. Icon tự lấy màu chữ.")}>
        <UseBlock
          id={`line:${l.id}`} cli={`add ${l.id}${clash}`}
          cliNote={<Note html={t(`Writes <code>components/logos/${file}.tsx</code>, an inline SVG with <code>size</code>, <code>color</code> and <code>strokeWidth</code>.${clash ? ` <code>--lines</code> because a dish has the same id.` : ""}`, `Ghi file <code>components/logos/${file}.tsx</code>, SVG nội tuyến có <code>size</code>, <code>color</code> và <code>strokeWidth</code>.${clash ? ` Cần <code>--lines</code> vì có món ăn trùng id.` : ""}`)} />}
          panes={[
            { tab: "React", code: tuneJsx(`import { ${name} } from "@/components/logos/${file}";\n\n<${name} />\n<${name} size={32} color="#A8541F" />`, T) },
            ...frameworkPanes(t, { add: `${l.id}${clash}`, name, own: [[], [["size", 32], ["color", "#A8541F"], ["strokeWidth", 1.5]]], pkg: ["LineIcon", [[["icon", l.id], ["size", 32]]]], tune: T }),
            ...nativePanes(t, { view: "LineIcon", id: l.id, version: VERSION, tune: T, uses: [[], [["size", "dp", 32], ["strokeWidth", "float", 1.5], ["color", "color", "#A8541F"]]] }),
            { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${file}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${file}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${file}</code>.`)} /> },
            { tab: t("Package", "Gói npm"), code: tuneJsx(`import { LineIcon } from "vnlogos/react";\nimport ${camel(l.id)} from "vnlogos/inline/lines/${l.id}";\n\n<LineIcon icon="${l.id}" />\n<LineIcon icon="${l.id}" size={32} color="#A8541F" />`, T) },
            { tab: "HTML", code: `<img src="${CDN}/logos/${l.logo.file}"\n     width="24" height="24" alt="${l.name}">`, note: <Note html={t("An <code>&lt;img&gt;</code> draws it black: images can't take <code>currentColor</code>. Paste the SVG inline to colour it.", "Thẻ <code>&lt;img&gt;</code> vẽ icon màu đen vì ảnh không nhận <code>currentColor</code>. Dán thẳng SVG để đổi màu.")} /> },
          ]}
          source={<SvgSource id={`line:${l.id}`} src={src} text={out} onCopy={copyNow} onDownload={download} />}
          // The PNG is the icon as it is set up here (colour, shadow), 512 px on a clear ground.
          downloads={[{ label: "SVG", src }, { label: "PNG", src: "png", save: () => savePng({ text: out }, `${l.id}-512.png`, 512, `line:${l.id}`) }]}
          onDownload={download}
        />
      </UseSection>

      {related.length > 0 && (
        <Related title={t(`More from ${prov}`, `Thêm icon ${prov}`)}
          more={<SiteLink to={l.region === "ca-nuoc" ? setPage(l.province) : provinceHref(l.province)} className="inline-flex items-center gap-1.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground">{l.region === "ca-nuoc" ? t("All icons", "Tất cả icon") : t(`All of ${prov}`, `Cả bộ ${prov}`)} <ArrowRightIcon className="size-[15px]" /></SiteLink>}
          tm={t("The line icons are original drawings made for vnlogos and are MIT licensed with the code.", "Các line icon là nét vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")}>
          {related.map((x) => <LogoCard key={x.id} entry={{ kind: "line", e: x }} />)}
        </Related>
      )}
    </main>
  )
}
