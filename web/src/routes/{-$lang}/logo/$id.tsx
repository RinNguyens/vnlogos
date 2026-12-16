// A page per logo: /logo/<id>/ for every bank, brand and dish. Preview with variant and
// background switches, facts, the code to use it, the SVG source, downloads and related logos.
// Every picture can be had on a clear ground: brand tiles and a bank file on a solid box have their
// ground taken out in the browser ("Tách nền", lib/cutout.ts); dishes are drawn clear and save as PNG.
import { useEffect, useRef, useState } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowUpRightIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { LogoCard } from "@/components/site/logo-card"
import {
  BgDots, Canvas, CanvasTools, FRAME, Facts, Mini, Note, PageHead, Related, ReportLogo, Seg, Show, SideCta, Swatch, SvgSource,
  UseBlock, UseSection, ViewerFoot, copySvg, isLight, savePng, siteLabel, useCut, useFileText, type Bg, type Download, type Fact,
} from "@/components/logo/parts"
import { frameworkPanes, nativePanes, type NativeArg } from "@/components/logo/frameworks"
import {
  CDN, REGION, REGION_LONG, REPO, catHref, SHADCN, VERSION, bankById, banks, brandById, brands, catName, componentName, dishById, dishes, kb, maskVar, sameCompany, svgSrc,
  type Bank, type Brand, type Dish,
} from "@/lib/data"
import { fileText, saveFile } from "@/lib/actions"
import { TILES, cutFile, type CutMode, type CutOptions } from "@/lib/cutout"
import { href, tFor, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, imageLd, ogCard, seo } from "@/lib/seo"
import { cn } from "@/lib/utils"
import { VerifiedMark } from "@/components/logo/verified"
import { CLAIM, claimDomains } from "@/content/claim"

type Found = { kind: "bank"; e: Bank } | { kind: "brand"; e: Brand } | { kind: "dish"; e: Dish }
const PLAIN: CutOptions = {}
/** Whether the ground comes off: every brand tile that is not a picture from edge to edge, and a bank PNG on a solid box. */
const cuts = (f: Exclude<Found, { kind: "dish" }>) =>
  f.kind === "brand" ? !TILES[f.e.id]?.none : !f.e.oneColour && f.e.logos.color?.format === "png"
function find(id: string): Found | null {
  const bank = bankById.get(id)
  if (bank) return { kind: "bank", e: bank }
  const brand = brandById.get(id)
  if (brand) return { kind: "brand", e: brand }
  const dish = dishById.get(id)
  if (dish) return { kind: "dish", e: dish }
  return null
}

/**
 * The letters a school or company goes by (ICTU, HUFLIT, VNU-UET), which is what people type to find
 * its logo: an all-caps alias, else the mark when it spells the id. None when the name already has it.
 */
function acronym(e: Brand) {
  const caps = (x?: string) => Boolean(x && /^[A-Z][A-Z0-9&-]{1,11}$/.test(x))
  const a = e.aliases.find(caps) ?? (caps(e.mark) && e.mark!.toLowerCase() === e.id.replace(/-/g, "") ? e.mark : undefined)
  return a && !e.name.includes(a) ? a : null
}
/** Whether a bank or brand logo comes as a vector: its own file is an SVG, or there is a redrawn SVG beside the PNG. */
const isVector = (f: Exclude<Found, { kind: "dish" }>) => {
  const color = f.kind === "bank" ? f.e.logos.color : f.e.logo
  return Boolean(color && (color.format === "svg" || svgSrc(f.kind, f.e)))
}

/** The page's description, in both languages: the lede under the name and the search snippet. */
function descOf(lang: Lang, f: Found) {
  const t = tFor(lang), VI = lang === "vi"
  if (f.kind === "dish") {
    const e = f.e
    return t(`${e.name} (${e.english}) is a dish from ${e.place}, in ${REGION_LONG(lang)[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`,
      `${e.name} là món ăn của ${e.place}, ${REGION_LONG(lang)[e.region]}. vnlogos vẽ món này thành một icon và một con dấu tròn, đều là SVG, sẵn sàng để tải về hoặc thêm vào app React.`)
  }
  if (f.kind === "bank") {
    const e = f.e, color = e.logos.color
    return VI
      ? `${e.name} là một trong ${banks.length} ngân hàng phát hành thẻ tín dụng ở Việt Nam có trong vnlogos. ${color ? `Logo chữ có dạng ${color.format.toUpperCase()}${e.oneColour ? " và vẽ được bằng một màu bất kỳ" : ""}, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.` : "Chưa có file logo; gói npm sẽ in tên ngân hàng thay vào."}`
      : `${e.name} is one of ${banks.length} banks in vnlogos that issue credit cards in Vietnam. ${color ? `Its wordmark comes as ${color.format.toUpperCase()}${e.oneColour ? " and draws in any one colour" : ""}, ready to copy, download, or add to a React app as a component.` : "There is no logo file for it yet; the package prints the name instead."}`
  }
  // It starts with the words people search with ("logo HUFLIT"), and says what the file is.
  const e = f.e, short = acronym(e), vector = isVector(f)
  const name = short ? `${short} (${e.name})` : e.name
  return VI
    ? `Logo ${name}, nhóm ${catName(lang, e.category).toLowerCase()}: tile vuông ${e.logo.width} px trên màu thương hiệu${vector ? ", có bản SVG vector" : ""}, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.${cuts(f) ? " Tách nền ngay trên trang để lấy PNG nền trong." : ""}`
    : `The ${short ? `${short} logo (${e.name})` : `${e.name} logo`}, under ${e.category.toLowerCase()}: a ${e.logo.width} px square tile on the brand colour${vector ? ", with an SVG vector" : ""}, ready to copy, download, or add to a React app as a component.${cuts(f) ? " Take the background out on this page for a PNG with a clear ground." : ""}`
}

export const Route = createFileRoute("/{-$lang}/logo/$id")({
  loader: ({ params }) => {
    const f = find(params.id)
    if (!f) throw notFound()
    return { kind: f.kind }
  },
  head: ({ params }) => {
    const lang: Lang = params.lang === "vi" ? "vi" : "en"
    const t = tFor(lang)
    const f = find(params.id)
    if (!f) return {}
    const path = `logo/${f.e.id}/`, description = descOf(lang, f)
    if (f.kind === "dish") {
      return seo({ lang, path, title: t(`${f.e.name} icon and logo · SVG and React · vnlogos`, `${f.e.name}: icon và logo · SVG và React · vnlogos`), description, image: ogCard("dish", f.e.id),
        ld: { "@graph": [imageLd({ lang, path, name: f.e.name, description, image: `logos/${f.e.logos.icon.file}`, own: true }), breadcrumbLd(lang, [[catName(lang, "Dishes"), catHref("Dishes")], [f.e.name, path]])] } })
    }
    const color = f.kind === "bank" ? f.e.logos.color : f.e.logo
    // Search for logos asks for "vector", "svg" and "png": the title names the formats there are.
    // A school known by its letters puts them first ("Logo HUFLIT vector (SVG, PNG) – Trường…"): the
    // result shows about 60 characters, and a long name would push the formats out of sight. A long
    // title drops the site's name, which search shows above the result anyway.
    const vector = isVector(f)
    const formats = vector ? "SVG, PNG" : "PNG"
    const short = f.kind === "brand" ? acronym(f.e) : null
    const lead = short ?? f.e.name, tail = short ? ` – ${f.e.name}` : ""
    const base = !color ? t(`${lead} logo`, `Logo ${lead}`)
      : vector ? t(`${lead} logo vector (${formats})`, `Logo ${lead} vector (${formats})`)
      : t(`${lead} logo (${formats})`, `Logo ${lead} (${formats})`)
    const title = `${base}${tail}${(base + tail).length > 50 ? "" : " · vnlogos"}`
    const image = color ? `logos/${color.file}` : undefined
    // A bank wordmark in SVG shares as its card; brand tiles and PNG wordmarks share as they are.
    const card = f.kind === "bank" && color?.format === "svg" ? ogCard("bank", f.e.id) : image
    const group = f.kind === "bank" ? "Banks" : f.e.category
    const crumbs = breadcrumbLd(lang, [[catName(lang, group), catHref(group)], [f.e.name, path]])
    return seo({ lang, path, title, description, image: card,
      ld: { "@graph": image ? [imageLd({ lang, path, name: t(`${f.e.name} logo`, `Logo ${f.e.name}`), description, image: svgSrc(f.kind, f.e) ?? image }), crumbs] : [crumbs] } })
  },
  component: LogoPage,
})

function LogoPage() {
  const { id } = Route.useParams()
  const f = find(id)!
  // A new id remounts the page, so the switches start fresh.
  return f.kind === "dish" ? <DishPage key={id} e={f.e} /> : <BrandBankPage key={id} f={f} />
}


// ---------- Banks and brands ----------
function BrandBankPage({ f }: { f: Exclude<Found, { kind: "dish" }> }) {
  const t = useT()
  const lang = useLang()
  const { kind, e } = f
  const bank = kind === "bank" ? f.e : null
  const brand = kind === "brand" ? f.e : null
  const name = componentName(e.id)
  const color = bank ? bank.logos.color : brand!.logo
  const mono = bank ? bank.logos.mono : undefined
  const files = ([color && [brand ? "Tile" : t("Colour", "Màu"), color], mono && [t("Mask", "Mask"), mono]].filter(Boolean)) as [string, NonNullable<typeof color>][]
  const group = bank ? "Banks" : brand!.category
  const host = bank ? new URL(bank.cardsUrl).host.replace(/^www\./, "") : ""
  const desc = descOf(lang, f)
  const brandBg = brand ? brand.background : bank!.color

  const [variant, setVariant] = useState<"color" | "cut" | "mono">("color")
  const [bg, setGround] = useState<Bg>("light")
  const svg = color ? svgSrc(kind, e, "color") : null

  // Tách nền: the ground is taken out when the variant is first picked, or a download asks for it.
  const canCut = cuts(f)
  const tile = canCut ? `/logos/${color!.file}` : null
  const [inside, setInside] = useState<CutMode>("auto")
  const cutOptions: CutOptions = { ...(TILES[e.id] ?? PLAIN), ...(inside !== "auto" && { mode: inside }) }
  const cutNow = useCut(tile, cutOptions, variant === "cut")
  const showCut = variant === "cut" && cutNow && !cutNow.none ? cutNow : null
  const cutName = `${e.id}-transparent.png`
  const noGround = () => toast(t("This tile is a picture from edge to edge: there is no background to take out.", "Tile này là hình tràn viền, không có nền để tách."))
  const saveCut = () => {
    cutFile(tile!, cutOptions).then((made) => (made.none ? noGround() : saveFile(made.url, cutName, ["download", e.id])))
      .catch(() => toast.error(t("Couldn't take the background out. The tile is still here to download.", "Không tách được nền. Bạn vẫn tải được tile.")))
  }
  // Until a ground is picked by hand, a cut-out sits where it shows: dark ink on the checks, a white mark on the dark.
  const picked = useRef(false)
  const setBg = (b: Bg) => { picked.current = true; setGround(b) }
  useEffect(() => {
    if (!picked.current) setGround(variant !== "cut" ? "light" : cutNow && !cutNow.none && isLight(cutNow.ink) ? "dark" : "grid")
  }, [variant, cutNow])
  const svgMono = bank && color ? svgSrc("bank", bank, "mono") : null
  const svgNow = variant === "mono" ? svgMono || svg : svg
  const text = useFileText(svgNow)
  const copyNow = () => svgNow && copySvg(t, e.name, fileText(`/${svgNow}`), e.id)
  // SVG downloads for the files that only ship as PNG; a shipped SVG is already in `files`.
  const svgDownloads = ([
    svg && color && color.format !== "svg" && [brand ? "Tile" : t("Colour", "Màu"), svg],
    svgMono && mono?.format !== "svg" && [t("Mask", "Mask"), svgMono],
  ].filter(Boolean)) as [string, string][]

  const cutTab: ["cut", string][] = canCut ? [["cut", t("No background", "Tách nền")]] : []
  const variants: ["color" | "cut" | "mono", string][] = brand
    ? [["color", "Tile"], ...cutTab, ["mono", t("Mono", "Một màu")]]
    : color ? [["color", t("Colour", "Màu")], ...cutTab, ...(bank!.oneColour ? [["mono", t("Mono", "Một màu")] as ["mono", string]] : [])] : []
  const clearFact: Fact = [t("Background", "Nền"), !color ? t("None yet", "Chưa có")
    : canCut ? t("Comes off here, as a PNG", "Tách được tại đây, ra PNG nền trong")
    : brand ? t("Stays: the tile is a picture edge to edge", "Giữ nguyên: tile là hình tràn viền")
    : t("Clear already", "Đã trong suốt")]

  const siteLink = (url: string) => <a href={url} rel="noopener" target="_blank" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{siteLabel(url)} <ArrowUpRightIcon className="size-[13px]" /></a>
  const websiteFact: Fact[] = [
    ...(e.website ? [[t("Website", "Website"), siteLink(e.website)] as Fact] : []),
    ...(e.verified?.guidelines ? [[t("Brand guidelines", "Hướng dẫn thương hiệu"), siteLink(e.verified.guidelines)] as Fact] : []),
  ]
  const facts: Fact[] = brand ? [
    [t("Brand colour", "Màu thương hiệu"), <Swatch label={t("brand colour", "màu thương hiệu")} hex={brand.background} id={e.id} />],
    [t("Mark colour", "Màu biểu tượng"), <Swatch label={t("mark colour", "màu biểu tượng")} hex={brand.foreground} id={e.id} />],
    ...websiteFact,
    [t("Category", "Nhóm"), <Mini to={catHref(brand.category)}>{catName(lang, brand.category)}</Mini>],
    ...(brand.aliases.length ? [[t("On statements", "Trên sao kê"), brand.aliases.slice(0, 4).map((a) => <Mini key={a}>{a}</Mini>)] as Fact] : []),
    ["File", `PNG · ${brand.logo.width}×${brand.logo.height} · ${kb(brand.logo.bytes)}`],
    clearFact,
  ] : [
    [t("Brand colour", "Màu thương hiệu"), <Swatch label={t("brand colour", "màu thương hiệu")} hex={bank!.color} id={e.id} />],
    [t("Accent", "Màu phụ"), <Swatch label={t("accent colour", "màu phụ")} hex={bank!.accent} id={e.id} />],
    ...websiteFact,
    [t("Category", "Nhóm"), <Mini to={catHref("Banks")}>{catName(lang, "Banks")}</Mini>],
    [t("Files", "File"), files.length ? files.map(([v, x]) => `${v} ${x.format.toUpperCase()}`).join(" · ") : t("None yet", "Chưa có")],
    [t("One colour", "Một màu"), bank!.oneColour ? t("Yes, as a CSS mask", "Có, qua CSS mask") : color ? t("No, the file has a solid box", "Không, file có nền đặc") : t("None yet", "Chưa có")],
    clearFact,
    [t("Credit cards", "Thẻ tín dụng"), <a href={bank!.cardsUrl} rel="noopener" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{host} <ArrowUpRightIcon className="size-[13px]" /></a>],
  ]

  const usage = brand
    ? `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={40} />\n<${name} size={24} radius={6} />`
    : `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} height={24} />${bank!.oneColour ? `\n<${name} variant="mono" tint="#ffffff" />` : ""}`
  const pkgUse = brand
    ? `import { getBrand } from "vnlogos";\nimport { BrandTile } from "vnlogos/react";\nimport { brand${name.replace(/^Logo|Logo$/g, "")} } from "vnlogos/inline";\n\ngetBrand("${e.id}");\n<BrandTile brand="${e.id}" size={44} />`
    : `import { getBank } from "vnlogos";\nimport { BankLogo } from "vnlogos/react";\nimport logo from "vnlogos/${color ? color.file : `banks/${e.id}.png`}";\n\ngetBank("${e.id}");\n<BankLogo bank="${e.id}" height={24} />`
  const html = color ? `<img src="${CDN}/logos/${color.file}"\n     ${brand ? 'width="44" height="44"' : 'height="24"'} alt="${e.name}">` : ""

  const related = bank
    ? banks.filter((b) => b.id !== e.id && b.logos.color).slice(0, 12).map((b) => <LogoCard key={b.id} entry={{ kind: "bank", e: b }} />)
    : [...new Set([
        ...brands.filter((b) => sameCompany(brand!, b)),
        ...brands.filter((b) => b.category === brand!.category && b.id !== e.id),
      ])].slice(0, 12).map((b) => <LogoCard key={b.id} entry={{ kind: "brand", e: b }} />)

  const art = !color
    ? <span className="lg-none">{e.name}</span>
    : brand
      ? showCut
        ? <img className="lg-cut" src={showCut.url} alt={t(`${e.name} logo without its background`, `Logo ${e.name} đã tách nền`)} width={230} height={230} />
        : <img className={cn("lg-sq", variant === "mono" && "is-mono", variant === "cut" && !cutNow && "is-busy")} src={`/logos/${color.file}`} alt={t(`${e.name} logo`, `Logo ${e.name}`)} width={190} height={190} />
      : <>
          <img className={cn("lg-wm", showCut && "is-cut", variant === "cut" && !cutNow && "is-busy")} src={showCut ? showCut.url : `/logos/${color.file}`}
            alt={showCut ? t(`${e.name} logo without its background`, `Logo ${e.name} đã tách nền`) : t(`${e.name} logo`, `Logo ${e.name}`)} width={color.width} height={color.height} />
          {bank!.oneColour && <span className="lg-wm-mask mask-art" aria-hidden="true" style={{ ...maskVar(`/logos/${(mono || color).file}`), aspectRatio: `${color.width} / ${color.height}` }} />}
        </>

  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[`Logo${t("s", "")}`, "#logos"], [catName(lang, group), catHref(group)], [e.name, ""]]} title={t(`${e.name} logo`, `Logo ${e.name}`)} desc={desc} website={e.website}
        mark={e.verified && <VerifiedMark name={e.name} verified={e.verified} />} />
      <Show brand={brandBg} side={<>
        <Facts facts={facts} />
        <SideCta title={t("Missing a logo?", "Thiếu logo?")} text={t("Ask for a bank or brand and we will add it.", "Yêu cầu ngân hàng hay thương hiệu, chúng tôi sẽ thêm vào.")} link={t("Request a logo", "Gửi yêu cầu")} to="request/" />
        <ReportLogo id={e.id} name={e.name} />
        {CLAIM.open && !e.verified && claimDomains(e).length > 0 && (
          <p className="px-1 text-[13px] text-muted-foreground">
            {t(`Is this your ${bank ? "bank" : "brand"}?`, `Đây là ${bank ? "ngân hàng" : "thương hiệu"} của bạn?`)}{" "}
            <a href={href(lang, `claim/?brand=${e.id}`)} className="text-foreground underline underline-offset-3 hover:text-gold">{t("Claim this page", "Nhận trang này")}</a>
          </p>
        )}
      </>}>
        <Canvas bg={bg} className={cn(bank && variant === "mono" && "is-mono")}
          tools={color && <CanvasTools name={e.name} id={e.id} svg={svg && !showCut ? () => fileText(`/${svgNow}`) : null} cdnFile={color.file}
            download={showCut ? showCut.url : `/logos/${color.file}`} downloadName={showCut ? cutName : undefined} />}>
          {art}
        </Canvas>
        <ViewerFoot>
          <div className="flex flex-wrap items-center gap-2">
            <Seg label={t("Variant", "Phiên bản")} options={variants} value={variant} onChange={setVariant} />
            {/* Ground the logo closes in (the eye of an "O", the white field of a seal): the cut decides, and this overrules it. */}
            {showCut && showCut.inner > 0.002 && (
              <Seg label={t("Background closed in by the logo", "Nền nằm trong logo")} value={inside} onChange={setInside}
                options={[["auto", t("Auto", "Tự động")], ["all", t("Clear inside", "Xoá bên trong")], ["outer", t("Keep inside", "Giữ bên trong")]]} />
            )}
            {variant === "cut" && cutNow?.none && <span className="text-[12.5px] text-muted-foreground">{t("A picture from edge to edge: nothing to take out.", "Hình tràn viền: không có nền để tách.")}</span>}
          </div>
          <BgDots value={bg} onChange={setBg} brand={brandBg} brandLabel={t("Brand colour background", "Nền màu thương hiệu")} />
        </ViewerFoot>
      </Show>

      <UseSection title={t(`Use the ${e.name} logo`, `Dùng logo ${e.name}`)}
        lead={color ? t("Add it as a component, import it from the package, or link the file.", "Thêm dạng component, import từ gói npm, hoặc dẫn link tới file.") : t("There is no file yet. The package components print the name until one is added.", "Chưa có file. Component trong gói sẽ in tên cho tới khi có file.")}>
        {color ? (
          <UseBlock
            id={e.id} cli={`add ${e.id}`}
            cliNote={<Note html={t(`Writes <code>components/logos/${e.id}.tsx</code> with the logo inside (<code>.jsx</code> without a tsconfig).`, `Ghi file <code>components/logos/${e.id}.tsx</code> có sẵn logo bên trong (<code>.jsx</code> nếu không có tsconfig).`)} />}
            panes={[
              { tab: "React", code: usage },
              ...frameworkPanes(t, brand
                ? { add: e.id, name, own: [[["size", 40]], [["size", 24], ["radius", 6]]], pkg: ["BrandTile", [[["brand", e.id], ["size", 44]]]] }
                : { add: e.id, name, own: [[["height", 24]], ...(bank!.oneColour ? [[["variant", "mono"], ["tint", "#ffffff"]] as [string, string][]] : [])], pkg: ["BankLogo", [[["bank", e.id], ["height", 24]]]] }),
              ...nativePanes(t, brand
                ? { view: "BrandTile", id: e.id, version: VERSION, uses: [[["size", "dp", 44]], [["size", "dp", 24], ["radius", "dp", 6]]] }
                : { view: "BankLogo", id: e.id, version: VERSION, uses: [[["height", "dp", 24]], ...(bank!.oneColour ? [[["variant", "variant", "BankLogoVariant.Mono"], ["tint", "color", "#ffffff"]] as NativeArg[]] : [])] }),
              { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${e.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${e.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${e.id}</code>.`)} /> },
              { tab: t("Package", "Gói npm"), code: pkgUse },
              { tab: "HTML", code: html },
            ]}
            source={svgNow && <SvgSource id={e.id} src={svgNow} text={text} onCopy={copyNow} />}
            downloads={[
              ...files.map(([v, x]): Download => ({ label: `${v} ${x.format.toUpperCase()}`, src: `logos/${x.file}` })),
              ...svgDownloads.map(([v, src]): Download => ({ label: `${v} SVG`, src })),
              ...(canCut ? [{ label: t("No-background PNG", "PNG tách nền"), src: "cut", save: saveCut }] : []),
            ]}
          />
        ) : (
          <Button asChild><a href={`${REPO}/issues/new?template=add-logo.yml`}>{t("Send an official file", "Gửi file chính thức")}</a></Button>
        )}
      </UseSection>

      {related.length > 0 && (
        <Related title={bank ? t("Other banks", "Ngân hàng khác") : t("Related logos", "Logo liên quan")}
          tm={t(
            <>{e.name} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by {e.name}; the logo is here to identify {bank ? "the bank" : "the brand"}. Follow the owner's brand guidelines. Own this brand and want it changed or removed? <a href={`${REPO}/issues/new?template=removal.yml`}>Tell us</a>.</>,
            <>{e.name} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được {e.name} bảo trợ; logo ở đây để nhận ra {bank ? "ngân hàng" : "thương hiệu"}. Hãy theo hướng dẫn thương hiệu của chủ sở hữu. Bạn là chủ thương hiệu và muốn sửa hoặc gỡ? <a href={`${REPO}/issues/new?template=removal.yml`}>Báo cho chúng tôi</a>.</>,
          )}>
          {related}
        </Related>
      )}
    </main>
  )
}

// ---------- Dishes ----------
function DishPage({ e }: { e: Dish }) {
  const t = useT()
  const lang = useLang()
  const name = componentName(e.id)
  const { icon: ic, seal } = e.logos
  const desc = descOf(lang, { kind: "dish", e })
  const [variant, setVariant] = useState<"icon" | "seal">("icon")
  const [bg, setBg] = useState<Bg>("brand")
  const src = `logos/${variant === "seal" ? seal.file : ic.file}`
  const text = useFileText(src)
  const copyNow = () => copySvg(t, e.name, fileText(`/${src}`), e.id)

  const facts: Fact[] = [
    [t("Name", "Tên"), <span lang="vi">{e.name}</span>],
    [t("English", "Tiếng Anh"), <span lang="en">{e.english}</span>],
    [t("Region", "Vùng"), <><Mini to={catHref("Dishes")}>{REGION(lang)[e.region]}</Mini> <Mini>{e.place}</Mini></>],
    [t("Tile colour", "Màu tile"), <Swatch label={t("tile colour", "màu tile")} hex={e.background} id={e.id} />],
    [t("Seal colour", "Màu con dấu"), <Swatch label={t("seal colour", "màu con dấu")} hex={e.color} id={e.id} />],
    [t("Files", "File"), `Icon SVG · ${kb(ic.bytes)} · ${t("Seal", "Con dấu")} SVG · ${kb(seal.bytes)}`],
    [t("Background", "Nền"), t("Clear, as SVG or PNG", "Trong suốt, SVG hoặc PNG")],
  ]
  const usage = `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={48} tile />\n<${name} variant="seal" size={96} />`
  const pkgUse = `import { getDish } from "vnlogos";\nimport { DishLogo } from "vnlogos/react";\nimport icon from "vnlogos/${ic.file}";\n\ngetDish("${e.id}");\n<DishLogo dish="${e.id}" size={48} />`
  const html = `<img src="${CDN}/logos/${ic.file}"\n     width="48" height="48" alt="${e.name}">`
  const related = dishes.filter((d) => d.region === e.region && d.id !== e.id)

  return (
    <main id="main" className={FRAME}>
      <PageHead back="#logos" crumbs={[[`Logo${t("s", "")}`, "#logos"], [catName(lang, "Dishes"), catHref("Dishes")], [e.name, ""]]} title={e.name} titleLang="vi" desc={desc} />
      <Show brand={e.background} side={<>
        <Facts facts={facts} />
        <SideCta title={t("Missing a dish?", "Thiếu món?")} text={t("Ask for one and we will draw it.", "Yêu cầu một món, chúng tôi sẽ vẽ.")} link={t("Request a dish", "Gửi yêu cầu")} to="request/?kind=icon" />
      </>}>
        <Canvas bg={bg} tools={<CanvasTools name={e.name} id={e.id} svg={() => fileText(`/${src}`)} cdnFile={ic.file} download={`/${src}`} />}>
          <img className="lg-dish" src={`/${src}`} alt={e.name} width={240} height={240} />
        </Canvas>
        <ViewerFoot>
          <Seg label={t("Variant", "Phiên bản")} options={[["icon", "Icon"], ["seal", t("Seal", "Con dấu")]]} value={variant} onChange={setVariant} />
          <BgDots value={bg} onChange={setBg} brand={e.background} brandLabel={t("Tile colour background", "Nền màu tile")} />
        </ViewerFoot>
      </Show>

      <UseSection title={t(`Use the ${e.name} icon`, `Dùng icon ${e.name}`)} lead={t("Add it as a component, import it from the package, or link the file.", "Thêm dạng component, import từ gói npm, hoặc dẫn link tới file.")}>
        <UseBlock
          id={e.id} cli={`add ${e.id}`}
          cliNote={<Note html={t(`Writes <code>components/logos/${e.id}.tsx</code> with the icon and the seal inside (<code>.jsx</code> without a tsconfig).`, `Ghi file <code>components/logos/${e.id}.tsx</code> có sẵn icon và con dấu bên trong (<code>.jsx</code> nếu không có tsconfig).`)} />}
          panes={[
            { tab: "React", code: usage },
            ...frameworkPanes(t, { add: e.id, name, own: [[["size", 48], ["tile", true]], [["variant", "seal"], ["size", 96]]], pkg: ["DishLogo", [[["dish", e.id], ["size", 48]]]] }),
            ...nativePanes(t, { view: "DishLogo", id: e.id, version: VERSION, uses: [[["size", "dp", 48], ["tile", "bool", true]], [["size", "dp", 96], ["variant", "variant", "DishLogoVariant.Seal"]]] }),
            { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${e.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${e.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${e.id}</code>.`)} /> },
            { tab: t("Package", "Gói npm"), code: pkgUse },
            { tab: "HTML", code: html },
          ]}
          source={<SvgSource id={e.id} src={src} text={text} onCopy={copyNow} />}
          downloads={[
            { label: "Icon SVG", src: `logos/${ic.file}` }, { label: `${t("Seal", "Con dấu")} SVG`, src: `logos/${seal.file}` },
            // Drawn on a clear ground, so the PNG is clear too.
            { label: "Icon PNG", src: "icon-png", save: () => savePng({ src: `/logos/${ic.file}` }, `${e.id}-1024.png`, 1024, e.id) },
            { label: `${t("Seal", "Con dấu")} PNG`, src: "seal-png", save: () => savePng({ src: `/logos/${seal.file}` }, `${e.id}-seal-1024.png`, 1024, e.id) },
          ]}
        />
      </UseSection>

      <Related title={t(`More dishes from ${REGION_LONG(lang)[e.region]}`, `Thêm món ${REGION_LONG(lang)[e.region]}`)}
        tm={t("The dish drawings are original artwork made for vnlogos and are MIT licensed with the code.", "Hình món ăn là tranh vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")}>
        {related.map((d) => <LogoCard key={d.id} entry={{ kind: "dish", e: d }} />)}
      </Related>
    </main>
  )
}
