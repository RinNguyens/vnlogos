// A page per tech logo: /tech/<id>/ for every language, framework and dev tool in the Công nghệ set.
// Preview each version (colour, one colour, for dark backgrounds) on four grounds, the facts, the code
// to use it (npx vnlogos add, the package's <TechLogo>, Vue, Svelte, Swift, Kotlin, shadcn, a CDN link),
// the SVG source, downloads and other logos from the same group.
import { useEffect, useRef, useState } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { LogoCard } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import {
  BgDots, Canvas, CanvasTools, FRAME, Facts, Mini, Note, PageHead, Related, ReportLogo, Seg, Show, SideCta, Swatch, SvgSource,
  UseBlock, UseSection, ViewerFoot, copySvg, savePng, siteLabel, useFileText, type Bg, type Download, type Fact,
} from "@/components/logo/parts"
import { frameworkPanes, nativePanes, type NativeArg } from "@/components/logo/frameworks"
import { CDN, SHADCN, VERSION, componentName, maskVar } from "@/lib/data"
import { fileText } from "@/lib/actions"
import { tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { TECH, techById, techCatCount, techCatName, techs } from "@/lib/tech"
import { techCatHref, techFile, type Tech, type TechVariant } from "@/lib/tech-file"

const cats = (slug?: string) => `#logos?cat=${TECH}${slug ? `&sub=${slug}` : ""}`

/** `groups`: its groups' names, from the loader (the head can't reach @/lib/tech, see below). */
function descOf(lang: Lang, l: Tech, groups: string) {
  const t = tFor(lang)
  const vers = 1 + Number(l.mono) + Number(l.dark)
  return t(
    `The ${l.name} logo (${groups}) as SVG${vers > 1 ? ` in ${vers} versions: colour${l.mono ? ", one colour" : ""}${l.dark ? ", for dark backgrounds" : ""}` : ""}. Copy it, download it as SVG or PNG, or add it to a React, Vue, Svelte, Swift or Android app.`,
    `Logo ${l.name} (${groups}) dạng SVG${vers > 1 ? `, ${vers} phiên bản: màu${l.mono ? ", một màu" : ""}${l.dark ? ", cho nền tối" : ""}` : ""}. Chép, tải về SVG hoặc PNG, hoặc thêm vào app React, Vue, Svelte, Swift hay Android.`,
  )
}

export const Route = createFileRoute("/{-$lang}/tech/$id")({
  // The tech data is imported here, not at the top: the loader and head stay in the main bundle,
  // which every page loads, and the logo and its groups reach the head through the loader's data.
  loader: async ({ params }) => {
    const data = await import("@/lib/tech")
    const l = data.techById.get(params.id)
    if (!l) throw notFound()
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const first = l.categories[0]
    return {
      tech: l, groups: l.categories.map((c) => data.techCatName(lang, c).toLowerCase()).join(tFor(lang)(" and ", " và ")),
      // Its first group's page is the middle step of the breadcrumb.
      first: first ? { slug: first, name: data.techCatName(lang, first) } : null,
    }
  },
  head: ({ params, loaderData }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const l = loaderData?.tech
    if (!l) return {}
    const t = tFor(lang)
    const path = `tech/${l.id}/`, description = descOf(lang, l, loaderData.groups), image = techFile(l).slice(1)
    return seo({ lang, path, title: t(`${l.name} logo vector (SVG, PNG) · vnlogos`, `Logo ${l.name} vector (SVG, PNG) · vnlogos`), description, image: ogCard("tech", l.id),
      ld: { "@graph": [imageLd({ lang, path, name: t(`${l.name} logo`, `Logo ${l.name}`), description, image }), breadcrumbLd(lang, [...(loaderData.first ? [[loaderData.first.name, techCatHref(loaderData.first.slug)] as [string, string]] : []), [t(`${l.name} logo`, `Logo ${l.name}`), path]])] } })
  },
  component: TechRoute,
})

function TechRoute() {
  const { id } = Route.useParams()
  // A new id remounts the page, so the switches start fresh.
  return <TechPage key={id} l={techById.get(id)!} />
}

function TechPage({ l }: { l: Tech }) {
  const t = useT()
  const lang = useLang()
  const { groups } = Route.useLoaderData()
  const id = `tech:${l.id}`
  const hex = l.hex?.toUpperCase() ?? null
  const brand = hex ?? "#18181b"

  const variants: [TechVariant, string][] = [["icon", t("Colour", "Màu")]]
  if (l.mono) variants.push(["mono", t("One colour", "Một màu")])
  if (l.dark) variants.push(["dark", t("For dark backgrounds", "Cho nền tối")])
  const [v, setV] = useState<TechVariant>("icon")
  const [bg, setGround] = useState<Bg>("light")
  // Until a ground is picked by hand, the dark version sits on black and the others on white.
  const picked = useRef(false)
  const setBg = (b: Bg) => { picked.current = true; setGround(b) }
  useEffect(() => { if (!picked.current) setGround(v === "dark" ? "dark" : "light") }, [v])

  const file = techFile(l, v)
  const src = file.slice(1)
  const text = useFileText(src)
  const copyNow = () => copySvg(t, l.name, fileText(file), id)

  const siteLink = (u: string) => <a href={u} rel="noopener" target="_blank" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{siteLabel(u)} <ArrowUpRightIcon className="size-[13px]" /></a>
  const facts: Fact[] = [
    ...(hex ? [[t("Brand colour", "Màu thương hiệu"), <Swatch label={t("brand colour", "màu thương hiệu")} hex={hex} id={id} />] as Fact] : []),
    ...(l.website ? [[t("Website", "Website"), siteLink(l.website)] as Fact] : []),
    [t("Group", "Nhóm"), l.categories.map((c) => <Mini key={c} to={techCatHref(c)}>{techCatName(lang, c)}</Mini>)],
    ...(l.aliases.length ? [[t("Also called", "Tên khác"), l.aliases.slice(0, 4).map((a) => <Mini key={a}>{a}</Mini>)] as Fact] : []),
    [t("Versions", "Phiên bản"), variants.map(([, label]) => label).join(" · ")],
    [t("Files", "File"), t("SVG, clear background · PNG made here", "SVG nền trong · PNG tạo tại đây")],
  ]

  const name = componentName(l.id)
  const ink = "#ffffff"
  const own: [string, string | number][][] = [[["size", 48]],
    ...(l.mono ? [[["variant", "mono"], ["color", ink]] as [string, string][]] : []),
    ...(l.dark ? [[["variant", "dark"]] as [string, string][]] : [])]
  const usage = `import { ${name} } from "@/components/logos/${l.id}";\n\n${own.map((u) => `<${[name, ...u.map(([k, x]) => (typeof x === "number" ? `${k}={${x}}` : `${k}="${x}"`))].join(" ")} />`).join("\n")}`
  const pkgUse = `import { getTech } from "vnlogos";\nimport { TechLogo } from "vnlogos/react";\nimport logo from "vnlogos/tech/${l.id}.svg";\n\ngetTech("${l.id}");\n<TechLogo tech="${l.id}" size={48} />${l.mono ? `\n<TechLogo tech="${l.id}" variant="mono" color="${ink}" />` : ""}`
  const html = `<img src="${CDN}/logos/tech/${l.id}.svg"\n     width="48" height="48" alt="${l.name}">`
  const panes = [
    { tab: "React", code: usage },
    ...frameworkPanes(t, { add: l.id, name, own, pkg: ["TechLogo", [[["tech", l.id], ["size", 48]]]] }),
    ...nativePanes(t, { view: "TechLogo", id: l.id, version: VERSION, uses: [[["size", "dp", 48]], ...(l.mono ? [[["variant", "variant", "TechLogoVariant.Mono"], ["color", "color", ink]] as NativeArg[]] : [])] }),
    { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${l.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${l.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${l.id}</code>.`)} /> },
    { tab: t("Package", "Gói npm"), code: pkgUse },
    { tab: "HTML", code: html },
    { tab: "Markdown", code: `![${l.name}](${CDN}/logos/tech/${l.id}.svg)` },
  ]
  const downloads: Download[] = [
    ...variants.map(([k, label]): Download => ({ label: `${label} SVG`, src: techFile(l, k).slice(1) })),
    { label: "PNG 1024", src: "png", save: () => savePng({ src: file }, `${l.id}${v === "icon" ? "" : `-${v}`}-1024.png`, 1024, id) },
  ]

  const first = l.categories[0]
  const related = techs.filter((x) => x.id !== l.id && x.categories.includes(first)).slice(0, 12)

  return (
    <main id="main" className={FRAME}>
      <PageHead back={cats()} crumbs={[[`Logo${t("s", "")}`, "#logos"], [t("Tech", "Công nghệ"), cats()], [techCatName(lang, first), techCatHref(first)], [l.name, ""]]}
        title={t(`${l.name} logo`, `Logo ${l.name}`)} desc={descOf(lang, l, groups)} website={l.website ?? undefined} />
      <Show brand={brand} side={<>
        <Facts facts={facts} />
        <SideCta title={t("Missing a logo?", "Thiếu logo?")} text={t("Ask for a language, framework or tool and we will add it.", "Yêu cầu một ngôn ngữ, framework hay công cụ, chúng tôi sẽ thêm vào.")} link={t("Request a logo", "Gửi yêu cầu")} to="request/" />
        <ReportLogo id={`tech/${l.id}`} name={l.name} />
      </>}>
        <Canvas bg={bg} tools={<CanvasTools name={l.name} id={id} svg={() => fileText(file)} cdnFile={src.replace(/^logos\//, "")} download={file} />}>
          {v === "mono"
            ? <i className="lg-tech lg-tech-mask mask-art" style={maskVar(file)} role="img" aria-label={t(`${l.name} logo in one colour`, `Logo ${l.name} một màu`)} />
            : <img className="lg-tech" src={file} alt={t(`${l.name} logo`, `Logo ${l.name}`)} width={200} height={200} />}
        </Canvas>
        <ViewerFoot>
          <Seg label={t("Version", "Phiên bản")} options={variants} value={v} onChange={setV} />
          <BgDots value={bg} onChange={setBg} brand={brand} brandLabel={t("Brand colour background", "Nền màu thương hiệu")} />
        </ViewerFoot>
      </Show>

      <UseSection title={t(`Use the ${l.name} logo`, `Dùng logo ${l.name}`)}
        lead={t("Link the file from vnlogos.com, or take the SVG with you.", "Dẫn link tới file trên vnlogos.com, hoặc lấy file SVG về dùng.")}>
        <UseBlock
          id={id} cli={`add ${l.id}`}
          cliNote={<Note html={t(`Writes <code>components/logos/${l.id}.tsx</code> with the logo inside${l.mono || l.dark ? ", every version" : ""} (<code>.jsx</code> without a tsconfig; <code>.vue</code> or <code>.svelte</code> in those projects).`, `Ghi file <code>components/logos/${l.id}.tsx</code> có sẵn logo bên trong${l.mono || l.dark ? ", đủ các phiên bản" : ""} (<code>.jsx</code> nếu không có tsconfig; <code>.vue</code> hoặc <code>.svelte</code> trong dự án đó).`)} />}
          panes={panes}
          source={<SvgSource id={id} src={src} text={text} onCopy={copyNow} />}
          downloads={downloads}
        />
      </UseSection>

      {related.length > 0 && (
        <Related title={t(`More ${techCatName(lang, first).toLowerCase()}`, `Thêm ${techCatName(lang, first).toLowerCase()}`)}
          more={<SiteLink to={techCatHref(first)} className="inline-flex items-center gap-1.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground">{t(`All ${techCatCount.get(first)} logos`, `Cả ${techCatCount.get(first)} logo`)} <ArrowRightIcon className="size-[15px]" /></SiteLink>}
          tm={t(
            <>{l.name} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by {l.name}; the logo is here to identify the project or company. Follow the owner's brand guidelines{l.guidelines && <> (<a href={l.guidelines} rel="noopener" target="_blank">{siteLabel(l.guidelines)}</a>)</>}.</>,
            <>{l.name} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được {l.name} bảo trợ; logo ở đây để nhận ra dự án hay công ty đó. Hãy theo hướng dẫn thương hiệu của chủ sở hữu{l.guidelines && <> (<a href={l.guidelines} rel="noopener" target="_blank">{siteLabel(l.guidelines)}</a>)</>}.</>,
          )}>
          {related.map((x) => <LogoCard key={x.id} entry={{ kind: "tech", e: x }} />)}
        </Related>
      )}
    </main>
  )
}
