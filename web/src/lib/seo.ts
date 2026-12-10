// <head> for a page: title, description, canonical, hreflang pair and Open Graph.
import { SITE } from "@/lib/data"
import type { Lang } from "@/lib/i18n"

/** Search results show about 160 characters: end on a sentence, else a word, under that. */
export function snippet(text: string, max = 160) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "))
  if (stop > max * 0.6) return cut.slice(0, stop + 1)
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;·–-]+$/, "") + "…"
}

/**
 * `path` is the page's path in the English tree, without a leading slash ("logo/vcb/", "" for home).
 * `image` is site-relative ("logos/brands/grab.png"). Social apps (Facebook, Zalo, X) don't draw SVG,
 * so an SVG falls back to the site's card.
 */
export function seo({ lang, path, title, description, image = "assets/drum-og.png", noindex = false }: {
  lang: Lang; path: string; title: string; description: string; image?: string; noindex?: boolean
}) {
  const self = lang === "vi" ? `vi/${path}` : path
  const card = image.endsWith(".svg") ? "assets/drum-og.png" : image
  const meta = [
    { title },
    { name: "description", content: snippet(description) },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: `${SITE}${self}` },
    { property: "og:image", content: `${SITE}${card}` },
    { property: "og:locale", content: lang === "vi" ? "vi_VN" : "en_US" },
    { name: "twitter:card", content: "summary" },
  ]
  const links = noindex ? [] : [
    { rel: "canonical", href: `${SITE}${self}` },
    { rel: "alternate", hrefLang: "en", href: `${SITE}${path}` },
    { rel: "alternate", hrefLang: "vi", href: `${SITE}vi/${path}` },
    { rel: "alternate", hrefLang: "x-default", href: `${SITE}${path}` },
  ]
  return { meta, links }
}
