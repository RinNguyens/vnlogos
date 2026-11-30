// The Vue and Svelte tabs on a logo, dish or line icon page: the component `npx vnlogos add`
// writes in a Vue or Svelte project, next to the matching component from the package.
import type { Pane } from "@/components/site/code"
import { isTuned, rgba, type Tune } from "@/components/logo/svg"
import { Note } from "@/components/logo/parts"
import type { useT } from "@/lib/i18n"

/** A prop as written once and printed per framework: "gs25" → brand="gs25"; 40 → :size="40" or size={40}; true → tile. */
type Prop = [name: string, value: string | number | true]
type Use = Prop[]

const vueProp = ([k, v]: Prop) => (v === true ? k : typeof v === "number" ? `:${kebab(k)}="${v}"` : `${kebab(k)}="${v}"`)
const svelteProp = ([k, v]: Prop) => (v === true ? k : typeof v === "number" ? `${k}={${v}}` : `${k}="${v}"`)
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
const tag = (name: string, use: Use, prop: (p: Prop) => string) => `<${[name, ...use.map(prop)].join(" ")} />`

/** Line icon pages: the colour and shadow picked in Customise go on the first component, as a plain style. */
function tuned(use: Use, T?: Tune): Use {
  if (!T || !isTuned(T)) return use
  return [
    ...use.filter(([k]) => !(T.color && k === "color")),
    ...(T.color ? [["color", T.color] as Prop] : []),
    ...(T.shadow ? [["style", `filter: drop-shadow(${T.x}px ${T.y}px ${T.blur}px ${rgba(T.sc, T.opacity / 100)})`] as Prop] : []),
  ]
}

export function frameworkPanes(t: ReturnType<typeof useT>, o: {
  /** What follows `npx vnlogos add`, e.g. "gs25" or "bun-bo-hue --lines". */
  add: string
  /** The written component: "Gs25Logo". */
  name: string
  own: Use[]
  /** The package component and how to use it: ["BrandTile", [[["brand", "gs25"], ["size", 44]]]]. */
  pkg: [string, Use[]]
  tune?: Tune
}): Pane[] {
  const [pkgName, pkgUses] = o.pkg
  const own = o.own.map((u, i) => (i === 0 ? tuned(u, o.tune) : u))
  const vue = `<script setup>
import ${o.name} from "@/components/logos/${o.name}.vue";
import { ${pkgName} } from "vnlogos/vue";
</script>

<template>
${[...own.map((u) => tag(o.name, u, vueProp)), ...pkgUses.map((u) => tag(pkgName, u, vueProp))].map((l) => `  ${l}`).join("\n")}
</template>`
  const svelte = `<script>
  import ${o.name} from "$lib/components/logos/${o.name}.svelte";
  import { ${pkgName} } from "vnlogos/svelte";
</script>

${[...own.map((u) => tag(o.name, u, svelteProp)), ...pkgUses.map((u) => tag(pkgName, u, svelteProp))].join("\n")}`
  const note = (ext: string, where: string) => (
    <Note html={t(
      `<code>npx vnlogos add ${o.add}</code> writes <code>${o.name}.${ext}</code> in a ${where} project, file inside. <code>${pkgName}</code> loads it from your logos folder (<code>npx vnlogos copy</code>).`,
      `<code>npx vnlogos add ${o.add}</code> ghi file <code>${o.name}.${ext}</code> trong dự án ${where}, có sẵn file bên trong. <code>${pkgName}</code> nạp file từ thư mục logo của bạn (<code>npx vnlogos copy</code>).`,
    )} />
  )
  return [
    { tab: "Vue", code: vue, note: note("vue", "Vue") },
    { tab: "Svelte", code: svelte, note: note("svelte", "Svelte") },
  ]
}

// ---------- Swift and Kotlin ----------

/**
 * A native argument: a size in points/dp, a plain number, a flag, a variant
 * ("BankLogoVariant.Mono" → .mono in Swift) or a colour ("#A8541F").
 */
export type NativeArg = [name: string, kind: "dp" | "float" | "bool" | "variant" | "color", value: string | number | boolean]
type Arg = NativeArg

const swiftColor = (hex: string) => {
  if (/^#f{6}$/i.test(hex)) return ".white"
  if (/^#0{6}$/.test(hex)) return ".black"
  const n = parseInt(hex.slice(1), 16)
  const c = (v: number) => String(Math.round((v / 255) * 1000) / 1000)
  return `Color(red: ${c(n >> 16)}, green: ${c((n >> 8) & 255)}, blue: ${c(n & 255)})`
}
const kotlinColor = (hex: string) =>
  /^#f{6}$/i.test(hex) ? "Color.White" : /^#0{6}$/.test(hex) ? "Color.Black" : `Color(0xFF${hex.slice(1).toUpperCase()})`

function swiftArg([k, kind, v]: Arg) {
  const value = kind === "variant" ? `.${String(v).split(".").pop()!.toLowerCase()}` : kind === "color" ? swiftColor(String(v)) : String(v)
  return `${k}: ${value}`
}
function kotlinArg([k, kind, v]: Arg) {
  const value = kind === "dp" ? `${v}.dp` : kind === "float" ? `${v}f` : kind === "color" ? kotlinColor(String(v)) : String(v)
  return `${k} = ${value}`
}

/** The Swift (SwiftUI) and Kotlin (Jetpack Compose) tabs: `view` with each list of arguments, in Swift's order. */
export function nativePanes(t: ReturnType<typeof useT>, o: { view: string; id: string; uses: Arg[][]; version: string; tune?: Tune }): Pane[] {
  const T = o.tune && isTuned(o.tune) ? o.tune : undefined
  const uses = o.uses.map((u, i) => {
    if (i > 0 || !T?.color) return u
    return [...u.filter(([k]) => k !== "color"), ["color", "color", T.color] as Arg]
  })
  const args = (u: Arg[], f: (a: Arg) => string) => [JSON.stringify(o.id), ...u.map(f)].join(", ")
  const shadow = T?.shadow ? `\n  .shadow(color: ${swiftColor(T.sc)}.opacity(${T.opacity / 100}), radius: ${T.blur}, x: ${T.x}, y: ${T.y})` : ""
  const swift = `import SwiftUI\nimport VNLogos\n\n${uses.map((u, i) => `${o.view}(${args(u, swiftArg)})${i === 0 ? shadow : ""}`).join("\n")}`

  const flat = uses.flat()
  const imports = [
    `com.vnlogos.${o.view}`,
    ...[...new Set(flat.filter(([, kind]) => kind === "variant").map(([, , v]) => `com.vnlogos.${String(v).split(".")[0]}`))],
    ...(flat.some(([, kind]) => kind === "color") ? ["androidx.compose.ui.graphics.Color"] : []),
    ...(flat.some(([, kind]) => kind === "dp") ? ["androidx.compose.ui.unit.dp"] : []),
  ]
  const kotlin = `${imports.map((i) => `import ${i}`).join("\n")}\n\n${uses.map((u) => `${o.view}(${args(u, kotlinArg)})`).join("\n")}`

  return [
    {
      tab: "Swift",
      code: swift,
      note: <Note html={t(
        `In Xcode: File › Add Package Dependencies…, then <code>https://github.com/RinNguyens/vnlogos</code>. iOS 15, macOS 12, tvOS, watchOS and visionOS.`,
        `Trong Xcode: File › Add Package Dependencies…, rồi dán <code>https://github.com/RinNguyens/vnlogos</code>. Chạy trên iOS 15, macOS 12, tvOS, watchOS và visionOS.`,
      )} />,
    },
    {
      tab: "Kotlin",
      code: kotlin,
      note: <Note html={t(
        `Jetpack Compose, from JitPack: <code>implementation("com.github.RinNguyens:vnlogos:v${o.version}")</code> with <code>maven("https://jitpack.io")</code>. minSdk 21.`,
        `Jetpack Compose, cài từ JitPack: <code>implementation("com.github.RinNguyens:vnlogos:v${o.version}")</code> kèm <code>maven("https://jitpack.io")</code>. minSdk 21.`,
      )} />,
    },
  ]
}
