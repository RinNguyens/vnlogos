// A page per logo: /logo/<id>/ for every bank, brand and dish. Preview with variant and
// background switches, facts, the code to use it, the SVG source, downloads and related logos.
// Every picture can be had on a clear ground: brand tiles and a bank file on a solid box have their
// ground taken out in the browser ("Tách nền", lib/cutout.ts); dishes are drawn clear and save as PNG.
import { useEffect, useRef, useState, type ReactNode } from "react"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowUpRightIcon, CopyIcon, DownloadIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import type { Entry } from "@/components/site/logo-card"
import { AdSlot } from "@/components/site/ad-slot"
import { SiteLink } from "@/components/site/site-link"
import { CodeTabs } from "@/components/site/code"
import { FamilyChip } from "@/components/logo/family"
import { AboutPanel, DetailShell, FileRow, HowToUse, MetaChip, MetaId, Near, Panel, PngExport, Rows, Stage, VariantPicker, useLine } from "@/components/logo/detail"
import { TAB_PATH } from "@/components/logos/catalog"
import {
  CanvasTools, Mini, Note, ReportLogo, Seg, SideCta, SvgSource, copySvg, isLight, savePng, siteLabel, useCut, useFileText, type Bg,
} from "@/components/logo/parts"
import { frameworkPanes, nativePanes, type NativeArg } from "@/components/logo/frameworks"
import {
  CDN, REGION, REGION_LONG, REPO, SITE, catHref, catSlug, SHADCN, VERSION, bankById, banks, brandById, brands, catName, componentName, dishById, dishes, groupHref as ecoHref, groupIds, groupsOf, maskVar, memberOf, monograms, sameCompany, svgSrc,
  type Bank, type Brand, type Dish,
} from "@/lib/data"
import { count, fileText, saveFile } from "@/lib/actions"
import { TILES, cutFile, roundSvg, type CutMode, type CutOptions, type RoundFit } from "@/lib/cutout"
import brandRound from "@/content/brand-round.json"
import { toLang, href, tFor, tr, useLang, useT, type Lang } from "@/lib/i18n"
import { breadcrumbLd, firstFit, imageLd, ogCard, pageUrl, seo } from "@/lib/seo"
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
/**
 * A school's name the way it is written short in Vietnamese, for a title with no room for the whole
 * of it: "Trường Đại học Công nghệ Thông tin và Truyền thông (ĐH Thái Nguyên)" is "ĐH CNTT và Truyền
 * thông (ĐH Thái Nguyên)". `bare` also drops what follows the name itself, such as "(ĐH Thái Nguyên)".
 */
function shortName(name: string, bare = false) {
  const n = name.replace(/^Trường /, "").replace(/^Học viện /, "HV ").replace(/Đại học Quốc gia/g, "ĐHQG").replace(/Đại học/g, "ĐH")
    .replace(/Công nghệ Thông tin/g, "CNTT").replace(/Thành phố Hồ Chí Minh/g, "TP.HCM").replace(/Thành phố /g, "TP. ")
  return bare ? n.replace(/\s*\([^)]*\)$/, "").replace(/, ĐHQG-HCM$/, "") : n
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
    return t(`${e.name} (${t(e.english, e.english)}) is a dish from ${e.place}, in ${REGION_LONG(lang)[e.region]}. vnlogos draws it as an icon and a round seal logo, both SVG, ready to download or add to a React app.`,
      `${e.name} là món ăn của ${e.place}, ${REGION_LONG(lang)[e.region]}. vnlogos vẽ món này thành một icon và một con dấu tròn, đều là SVG, sẵn sàng để tải về hoặc thêm vào app React.`)
  }
  // Each sentence on its own, so a dictionary language translates whole sentences.
  if (f.kind === "bank") {
    const e = f.e, color = e.logos.color, fmt = color?.format.toUpperCase(), round = e.logos.round
    // It opens with the name people search for and the legal one (search shows the first 160 letters).
    const what = e.type === "wallet" ? t("an e-wallet", "ví điện tử") : e.type === "finance" ? t("a finance company", "công ty tài chính") : t("a bank", "ngân hàng")
    const first = round
      ? t(`${e.name} (${e.fullName}), ${what} on the VietQR list: its logo as a wordmark and a round icon, SVG and PNG.`, `Logo ${e.name} – ${e.fullName}, ${what} trong danh sách VietQR: logo ngang và logo tròn, SVG và PNG.`)
      : t(`${e.name} (${e.fullName}), ${what} on the VietQR list: its logo as SVG and PNG.`, `Logo ${e.name} – ${e.fullName}, ${what} trong danh sách VietQR: logo dạng SVG và PNG.`)
    const bin = t(`It is one of the ${banks.length} banks and e-wallets in vnlogos, NAPAS BIN ${e.bin}.`, `Đây là một trong ${banks.length} ngân hàng và ví có trong vnlogos, mã BIN NAPAS ${e.bin}.`)
    const file = !color ? t("There is no logo file for it yet; the package prints the name instead.", "Chưa có file logo; gói npm sẽ in tên ngân hàng thay vào.")
      : e.oneColour ? t(`Its wordmark comes as ${fmt} and draws in any one colour, ready to copy, download, or add to a React app as a component.`, `Logo chữ có dạng ${fmt} và vẽ được bằng một màu bất kỳ, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.`)
      : t(`Its wordmark comes as ${fmt}, ready to copy, download, or add to a React app as a component.`, `Logo chữ có dạng ${fmt}, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.`)
    const icon = !round ? "" : " " + t(`Its round icon is a ${round.width} px SVG, for app lists, avatars and bank pickers.`, `Logo tròn ${round.width} px dạng SVG, hợp cho danh sách app, avatar và ô chọn ngân hàng.`)
    return `${first} ${bin} ${file}${icon}`
  }
  // It starts with the words people search with ("logo HUFLIT"), and says what the file is.
  const e = f.e, short = acronym(e), vector = isVector(f)
  const name = short ? `${short} (${e.name})` : e.name
  const cat = catName(lang, e.category).toLowerCase()
  // A letter tile is not the company's logo, and the page does not call it one.
  if (monograms.has(e.id)) return VI
    ? `${e.name}, nhóm ${cat}: ô chữ viết tắt trên màu thương hiệu. vnlogos chưa tìm được logo của công ty này ở dạng có thể vẽ lại.`
    : tr(lang, `${e.name}, under ${cat}: a letter tile, its initials on its colour. vnlogos has not yet found this company's logo in a form it can redraw.`)
  const tile = VI ? "" : short
    ? tr(lang, `The ${short} logo (${e.name}), under ${cat}`)
    : tr(lang, `The ${e.name} logo, under ${cat}`)
  const lede = VI
    ? `Logo ${name}, nhóm ${cat}: tile vuông ${e.logo.width} px trên màu thương hiệu${vector ? ", có bản SVG vector" : ""}, sẵn sàng để chép, tải về, hoặc thêm vào app React dạng component.`
    : vector ? tr(lang, `${tile}: a ${e.logo.width} px square tile on the brand colour, with an SVG vector, ready to copy, download, or add to a React app as a component.`)
    : tr(lang, `${tile}: a ${e.logo.width} px square tile on the brand colour, ready to copy, download, or add to a React app as a component.`)
  const cut = !cuts(f) ? "" : t(" Take the background out on this page for a PNG with a clear ground.", " Tách nền ngay trên trang để lấy PNG nền trong.")
  return lede + cut
}

export const Route = createFileRoute("/{-$lang}/logo/$id")({
  loader: ({ params }) => {
    const f = find(params.id)
    if (!f) throw notFound()
    return { kind: f.kind }
  },
  head: ({ params }) => {
    const lang: Lang = toLang(params.lang)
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
    const round = f.kind === "bank" && f.e.logos.round
    const base = f.kind === "brand" && monograms.has(f.e.id) ? t(`${lead} letter tile (${formats})`, `Ô chữ ${lead} (${formats})`)
      : !color ? t(`${lead} logo`, `Logo ${lead}`)
      : round ? t(`${lead} logo vector, round icon (${formats})`, `Logo ${lead} vector, logo tròn (${formats})`)
      : vector ? t(`${lead} logo vector (${formats})`, `Logo ${lead} vector (${formats})`)
      : t(`${lead} logo (${formats})`, `Logo ${lead} (${formats})`)
    // Search results cut a title past about 65 letters: a long school name is written short, then without its
    // parent ("(ĐH Thái Nguyên)"), and only then left out (the heading and description still give it whole).
    const title = firstFit(`${base}${tail}${(base + tail).length > 50 ? "" : " · vnlogos"}`,
      ...(short ? [`${base} – ${shortName(f.e.name)}`, `${base} – ${shortName(f.e.name, true)}`, base] : []))
    const image = color ? `logos/${color.file}` : undefined
    // A bank wordmark in SVG shares as its card; brand tiles and PNG wordmarks share as they are.
    const card = f.kind === "bank" && color?.format === "svg" ? ogCard("bank", f.e.id) : image
    const group = f.kind === "bank" ? "Banks" : f.e.category
    const crumbs = breadcrumbLd(lang, [[catName(lang, group), catHref(group)], [f.e.name, path]])
    if (f.kind === "bank") {
      // The bank itself, so search ties the pictures to it: its names (the legal one, the codes) and its homepage.
      const e = f.e, org = `${pageUrl(lang, path)}#bank`
      const about = { "@type": e.type ? "FinancialService" : "BankOrCreditUnion", "@id": org, name: e.name, alternateName: [e.fullName, ...e.aliases], ...(e.website && { url: e.website, sameAs: [e.website] }),
        ...(e.logos.round && { logo: `${SITE}logos/${e.logos.round.file}` }) }
      const pics = [
        ...(image ? [{ ...imageLd({ lang, path, name: t(`${e.name} logo`, `Logo ${e.name}`), description, image: svgSrc("bank", e) ?? image }), about: { "@id": org } }] : []),
        ...(e.logos.round ? [{ ...imageLd({ lang, path, name: t(`${e.name} round icon`, `Logo tròn ${e.name}`), description, image: `logos/${e.logos.round.file}` }), about: { "@id": org } }] : []),
      ]
      return seo({ lang, path, title, description, image: card, ld: { "@graph": [about, ...pics, crumbs] } })
    }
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
/** What the page shows: the file as it comes, its round icon (banks), the cut-out, or one colour. */
type V = "color" | "round" | "cut" | "mono"

/** A brand tile in a circle, like the banks' round icons: the mark is scaled and centred on its own ground,
 *  or the emblem alone where the name beside it would be tiny (scripts/brand-round.mjs). */
const FITS = brandRound as unknown as Record<string, RoundFit | undefined>
function RoundTile({ id, src, alt, className }: { id: string; src: string; alt: string; className?: string }) {
  const fit = FITS[id]
  return (
    <span className={cn("block overflow-hidden rounded-full", className)} style={fit && { background: fit[0] }}>
      <img src={src} alt={alt} className="block size-full" style={fit && {
        transform: `translate(${fit[2] * 100}%, ${fit[3] * 100}%) scale(${fit[1]})`,
        clipPath: fit[4] && `inset(${fit[4][1] * 100}% ${(1 - fit[4][2]) * 100}% ${(1 - fit[4][3]) * 100}% ${fit[4][0] * 100}%)`,
      }} />
    </span>
  )
}
function BrandBankPage({ f }: { f: Exclude<Found, { kind: "dish" }> }) {
  const t = useT()
  const lang = useLang()
  const { kind, e } = f
  const bank = kind === "bank" ? f.e : null
  const brand = kind === "brand" ? f.e : null
  const name = componentName(e.id)
  const color = bank ? bank.logos.color : brand!.logo
  const mono = bank ? bank.logos.mono : undefined
  const roundFile = bank ? bank.logos.round : undefined
  const files = ([color && [brand ? t("Tile", "Tile") : t("Colour", "Màu"), color], mono && [t("Mask", "Mask"), mono], roundFile && [t("Round", "Tròn"), roundFile]].filter(Boolean)) as [string, NonNullable<typeof color>][]
  const group = bank ? "Banks" : brand!.category
  const host = bank ? new URL(bank.cardsUrl).host.replace(/^www\./, "") : ""
  const desc = descOf(lang, f)
  const brandBg = brand ? brand.background : bank!.color

  const [variant, setVariant] = useState<V>("color")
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
  const svgNow = variant === "round" && roundFile ? `logos/${roundFile.file}` : variant === "mono" ? svgMono || svg : svg
  const fileNow = variant === "round" && roundFile ? roundFile : color
  // An emblem much enlarged for its circle comes from the vector; the rest from the tile itself.
  const enlarged = brand ? (FITS[e.id]?.[1] ?? 1) > 1.5 : false
  const roundFrom = `/${enlarged && svg ? svg : `logos/${color?.file}`}`
  // A brand's round SVG is made here from its tile, so what is copied and saved is the circle on show.
  const circle = Boolean(brand && svg && variant === "round")
  const shape = (s: string) => (circle ? roundSvg(s, e.id, FITS[e.id]) : s)
  const svgText = () => fileText(`/${svgNow}`).then(shape)
  const svgName = svgNow && (circle ? `${e.id}-round.svg` : svgNow.split("/").pop()!)
  const saveCircle = circle ? (ev: React.MouseEvent) => {
    ev.preventDefault()
    svgText().then((s) => saveFile(new Blob([s], { type: "image/svg+xml" }), `${e.id}-round.svg`, ["download", e.id]))
      .catch(() => toast.error(t("Couldn't make the round SVG. The tile is still here to download.", "Không tạo được SVG tròn. Bạn vẫn tải được tile.")))
  } : undefined
  const fileSource = useFileText(svgNow)
  const text = fileSource && shape(fileSource)
  const copyNow = () => svgNow && copySvg(t, e.name, svgText(), e.id)
  // SVG downloads for the files that only ship as PNG; a shipped SVG is already in `files`.
  const svgDownloads = ([
    svg && color && color.format !== "svg" && [brand ? t("Tile", "Tile") : t("Colour", "Màu"), svg],
    svgMono && mono?.format !== "svg" && [t("Mask", "Mask"), svgMono],
  ].filter(Boolean)) as [string, string][]

  const cutTab: ["cut", string][] = canCut ? [["cut", t("Transparent", "Trong suốt")]] : []
  const roundTab: ["round", string][] = roundFile || brand ? [["round", t("Round", "Tròn")]] : []
  const variants: [V, string][] = brand
    ? [["color", t("Default", "Mặc định")], ...roundTab, ...cutTab, ["mono", t("Mono", "Một màu")]]
    : color ? [["color", t("Default", "Mặc định")], ...roundTab, ...cutTab, ...(bank!.oneColour ? [["mono", t("Mono", "Một màu")] as ["mono", string]] : [])] : []

  const siteLink = (url: string) => <a href={url} rel="noopener" target="_blank" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{siteLabel(url)} <ArrowUpRightIcon className="size-[13px]" /></a>
  const websiteFact: [ReactNode, ReactNode][] = [
    ...(e.verified?.guidelines ? [[t("Brand guidelines", "Hướng dẫn thương hiệu"), siteLink(e.verified.guidelines)] as [ReactNode, ReactNode]] : []),
  ]
  const usage = brand
    ? `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={40} />\n<${name} size={24} radius={6} />`
    : `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} height={24} />${bank!.oneColour ? `\n<${name} variant="mono" tint="#ffffff" />` : ""}`
  const pkgUse = brand
    ? `import { getBrand } from "vnlogos";\nimport { BrandTile } from "vnlogos/react";\nimport { brand${name.replace(/^Logo|Logo$/g, "")} } from "vnlogos/inline";\n\ngetBrand("${e.id}");\n<BrandTile brand="${e.id}" size={44} />`
    : `import { getBank } from "vnlogos";\nimport { BankLogo } from "vnlogos/react";\nimport logo from "vnlogos/${color ? color.file : `banks/${e.id}.png`}";\n\ngetBank("${e.id}");\n<BankLogo bank="${e.id}" height={24} />${roundFile ? `\n<BankLogo bank="${e.id}" variant="round" height={40} />` : ""}`
  const html = color ? `<img src="${CDN}/logos/${color.file}"\n     ${brand ? 'width="44" height="44"' : 'height="24"'} alt="${e.name}">` : ""

  // Around it: its ecosystem first (Masan's companies and brands, data/groups.json), then the same
  // company (Vinamilk's other brands), then its category; banks, other banks.
  const eco = groupsOf(e.id).at(0)
  const ecoIds = eco ? groupIds(eco).filter((id) => id !== e.id) : []
  const sameCo = brand ? brands.filter((b) => b.id !== e.id && sameCompany(brand, b) && !ecoIds.includes(b.id)) : []
  const near: Entry[] = bank
    ? banks.filter((b) => b.id !== e.id && b.logos.color).slice(0, 12).map((b) => ({ kind: "bank", e: b }))
    : brands.filter((b) => b.category === brand!.category && b.id !== e.id && !sameCo.includes(b) && !ecoIds.includes(b.id)).slice(0, 12).map((b) => ({ kind: "brand", e: b }))
  const tab = brand?.global ? TAB_PATH.global : TAB_PATH.vn
  const tabLabel = brand?.global ? t("Global brands", "Thương hiệu quốc tế") : t("Vietnamese brands", "Thương hiệu Việt Nam")
  const groupHref = `${tab}?cat=${catSlug(group)}`

  // A PNG at a fixed size: from the cut-out when that is shown, else the SVG, else the file.
  const pngFrom = showCut ? showCut.url : svgNow && variant !== "mono" ? `/${svgNow}` : color ? `/logos/${color.file}` : null
  const savePngAt = (n: number) => pngFrom && savePng({ src: pngFrom }, `${e.id}${showCut ? "-transparent" : variant === "round" ? "-round" : ""}-${n}.png`, n, e.id, variant === "round" && !roundFile && (FITS[e.id] ?? true))

  const thumb = (v: V) => !color ? null : v === "round" && brand
    ? <RoundTile id={e.id} src={enlarged ? roundFrom : `/thumbs/brands/${e.id}.png`} alt="" className="size-[46px]" />
    : v === "round" && roundFile
    ? <img src={`/logos/${roundFile.file}`} alt="" width={46} height={46} className="size-[46px] rounded-full" />
    : brand
    ? <img src={`/thumbs/brands/${e.id}.png`} alt="" width={46} height={46} className={cn("size-[46px] rounded-[11px]", v === "mono" && "grayscale")} />
    : v === "mono" && bank!.oneColour
      ? <span className="mask-art block h-5 w-[64px] text-foreground" style={{ ...maskVar(`/logos/${(mono || color).file}`) }} />
      : <img src={`/logos/${color.file}`} alt="" className="max-h-5 w-auto max-w-[64px]" />
  const variantArt = (v: V) => (
    <span className={cn("grid size-full place-items-center", v === "cut" ? "lg-canvas" : "bg-white")} data-bg={v === "cut" ? "grid" : undefined}>
      {v === "cut" && cutNow && !cutNow.none ? <img src={cutNow.url} alt="" className="max-h-[46px] max-w-[64px]" /> : thumb(v)}
    </span>
  )

  const art = !color
    ? <span className="lg-none">{e.name}</span>
    : variant === "round" && brand
      ? <RoundTile key="round" id={e.id} src={roundFrom} alt={t(`${e.name} round icon`, `Logo tròn ${e.name}`)} className="lg-sq lg-round lgx-in" />
    : variant === "round" && roundFile
      ? <img key="round" className="lg-sq lg-round lgx-in" src={`/logos/${roundFile.file}`} alt={t(`${e.name} round icon`, `Logo tròn ${e.name}`)} width={190} height={190} />
    : brand
      ? showCut
        ? <img key="cut" className="lg-cut lgx-in" src={showCut.url} alt={t(`${e.name} logo without its background`, `Logo ${e.name} đã tách nền`)} width={230} height={230} />
        : <img key={variant} className={cn("lg-sq lgx-in", variant === "mono" && "is-mono", variant === "cut" && !cutNow && "is-busy")} src={`/logos/${color.file}`} alt={t(`${e.name} logo`, `Logo ${e.name}`)} width={190} height={190} />
      : <>
          <img key={showCut ? "cut" : "wm"} className={cn("lg-wm lgx-in", showCut && "is-cut", variant === "cut" && !cutNow && "is-busy")} src={showCut ? showCut.url : `/logos/${color.file}`}
            alt={showCut ? t(`${e.name} logo without its background`, `Logo ${e.name} đã tách nền`) : t(`${e.name} logo`, `Logo ${e.name}`)} width={color.width} height={color.height} />
          {bank!.oneColour && <span className="lg-wm-mask mask-art" aria-hidden="true" style={{ ...maskVar(`/logos/${(mono || color).file}`), aspectRatio: `${color.width} / ${color.height}` }} />}
        </>

  const linkRows: [ReactNode, ReactNode][] = [
    ...websiteFact,
    ...(bank ? [[t("Credit cards", "Thẻ tín dụng"), <a href={bank.cardsUrl} rel="noopener" className="inline-flex items-center gap-[5px] hover:underline hover:underline-offset-3">{host} <ArrowUpRightIcon className="size-[13px]" /></a>] as [ReactNode, ReactNode]] : []),
  ]
  const infoRows: [ReactNode, ReactNode][] = [
    [t("Category", "Danh mục"), <Mini to={groupHref}>{catName(lang, group)}</Mini>],
    ...(eco ? [[t("Ecosystem", "Hệ sinh thái"), <Mini to={ecoHref(eco)}>{eco.name}</Mini>] as [ReactNode, ReactNode]] : []),
    [t("License", "Giấy phép"), <SiteLink to="legal/" className="hover:underline hover:underline-offset-3">{t("Trademark", "Nhãn hiệu")}</SiteLink>],
    [t("Variants", "Biến thể"), String(variants.length || 0)],
    ...(bank ? [[t("One colour", "Một màu"), bank.oneColour ? t("Yes, as a CSS mask", "Có, qua CSS mask") : t("No", "Không")] as [ReactNode, ReactNode]] : []),
    ...(roundFile ? [[t("Round icon", "Logo tròn"), `SVG · ${roundFile.width} × ${roundFile.height}`] as [ReactNode, ReactNode]] : []),
    ...(bank ? [[t("NAPAS BIN", "Mã BIN NAPAS"), <code className="text-[12.5px]">{bank.bin}</code>] as [ReactNode, ReactNode]] : []),
  ]

  return (
    <DetailShell
      back={[[tabLabel, tab], [catName(lang, group), groupHref]]}
      title={e.name} desc={desc} website={e.website}
      meta={<>
        {eco ? <FamilyChip group={eco} current={e.id} /> : <>
          <MetaId>{e.id}</MetaId>
          <MetaChip to={groupHref}>{catName(lang, group)}</MetaChip>
        </>}
        {e.verified && <VerifiedMark name={e.name} verified={e.verified} />}
      </>}
      actions={color && <>
        {svgNow && !showCut && (
          <Button variant="outline" className="h-10 gap-2 px-3.5" onClick={copyNow}><CopyIcon />{t("Copy SVG", "Chép SVG")}</Button>
        )}
        {showCut ? (
          <Button className="h-10 gap-2 px-4" onClick={saveCut}><DownloadIcon />{t("Download PNG", "Tải PNG")}</Button>
        ) : (
          <Button asChild className="h-10 gap-2 px-4">
            <a href={`/${svgNow ?? `logos/${color.file}`}`} download={svgName ?? color.file.split("/").pop()} onClick={saveCircle ?? (() => count("download", e.id))}>
              <DownloadIcon />{t(`Download ${svgNow ? "SVG" : color.format.toUpperCase()}`, `Tải ${svgNow ? "SVG" : color.format.toUpperCase()}`)}
            </a>
          </Button>
        )}
      </>}
      stage={
        <Stage id={e.id} brand={brandBg} hex={brandBg} bg={bg} setBg={setBg} brandLabel={t("Brand colour background", "Nền màu thương hiệu")}
          className={cn(bank && variant === "mono" && "is-mono")}
          tools={color && <CanvasTools name={e.name} id={e.id} svg={svg && !showCut ? svgText : null} cdnFile={fileNow!.file}
            download={showCut ? showCut.url : `/logos/${fileNow!.file}`} downloadName={showCut ? cutName : undefined} onDownload={saveCircle} />}>
          {art}
        </Stage>
      }
      side={<>
        <Panel pad={false}><Rows rows={infoRows} /></Panel>
        {linkRows.length > 0 && <Panel pad={false}><Rows rows={linkRows} /></Panel>}
        <SideCta title={t("Missing a variant?", "Thiếu một phiên bản?")} text={t("Ask for a file and it goes into the next batch.", "Gửi yêu cầu, mình xếp vào đợt gần nhất.")} link={t("Request it", "Gửi yêu cầu")} to="request/" />
        <ReportLogo id={e.id} name={e.name} />
        {CLAIM.open && !e.verified && claimDomains(e).length > 0 && (
          <p className="px-1 text-[13px] text-muted-foreground">
            {t(`Is this your ${bank ? "bank" : "brand"}?`, `Đây là ${bank ? "ngân hàng" : "thương hiệu"} của bạn?`)}{" "}
            <a href={href(lang, `claim/#brand=${e.id}`)} className="text-foreground underline underline-offset-3 hover:text-gold">{t("Claim this page", "Nhận trang này")}</a>
          </p>
        )}
      </>}>
        {variants.length > 0 && (
          <Panel className="lgx-reveal" title={t("Variants", "Biến thể")} aside={
            showCut && showCut.inner > 0.002 ? (
              <Seg label={t("Background closed in by the logo", "Nền nằm trong logo")} value={inside} onChange={setInside}
                options={[["auto", t("Auto", "Tự động")], ["all", t("Clear inside", "Xoá bên trong")], ["outer", t("Keep inside", "Giữ bên trong")]]} />
            ) : variant === "cut" && cutNow?.none ? <span className="text-[12px] text-muted-foreground">{t("Edge to edge: nothing to take out.", "Hình tràn viền: không có nền để tách.")}</span> : null
          }>
            <VariantPicker label={t("Variant", "Phiên bản")} value={variant} onChange={setVariant}
              variants={variants.map(([k, label]) => ({ key: k, label, art: variantArt(k) }))} />
          </Panel>
        )}

        {color ? <>
          <HowToUse add={`add ${e.id}`} cdn={`${CDN}/logos/${color.file}`} />
          <AdSlot key={e.id} place="logo" className="my-4" />
          <div className="lgx-reveal grid min-w-0 gap-3 xl:grid-cols-2">
            <CodeTabs className="flex min-h-[260px] min-w-0 flex-col [&>pre]:flex-1 [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]" panes={[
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
            ]} />
            {svgNow ? <SvgSource id={e.id} src={svgNow} name={svgName ?? undefined} text={text} onCopy={copyNow} onDownload={saveCircle} /> : null}
          </div>

          <Panel className="lgx-reveal" title={t("Export PNG", "Xuất PNG")} aside={<span className="text-[12px] text-muted-foreground">{showCut ? t("Transparent", "Trong suốt") : variants.find(([k]) => k === variant)?.[1]}</span>}>
            <PngExport round={(Boolean(brand) || variant === "round") && !showCut} onSave={savePngAt}
              preview={showCut ? <img src={showCut.url} alt="" className="size-full object-contain" /> : variant === "round" && brand
                ? <RoundTile id={e.id} src={roundFrom} alt="" className="size-full" />
                : variant === "round" && roundFile
                ? <img src={`/logos/${roundFile.file}`} alt="" className="size-full rounded-full" />
                : brand
                ? <img src={`/thumbs/brands/${e.id}.png`} alt="" className={cn("size-full", variant === "mono" && "grayscale")} />
                : <img src={`/logos/${color.file}`} alt="" className="size-full object-contain" />} />
            <FileRow id={e.id} files={[...files.map(([v, x]) => ({ label: `${v} ${x.format.toUpperCase()}`, src: `logos/${x.file}` })), ...svgDownloads.map(([v, src]) => ({ label: `${v} SVG`, src }))]}
              extra={canCut && <Button variant="outline" className="h-8 gap-1.5 px-2.5 text-[12.5px]" onClick={saveCut}><DownloadIcon className="size-3.5" />{t("Transparent PNG", "PNG trong suốt")}</Button>} />
          </Panel>
        </> : (
          <Panel title={t("No file yet", "Chưa có file")}>
            <p className="mb-3 text-[14px] text-muted-foreground">{t("The package components print the name until one is added.", "Component trong gói sẽ in tên cho tới khi có file.")}</p>
            <Button asChild><a href={`${REPO}/issues/new?template=add-logo.yml`}>{t("Send an official file", "Gửi file chính thức")}</a></Button>
          </Panel>
        )}

        {eco && <Near title={t(`${eco.name} ecosystem`, `Hệ sinh thái ${eco.name}`)} more={t("See the ecosystem", "Xem hệ sinh thái")} to={ecoHref(eco)} list={ecoIds.slice(0, 12).map(memberOf)} />}
        <Near title={t("From the same company", "Cùng công ty")} more={catName(lang, group)} to={groupHref} list={sameCo.slice(0, 12).map((b): Entry => ({ kind: "brand", e: b }))} />
        <Near title={bank ? t("Other banks", "Ngân hàng khác") : t(`More in ${catName(lang, group)}`, `Thêm trong ${catName(lang, group)}`)} more={t("See all", "Xem tất cả")} to={groupHref} list={near} />
        <AdSlot key={`${e.id}-bottom`} place="bottom" className="my-4" />
        <AboutPanel title={t(`About the ${e.name} logo`, `Về logo ${e.name}`)} use={useLine(t, e.id)} note={t(
          <>{e.name} and its logo are trademarks of their owner. vnlogos is not affiliated with or endorsed by {e.name}; the logo is here to identify {bank ? "the bank" : "the brand"}. Follow the owner's brand guidelines. Own this brand and want it changed or removed? <a href={`${REPO}/issues/new?template=removal.yml`}>Tell us</a>.</>,
          <>{e.name} và logo của nó là nhãn hiệu của chủ sở hữu. vnlogos không liên kết với và không được {e.name} bảo trợ; logo ở đây để nhận ra {bank ? "ngân hàng" : "thương hiệu"}. Hãy theo hướng dẫn thương hiệu của chủ sở hữu. Bạn là chủ thương hiệu và muốn sửa hoặc gỡ? <a href={`${REPO}/issues/new?template=removal.yml`}>Báo cho chúng tôi</a>.</>,
        )} />
    </DetailShell>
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

  const usage = `import { ${name} } from "@/components/logos/${e.id}";\n\n<${name} size={48} tile />\n<${name} variant="seal" size={96} />`
  const pkgUse = `import { getDish } from "vnlogos";\nimport { DishLogo } from "vnlogos/react";\nimport icon from "vnlogos/${ic.file}";\n\ngetDish("${e.id}");\n<DishLogo dish="${e.id}" size={48} />`
  const html = `<img src="${CDN}/logos/${ic.file}"\n     width="48" height="48" alt="${e.name}">`
  const related = dishes.filter((d) => d.region === e.region && d.id !== e.id)

  const dishesHref = catHref("Dishes")
  const variants: [("icon" | "seal"), string][] = [["icon", t("Icon", "Icon")], ["seal", t("Seal", "Con dấu")]]
  const infoRows: [ReactNode, ReactNode][] = [
    [t("English", "Tiếng Anh"), <span lang="en">{e.english}</span>],
    [t("Region", "Vùng"), <Mini to={dishesHref}>{REGION(lang)[e.region]}</Mini>],
    [t("Place", "Nơi"), <Mini lang="vi">{e.place}</Mini>],
    [t("License", "Giấy phép"), <SiteLink to="license/" className="hover:underline hover:underline-offset-3">MIT</SiteLink>],
    [t("Variants", "Biến thể"), "2"],
  ]
  const savePngAt = (n: number) => savePng({ src: `/${src}` }, `${e.id}${variant === "seal" ? "-seal" : ""}-${n}.png`, n, e.id)
  const near: Entry[] = related.slice(0, 12).map((d) => ({ kind: "dish", e: d }))

  return (
    <DetailShell
      back={[[catName(lang, "Dishes"), dishesHref], [REGION(lang)[e.region], dishesHref]]}
      title={e.name} titleLang="vi" desc={desc}
      meta={<><MetaId>{e.id}</MetaId><MetaChip to={dishesHref}>{REGION(lang)[e.region]}</MetaChip></>}
      actions={<>
        <Button variant="outline" className="h-10 gap-2 px-3.5" onClick={copyNow}><CopyIcon />{t("Copy SVG", "Chép SVG")}</Button>
        <Button asChild className="h-10 gap-2 px-4">
          <a href={`/${src}`} download={src.split("/").pop()} onClick={() => count("download", e.id)}><DownloadIcon />{t("Download SVG", "Tải SVG")}</a>
        </Button>
      </>}
      stage={
        <Stage id={e.id} brand={e.background} hex={e.background} bg={bg} setBg={setBg} brandLabel={t("Tile colour background", "Nền màu tile")}
          tools={<CanvasTools name={e.name} id={e.id} svg={() => fileText(`/${src}`)} cdnFile={variant === "seal" ? seal.file : ic.file} download={`/${src}`} />}>
          <img key={variant} className="lg-dish lgx-in" src={`/${src}`} alt={e.name} width={240} height={240} />
        </Stage>
      }
      side={<>
        <Panel pad={false}><Rows rows={infoRows} /></Panel>
        <SideCta title={t("Missing a dish?", "Thiếu món?")} text={t("Ask for one and we will draw it.", "Yêu cầu một món, chúng tôi sẽ vẽ.")} link={t("Request a dish", "Gửi yêu cầu")} to="request/?kind=icon" />
      </>}>
      <Panel className="lgx-reveal" title={t("Variants", "Biến thể")}>
        <VariantPicker label={t("Variant", "Phiên bản")} value={variant} onChange={setVariant}
          variants={variants.map(([k, label]) => ({ key: k, label, art: <span className="grid size-full place-items-center bg-white"><img src={`/logos/${k === "seal" ? seal.file : ic.file}`} alt="" className="size-[46px]" /></span> }))} />
      </Panel>
      <HowToUse add={`add ${e.id}`} cdn={`${CDN}/logos/${ic.file}`} />
      <AdSlot key={e.id} place="logo" className="my-4" />
      <div className="lgx-reveal grid min-w-0 gap-3 xl:grid-cols-2">
        <CodeTabs className="flex min-h-[260px] min-w-0 flex-col [&>pre]:flex-1 [&>pre]:whitespace-pre-wrap [&>pre]:[overflow-wrap:anywhere]" panes={[
          { tab: "React", code: usage },
          ...frameworkPanes(t, { add: e.id, name, own: [[["size", 48], ["tile", true]], [["variant", "seal"], ["size", 96]]], pkg: ["DishLogo", [[["dish", e.id], ["size", 48]]]] }),
          ...nativePanes(t, { view: "DishLogo", id: e.id, version: VERSION, uses: [[["size", "dp", 48], ["tile", "bool", true]], [["size", "dp", 96], ["variant", "variant", "DishLogoVariant.Seal"]]] }),
          { tab: "shadcn", code: `npx shadcn@latest add ${SHADCN}/${e.id}`, plain: true, note: <Note html={t(`Written to your components folder, so the import is <code>@/components/${e.id}</code>.`, `Được ghi vào thư mục components của bạn, nên đường import là <code>@/components/${e.id}</code>.`)} /> },
          { tab: t("Package", "Gói npm"), code: pkgUse },
          { tab: "HTML", code: html },
        ]} />
        <SvgSource id={e.id} src={src} text={text} onCopy={copyNow} />
      </div>
      <Panel className="lgx-reveal" title={t("Export PNG", "Xuất PNG")} aside={<span className="text-[12px] text-muted-foreground">{variants.find(([k]) => k === variant)?.[1]}</span>}>
        <PngExport onSave={savePngAt} preview={<img src={`/${src}`} alt="" className="size-full object-contain" />} />
        <FileRow id={e.id} files={[{ label: t("Icon SVG", "Icon SVG"), src: `logos/${ic.file}` }, { label: `${t("Seal", "Con dấu")} SVG`, src: `logos/${seal.file}` }]} />
      </Panel>
      <Near title={t(`More dishes from ${REGION_LONG(lang)[e.region]}`, `Thêm món ${REGION_LONG(lang)[e.region]}`)} more={t("All dishes", "Mọi món")} to={dishesHref} list={near} />
      <AdSlot key={`${e.id}-bottom`} place="bottom" className="my-4" />
      <AboutPanel title={t(`About the ${e.name} icon`, `Về icon ${e.name}`)} use={useLine(t, e.id)}
        note={t("The dish drawings are original artwork made for vnlogos and are MIT licensed with the code.", "Hình món ăn là tranh vẽ riêng cho vnlogos và theo giấy phép MIT cùng mã nguồn.")} />
    </DetailShell>
  )
}
