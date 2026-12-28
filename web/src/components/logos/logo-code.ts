// What the logo dialog (./logo-modal.tsx) says about a logo: its versions, the code of each tab for
// the version and size picked, and the file behind that version. The code is the site's own, the
// same a logo page shows: the component `npx vnlogos add` writes, the Vue and Svelte panes of
// components/logo/frameworks.tsx, the package's file on the CDN.
import { frameworkPanes } from "@/components/logo/frameworks"
import { ADD, RUN, type Pm } from "@/components/site/code"
import brandRound from "@/content/brand-round.json"
import type { RoundFit } from "@/lib/cutout"
import { CDN, componentName, svgSrc, wordmarkOf } from "@/lib/data"
import { flagFile, type FlagVariant } from "@/lib/flag-file"
import type { T } from "@/lib/i18n"
import { techFile, techUrl } from "@/lib/tech-file"
import type { ModalEntry } from "./modal-store"

/** How a brand tile sits in a circle (scripts/brand-round.mjs), as on its page. */
export const FITS = brandRound as unknown as Record<string, RoundFit | undefined>

/**
 * A version of a logo. Brands: the tile ("icon"), the wordmark or a circle. Banks: the round icon, the wordmark,
 * the wordmark in one colour. Tech: in colour, one colour, for dark grounds. Dishes: the drawing,
 * the drawing on its colour ("tile"), the seal. Flags: 4:3, square, a circle.
 */
export type V = "icon" | "round" | "word" | "mono" | "dark" | "tile" | "seal" | "square"
export type CodeTab = "react" | "vue" | "svelte" | "html" | "svg" | "cli"
export const SIZES = [24, 32, 40, 48, 64]
/** The size a dialog opens at: what each kind is mostly used at. */
export const START: Record<ModalEntry["kind"], number> = { brand: 40, bank: 40, tech: 32, dish: 48, flag: 32 }

export function variantsOf(entry: ModalEntry, t: T): [V, string][] {
  if (entry.kind === "brand") return [["icon", t("Default", "Mặc định")], ...(entry.e.wordmark ? [["word", t("Wordmark", "Logo chữ")] as [V, string]] : []), ["round", t("Round", "Tròn")]]
  if (entry.kind === "dish") return [["icon", t("Icon", "Icon")], ["tile", t("Tile", "Tile")], ["seal", t("Seal", "Con dấu")]]
  if (entry.kind === "flag") return [["icon", "4:3"], ["square", t("Square", "Vuông")], ["round", t("Round", "Tròn")]]
  if (entry.kind === "tech") {
    return [["icon", t("Default", "Mặc định")], ...(entry.e.mono ? [["mono", t("Mono", "Một màu")] as [V, string]] : []), ...(entry.e.dark ? [["dark", t("Dark", "Nền tối")] as [V, string]] : [])]
  }
  const { logos, oneColour } = entry.e
  return [
    ...(logos.round ? [["round", t("Round icon", "Logo tròn")] as [V, string]] : []),
    ...(logos.color ? [["word", t("Wordmark", "Logo chữ")] as [V, string]] : []),
    ...(logos.color && oneColour ? [["mono", t("Mono", "Một màu")] as [V, string]] : []),
  ]
}

/** The shape of a flag a version is. */
const shapeOf = (v: V): FlagVariant => (v === "square" || v === "round" ? v : "icon")

/** The id Copy and Download are counted under, as on the logo's page. */
export const countId = (entry: ModalEntry) => (entry.kind === "tech" ? `tech:${entry.e.id}` : entry.e.id)

type Panes = Parameters<typeof frameworkPanes>[1]
type Use = Panes["own"][number]
type Prop = Use[number]

/**
 * How the version is written: with the logo's own component (none for a bank's round icon, which
 * only the package draws) and with the package's.
 */
function uses(entry: ModalEntry, v: V, z: number): { own: Use | null; pkg: [string, Use] } {
  const id = entry.e.id
  if (entry.kind === "brand") {
    if (v === "word") return { own: [["variant", "wordmark"], ["size", z]], pkg: ["BrandLogo", [["brand", id], ["height", z]]] }
    const own: Use = [["size", z], ...(v === "round" ? [["radius", z / 2] as Prop] : [])]
    return { own, pkg: ["BrandTile", [["brand", id], ...own]] }
  }
  if (entry.kind === "bank") {
    if (v === "round") return { own: null, pkg: ["BankLogo", [["bank", id], ["variant", "round"], ["height", z]]] }
    const own: Use = [["height", z], ...(v === "mono" ? [["variant", "mono"] as Prop] : [])]
    return { own, pkg: ["BankLogo", [["bank", id], ...own]] }
  }
  if (entry.kind === "flag") {
    const own: Use = [["height", z], ...(v === "icon" ? [] : [["variant", v] as Prop])]
    return { own, pkg: ["FlagIcon", [["flag", entry.e.code], ...own]] }
  }
  if (entry.kind === "tech") {
    const own: Use = [["size", z], ...(v === "icon" ? [] : [["variant", v] as Prop])]
    return { own, pkg: ["TechLogo", [["tech", id], ...own]] }
  }
  const own: Use = v === "seal" ? [["variant", "seal"], ["size", z]] : [["size", z], ...(v === "tile" ? [["tile", true] as Prop] : [])]
  return { own, pkg: ["DishLogo", [["dish", id], ...own]] }
}

const jsx = ([k, x]: Prop) => (x === true ? k : typeof x === "number" ? `${k}={${x}}` : `${k}="${x}"`)
const vue = ([k, x]: Prop) => (x === true ? k : typeof x === "number" ? `:${k}="${x}"` : `${k}="${x}"`)
const tag = (name: string, use: Use, prop: (p: Prop) => string) => `<${[name, ...use.map(prop)].join(" ")} />`

/** The package's file of a version, under logos/: what the CDN and `npx vnlogos copy` serve. */
function packageFile(entry: ModalEntry, v: V): string | null {
  if (entry.kind === "brand") return (v === "word" ? wordmarkOf(entry.e) : null)?.file ?? entry.e.logo.file
  if (entry.kind === "tech") return techFile(entry.e, v === "mono" || v === "dark" ? v : "icon").replace(/^\/logos\//, "")
  if (entry.kind === "dish") return (v === "seal" ? entry.e.logos.seal : entry.e.logos.icon).file
  if (entry.kind === "flag") return flagFile(entry.e, shapeOf(v)).replace(/^\/logos\//, "")
  return (v === "round" ? entry.e.logos.round : entry.e.logos.color)?.file ?? null
}

/** The code of a tab ("svg" has none: the dialog shows the file itself). `dark`: the stage is dark, so a one-colour mark is drawn white. */
export function codeFor(t: T, entry: ModalEntry, o: { tab: Exclude<CodeTab, "svg">; v: V; size: number; pm: Pm; dark: boolean }): string {
  const { e, kind } = entry, { v, size: z } = o
  const name = componentName(e.id, kind === "flag" ? kind : undefined), run = RUN[o.pm]
  const { own, pkg } = uses(entry, v, z)
  if (o.tab === "cli") {
    return own ? `${run} vnlogos add ${e.id}\n\n# ${t("colours, other names and links to the files", "xem màu, tên khác và link file")}\n${run} vnlogos info ${e.id}`
      : `${ADD[o.pm]} vnlogos\n${run} vnlogos copy public/logos --banks`
  }
  if (o.tab === "html") {
    const file = packageFile(entry, v)
    const wide = v === "word" || (kind === "bank" && v !== "round")
    const css = kind === "brand" && v === "round" ? "border-radius: 50%"
      : kind === "dish" && v === "tile" ? `background: ${entry.e.background}; border-radius: ${Math.round(z * 0.24)}px`
      : kind === "bank" && v === "mono" ? `filter: brightness(0)${o.dark ? " invert(1)" : ""}` : ""
    return `<img\n  src="${CDN}/logos/${file ?? `banks/${e.id}.png`}"\n  alt="${e.name}"\n  ${wide ? "" : `width="${kind === "flag" && v === "icon" ? Math.round((z * 4) / 3) : z}" `}height="${z}"${css ? `\n  style="${css}"` : ""}\n>`
  }
  if (!own) {
    // Only the package draws it: the same lines, without a component of its own.
    const [pkgName, use] = pkg
    if (o.tab === "react") return `// ${ADD[o.pm]} vnlogos\n// ${run} vnlogos copy public/logos --banks\nimport { ${pkgName} } from "vnlogos/react";\n\n${tag(pkgName, use, jsx)}`
    if (o.tab === "vue") return `<script setup>\nimport { ${pkgName} } from "vnlogos/vue";\n</script>\n\n<template>\n  ${tag(pkgName, use, vue)}\n</template>`
    return `<script>\n  import { ${pkgName} } from "vnlogos/svelte";\n</script>\n\n${tag(pkgName, use, jsx)}`
  }
  if (o.tab === "react") return `// ${run} vnlogos add ${e.id}\nimport { ${name} } from "@/components/logos/${e.id}";\n\n${tag(name, own, jsx)}`
  const panes = frameworkPanes(t, { add: e.id, name, own: [own], pkg: [pkg[0], [pkg[1]]] })
  return panes[o.tab === "vue" ? 0 : 1].code
}

/** The file a tab's code would sit in, shown over it. */
export const CAPTION: Record<Exclude<CodeTab, "svg" | "cli">, string> = { react: "page.tsx", vue: "App.vue", svelte: "+page.svelte", html: "index.html" }

/**
 * The SVG of a version, when there is one: where the site reads it (a site path with no leading
 * slash, or a full URL) and the name it saves under. `round`: a brand's circle is made from its
 * tile in the browser (roundSvg in lib/cutout.ts), as on its page.
 */
export function svgOf(entry: ModalEntry, v: V): { src: string; name: string; round?: true } | null {
  const id = entry.e.id
  if (entry.kind === "brand") {
    const word = v === "word" && wordmarkOf(entry.e)
    if (word) return { src: word.src, name: `${id}-wordmark.svg` }
    const src = svgSrc("brand", entry.e)
    return src ? (v === "round" ? { src, name: `${id}-round.svg`, round: true } : { src, name: `${id}.svg` }) : null
  }
  if (entry.kind === "tech") {
    const k = v === "mono" || v === "dark" ? v : "icon"
    return { src: techUrl(entry.e, k).replace(/^\//, ""), name: `${id}${k === "icon" ? "" : `-${k}`}.svg` }
  }
  if (entry.kind === "flag") { const src = flagFile(entry.e, shapeOf(v)).slice(1); return { src, name: src.split("/").pop()! } }
  const src = entry.kind === "dish" ? `logos/${(v === "seal" ? entry.e.logos.seal : entry.e.logos.icon).file}`
    : v === "round" ? entry.e.logos.round && `logos/${entry.e.logos.round.file}`
    : (v === "mono" && svgSrc("bank", entry.e, "mono")) || svgSrc("bank", entry.e)
  return src ? { src, name: src.split("/").pop()! } : null
}

/** The file Download saves when the version has no SVG: the package's own picture (a PNG). */
export function plainFile(entry: ModalEntry, v: V): { src: string; name: string; ext: string } | null {
  const file = packageFile(entry, v)
  if (!file) return null
  const name = file.split("/").pop()!
  return { src: `logos/${file}`, name, ext: name.split(".").pop()!.toUpperCase() }
}
