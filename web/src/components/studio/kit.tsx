// What every Studio catalogue entry is made of: the shape of an entry (a light part listed
// everywhere, and a body loaded with the demo), the kinds of controls a demo can have, and the
// helpers that print the code for the current settings.
import type { ReactNode } from "react"

export type Val = string | number | boolean
export type Vals = Record<string, Val>
export type Two = [en: string, vi: string]
export type Ctl = { k: string; label: Two } & (
  | { type: "range"; min: number; max: number; step?: number; unit?: string }
  | { type: "chips"; options: [value: string, en: string, vi?: string][] }
  | { type: "check" }
  | { type: "text" }
  | { type: "color"; options: string[] }
)
export type Cat = "text" | "motion" | "background" | "component" | "micro"
export const CATS: [Cat, Two][] = [
  ["text", ["Text", "Chữ"]],
  ["motion", ["Motion", "Chuyển động"]],
  ["background", ["Backgrounds", "Nền"]],
  ["component", ["Components", "Component"]],
  ["micro", ["Micro", "Tiểu tiết"]],
]
/** The part of an entry every page lists: small enough to load for all of them at once. */
export type Meta = {
  /** The file name in src/bits/, and the page: /studio/<id>/. */
  id: string
  /** The exported component. */
  name: string
  cat: Cat
  /** The batch it arrived in. "Newest" sorts by it. */
  since: number
  desc: Two
}
/** The rest, loaded when the demo is about to be shown. */
export type Body = {
  /** Where the idea comes from. */
  origin: Two
  defaults: Vals
  controls: Ctl[]
  Demo: (p: { v: Vals; small?: boolean }) => ReactNode
  usage: (v: Vals) => string
  props: [name: string, type: string, initial: string, en: string, vi: string][]
  /** Classes for the stage the demo stands on. */
  stage?: string
  /** The demo fills the stage instead of sitting in the middle of it. */
  fill?: boolean
}
export type Bit = Meta & Body

export const num = (x: Val) => x as number
export const str = (x: Val) => x as string

/** `<Name a="1" b={2}>…</Name>`, leaving out every prop still at its default. */
export function tag(name: string, v: Vals, d: Vals, keep: string[], extra: string[] = [], children?: string) {
  const props = [...Object.keys(v).filter((k) => keep.includes(k) || (k in d && v[k] !== d[k] && !k.startsWith("_"))).map((k) => {
    const x = v[k]
    return typeof x === "string" ? `${k}="${x}"` : x === true ? k : `${k}={${x}}`
  }), ...extra]
  const open = props.join(" ").length > 70 ? `<${name}\n  ${props.join("\n  ")}\n` : `<${name}${props.length ? " " + props.join(" ") : ""}`
  const close = open.includes("\n") ? "" : " "
  return children ? `${open}>\n  ${children.replace(/\n/g, "\n  ")}\n</${name}>` : `${open}${close}/>`
}
/** The import line for a component, then the JSX. */
export const code = (names: string, file: string, body: string, more = "") => `import { ${names} } from "@/components/vnlogos/${file}";\n${more}\n${body}`

