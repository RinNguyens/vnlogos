// Six languages, one route tree: every page lives at /<path> (English) and /<lang>/<path> through the
// optional {-$lang} segment. Paths always end with a slash, like the old site, so existing links keep
// working.
//
// English and Vietnamese are written side by side in the code: t("English", "Tiếng Việt"). Korean,
// Japanese, Chinese (simplified), French and Hindi are dictionaries keyed by the English text
// (src/i18n/<lang>.json, see scripts/i18n.mjs): what a dictionary lacks shows in English.
//
// Every page has English and Vietnamese. The dictionary languages have every page but Tech and
// the private ones (src/lib/wide.ts): a link to one of those goes to its English page.
import { Fragment, cloneElement, createElement, isValidElement, type ReactElement, type ReactNode } from "react"
import { useParams } from "@tanstack/react-router"
import { isWide } from "@/lib/wide"

export const LANGS = ["en", "vi", "ko", "ja", "zh", "fr", "hi"] as const
export type Lang = (typeof LANGS)[number]
/** The languages read from a dictionary. */
export type DictLang = Exclude<Lang, "en" | "vi">
export const DICT_LANGS: DictLang[] = ["ko", "ja", "zh", "fr", "hi"]

/** Each language in itself, for the language menu. */
export const LANG_NAME: Record<Lang, string> = { en: "English", vi: "Tiếng Việt", ko: "한국어", ja: "日本語", zh: "简体中文", fr: "Français", hi: "हिन्दी" }
/** BCP 47 tags: <html lang>, hreflang and number and date formatting. */
export const LANG_TAG: Record<Lang, string> = { en: "en", vi: "vi", ko: "ko", ja: "ja", zh: "zh-Hans", fr: "fr", hi: "hi" }
export const LOCALE: Record<Lang, string> = { en: "en-US", vi: "vi-VN", ko: "ko-KR", ja: "ja-JP", zh: "zh-CN", fr: "fr-FR", hi: "hi-IN" }
export const OG_LOCALE: Record<Lang, string> = { en: "en_US", vi: "vi_VN", ko: "ko_KR", ja: "ja_JP", zh: "zh_CN", fr: "fr_FR", hi: "hi_IN" }

/**
 * "2026-12-16" → "16/12/2026" in Vietnamese, "16 December 2026" in English, "2026년 12월 16일" in
 * Korean… A boolean is the old form: true for Vietnamese, false for English.
 */
export function longDate(day: string, lang: boolean | Lang) {
  const l: Lang = lang === true ? "vi" : lang === false ? "en" : lang
  return new Date(`${day}T00:00:00`).toLocaleDateString(l === "en" ? "en-GB" : LOCALE[l], l === "vi" ? { day: "2-digit", month: "2-digit", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" })
}

/** The two languages written in the code. Content kept as { en, vi } is read through duo(). */
export type Duo = "en" | "vi"
export const duo = (l: Lang): Duo => (l === "vi" ? "vi" : "en")

const isLang = (s: string | undefined): s is Lang => !!s && (LANGS as readonly string[]).includes(s)
const isDict = (l: Lang): l is DictLang => l !== "en" && l !== "vi"
/** The {-$lang} param as a language: undefined (no prefix) is English. */
export const toLang = (p: string | undefined): Lang => (isLang(p) && p !== "en" ? p : "en")

/** The language prefix of a pathname ("/vi", "/ko"…), as a pattern. */
export const LANG_PREFIX = /^\/(?:vi|ko|ja|zh|fr|hi)(?=\/|$)/
/** "/ko/logos/" → "ko". */
export const langOf = (pathname: string): Lang => toLang(pathname.match(LANG_PREFIX)?.[0].slice(1))
/** "/ko/logos/" → "/logos/": the page's path in the English tree. */
export const stripLang = (pathname: string) => pathname.replace(LANG_PREFIX, "") || "/"

/** Whether the page at "logos/" (no leading slash, query or hash) exists in this language. */
export function hasPage(lang: Lang, path: string) {
  return !isDict(lang) || isWide(path.replace(/^\//, "").split(/[?#]/)[0])
}
/** The languages this page exists in, in menu order. */
export const pageLangs = (path: string) => LANGS.filter((l) => hasPage(l, path))

export function useLang(): Lang {
  const p: { lang?: string } = useParams({ strict: false })
  return toLang(p.lang)
}

// The dictionaries, loaded before a page in their language renders: in the layout route's beforeLoad
// (the prerender and client-side navigation) and in src/client.tsx before hydration.
type Dict = Record<string, string>
const loaders = import.meta.glob<{ default: Dict }>("../i18n/*.json")
const DICTS: Partial<Record<DictLang, { exact: Dict; patterns: Pattern[] }>> = {}

/**
 * A key with {0}, {1}… came from a template literal (`${n} brands` is "{0} brands"). At run time t()
 * gets the text already filled in, so the key becomes a pattern: the literal parts must match, and
 * whatever stands in each {n} goes into the same {n} of the translation.
 */
type Pattern = { re: RegExp; probe: string; to: string; fixed: number }
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

function compile(d: Dict) {
  const exact: Dict = {}, patterns: Pattern[] = []
  for (const [k, v] of Object.entries(d)) {
    if (!v) continue
    if (!/\{\d+\}/.test(k)) { exact[k] = v; continue }
    const parts = k.split(/\{(\d+)\}/)
    const order: number[] = []
    let re = "^"
    parts.forEach((p, i) => { if (i % 2) { order.push(+p); re += "([\\s\\S]*?)" } else re += escapeRe(p) })
    // The longest literal part: a cheap includes() before the regular expression.
    const probe = parts.filter((_, i) => i % 2 === 0).sort((a, b) => b.length - a.length)[0]
    patterns.push({ re: new RegExp(re + "$"), probe, to: v.replace(/\{(\d+)\}/g, (_, n) => `\uE000${order.indexOf(+n)}\uE001`), fixed: parts.filter((_, i) => i % 2 === 0).join("").length })
  }
  // The most literal text first: "Request a missing {0} logo" before "{0} logo", which would take it too.
  patterns.sort((a, b) => b.fixed - a.fixed)
  return { exact, patterns }
}

export async function loadDict(lang: Lang) {
  if (!isDict(lang) || DICTS[lang]) return
  const load = loaders[`../i18n/${lang}.json`] as (() => Promise<{ default: Dict }>) | undefined
  DICTS[lang] = compile(load ? (await load()).default : {})
}

/**
 * Marks English text kept in a constant for the dictionaries: msg("Personal") is "Personal", and
 * scripts/i18n.mjs takes it as a key. Read it in a language with tr(lang, …).
 */
export const msg = <T extends string>(en: T) => en

/** The English text in a dictionary language, or the English itself when the dictionary lacks it. */
export function tr(lang: Lang, en: string): string {
  if (!isDict(lang)) return en
  const d = DICTS[lang]
  if (!d) return en
  const hit = d.exact[en] as string | undefined
  if (hit !== undefined) return hit
  for (const p of d.patterns) {
    if (!en.includes(p.probe)) continue
    const m = en.match(p.re)
    if (m) return p.to.replace(/\uE000(\d+)\uE001/g, (_, i) => m[+i + 1])
  }
  if (!/^<\d/.test(en)) miss(lang, en)
  return en
}

/** In `pnpm dev`, text a dictionary lacks is logged once: a sign that a key and the code disagree. */
const missed = new Set<string>()
function miss(lang: Lang, key: string) {
  if (!import.meta.env.DEV || missed.has(lang + key) || !/[a-z]{2}/.test(key)) return
  missed.add(lang + key)
  console.warn(`[i18n] ${lang} lacks ${JSON.stringify(key)}`)
}

/**
 * JSX in a dictionary language. Its key is its text, each element in it written as a numbered tag
 * in the order they open: <>Open a <A href={…}>removal request</A>.</> is "Open a <0>removal
 * request</0>." and <br /> is "<1/>". Text from {expressions} is part of the text, as in a template
 * literal (scripts/i18n.mjs writes it as {0}). The translation moves the tags where its words need
 * them, and each is drawn again as the element it stands for, around the translated words.
 */
function serialize(node: ReactNode, els: ReactElement[]): string {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map((n) => serialize(n, els)).join("")
  if (!isValidElement(node)) return ""
  const children = (node.props as { children?: ReactNode }).children
  if (node.type === Fragment) return serialize(children, els)
  const i = els.push(node) - 1
  return children == null ? `<${i}/>` : `<${i}>${serialize(children, els)}</${i}>`
}

function rebuild(text: string, els: ReactElement[]): ReactNode[] {
  const out: ReactNode[] = []
  const re = /<(\d+)\/>|<(\d+)>|<\/(\d+)>/g
  const stack: { el: number; kids: ReactNode[] }[] = []
  let at = 0, m: RegExpExecArray | null
  const push = (n: ReactNode) => (stack.length ? stack[stack.length - 1].kids : out).push(n)
  while ((m = re.exec(text))) {
    if (m.index > at) push(text.slice(at, m.index))
    at = re.lastIndex
    const [, self, open] = m as unknown as (string | undefined)[]
    if (self !== undefined) push(els[+self] ? cloneElement(els[+self], { key: `t${m.index}` }) : null)
    else if (open !== undefined) stack.push({ el: +open, kids: [] })
    else {
      const top = stack.pop()
      if (top && els[top.el]) push(cloneElement(els[top.el], { key: `t${m.index}` }, ...top.kids))
    }
  }
  if (at < text.length) push(text.slice(at))
  return out
}

function trRich<TValue>(lang: Lang, en: TValue): TValue {
  if (!isValidElement(en)) return en
  const els: ReactElement[] = []
  const key = serialize(en, els)
  const hit = tr(lang, key)
  if (hit === key) { miss(lang, key); return en }
  return createElement(Fragment, null, ...rebuild(hit, els)) as TValue
}

/** Fields of data that are names of things in code, never text: deep() leaves them as they are. */
export const CODE_FIELDS = new Set(["id", "kind", "href", "to", "src", "url", "icon", "slug", "file", "logo", "code", "key", "at", "side", "arrow", "lang", "ids"])

/** Text anywhere inside a value: strings and JSX looked up, arrays and plain objects walked. */
/** Inside an array or object, text has a space or a capital, and is not markup or a link (prose in scripts/i18n.mjs). */
const prose = (s: string) => /\s|^[A-Z]/.test(s) && !/^(?:<|https?:\/\/\S+$)/.test(s)
function deep(lang: Lang, v: unknown, nested = false): unknown {
  if (typeof v === "string") return nested && !prose(v) ? v : tr(lang, v)
  if (isValidElement(v)) return trRich(lang, v)
  if (Array.isArray(v)) return v.map((x) => deep(lang, x, true))
  if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype)
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, CODE_FIELDS.has(k) ? x : deep(lang, x, true)]))
  return v
}

/**
 * t("English", "Tiếng Việt") for the language of the page. Works for any value, not just strings:
 * in the dictionary languages the text in it is looked up (strings, JSX, and the strings and JSX in
 * arrays and plain objects), and what a dictionary lacks shows in English.
 */
export type T = <TValue>(en: TValue, vi: TValue) => TValue
export const tFor = (lang: Lang): T => (en, vi) => (lang === "vi" ? vi : lang === "en" ? en : (deep(lang, en) as typeof en))
export function useT(): T {
  return tFor(useLang())
}

/**
 * "logo/vcb/" → "/logo/vcb/", "/vi/logo/vcb/" or "/ko/logo/vcb/". Pass "" for home; a "?query" or
 * "#hash" may follow. A page a dictionary language doesn't have links to its English one.
 */
export function href(lang: Lang, path = ""): string {
  const p = path.replace(/^\//, "")
  return lang === "en" || !hasPage(lang, p) ? `/${p}` : `/${lang}/${p}`
}
export function useHref() {
  const lang = useLang()
  return (path = "") => href(lang, path)
}

/** The same page in another language. */
export function langPath(to: Lang, pathname: string): string {
  return href(to, stripLang(pathname))
}
