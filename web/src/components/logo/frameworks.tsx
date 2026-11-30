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
