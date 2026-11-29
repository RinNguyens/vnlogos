// Two languages, one route tree: every page lives at /<path> (English) and /vi/<path>
// (Vietnamese) through the optional {-$lang} segment. Paths always end with a slash, like the
// old site, so existing links keep working.
import { useParams } from "@tanstack/react-router"

export type Lang = "en" | "vi"

export function useLang(): Lang {
  const p: { lang?: string } = useParams({ strict: false })
  return p.lang === "vi" ? "vi" : "en"
}

/** t("English", "Tiếng Việt") for the language of the page. Works for any value, not just strings. */
export type T = <TValue>(en: TValue, vi: TValue) => TValue
export const tFor = (lang: Lang): T => (en, vi) => (lang === "vi" ? vi : en)
export function useT(): T {
  return tFor(useLang())
}

/** "logo/vcb/" → "/logo/vcb/" or "/vi/logo/vcb/". Pass "" for home; a "#hash" may follow. */
export function href(lang: Lang, path = ""): string {
  const p = path.replace(/^\//, "")
  return lang === "vi" ? `/vi/${p}` : `/${p}`
}
export function useHref() {
  const lang = useLang()
  return (path = "") => href(lang, path)
}

/** The same page in the other language. */
export function otherLang(lang: Lang, pathname: string): string {
  if (lang === "vi") return pathname.replace(/^\/vi(\/|$)/, "/") || "/"
  return `/vi${pathname === "/" ? "/" : pathname}`
}
