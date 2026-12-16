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

/** Share cards are this many pixels square (OG_SIZE in scripts/og-cards.mjs). */
const OG_SIZE = 600

/**
 * The share card of a logo that ships only as SVG: a PNG of it centred on a plain ground, which
 * scripts/og-cards.mjs draws into web/public/og/ when the site is built.
 */
export const ogCard = (kind: "bank" | "dish" | "icon" | "tech", id: string) => `og/${kind}/${id}.png`

/**
 * `path` is the page's path in the English tree, without a leading slash ("logo/vcb/", "" for home).
 * `image` is site-relative ("logos/brands/grab.png"). Social apps (Facebook, Zalo, X) don't draw SVG:
 * give a logo's page its card (ogCard), and anything else in SVG falls back to the site's card.
 */
export function seo({ lang, path, title, description, image = "assets/drum-og.png", noindex = false, ld }: {
  lang: Lang; path: string; title: string; description: string; image?: string; noindex?: boolean
  /** Structured data for the page (schema.org), written as a <script type="application/ld+json">. */
  ld?: Record<string, unknown>
}) {
  const self = lang === "vi" ? `vi/${path}` : path
  const card = image.endsWith(".svg") ? "assets/drum-og.png" : image
  const meta = [
    { title },
    { name: "description", content: snippet(description) },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "vnlogos" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: `${SITE}${self}` },
    { property: "og:image", content: `${SITE}${card}` },
    ...(card.startsWith("og/") ? [{ property: "og:image:width", content: String(OG_SIZE) }, { property: "og:image:height", content: String(OG_SIZE) }] : []),
    { property: "og:image:alt", content: title },
    { property: "og:locale", content: lang === "vi" ? "vi_VN" : "en_US" },
    { property: "og:locale:alternate", content: lang === "vi" ? "en_US" : "vi_VN" },
    { name: "twitter:card", content: "summary" },
    ...(ld && !noindex ? [{ "script:ld+json": { "@context": "https://schema.org", ...ld } }] : []),
  ]
  const links = noindex ? [] : [
    { rel: "canonical", href: `${SITE}${self}` },
    { rel: "alternate", hrefLang: "en", href: `${SITE}${path}` },
    { rel: "alternate", hrefLang: "vi", href: `${SITE}vi/${path}` },
    { rel: "alternate", hrefLang: "x-default", href: `${SITE}${path}` },
  ]
  return { meta, links }
}

const WEBSITE = { "@type": "WebSite", name: "vnlogos", url: SITE }

/**
 * schema.org ImageObject for a page about one picture, so search (Google Images most of all) knows
 * the file, its page and its name. `own` is for vnlogos's own artwork (dishes, line icons): MIT, with
 * the licence page, which Google Images shows as "Licensable". Brand, bank and tech logos are their
 * owners' trademarks: no licence is claimed for them.
 */
export function imageLd({ lang, path, name, description, image, own = false }: {
  lang: Lang; path: string; name: string; description: string; image: string; own?: boolean
}) {
  const page = `${SITE}${lang === "vi" ? "vi/" : ""}${path}`
  return {
    "@type": "ImageObject",
    name, description: snippet(description, 300), contentUrl: `${SITE}${image.replace(/^\//, "")}`, url: page,
    encodingFormat: image.endsWith(".svg") ? "image/svg+xml" : "image/png", inLanguage: lang === "vi" ? "vi" : "en",
    isPartOf: WEBSITE,
    ...(own && {
      creator: { "@type": "Organization", name: "vnlogos", url: SITE }, creditText: "vnlogos", copyrightNotice: "vnlogos · MIT",
      license: `${SITE}license/`, acquireLicensePage: `${SITE}license/`,
    }),
  }
}

/** For the home page: the site's name (Google shows it above the result) and who makes it. */
export const siteLd = (description: string) => ({
  "@graph": [
    { ...WEBSITE, "@id": `${SITE}#site`, alternateName: "vnlogos.com", description, inLanguage: ["en", "vi"], publisher: { "@id": `${SITE}#org` } },
    { "@type": "Organization", "@id": `${SITE}#org`, name: "vnlogos", url: SITE, logo: `${SITE}assets/drum-og.png`, sameAs: ["https://github.com/RinNguyens/vnlogos", "https://www.npmjs.com/package/vnlogos"] },
  ],
})

/** schema.org BreadcrumbList from the home page down: [name, site path] pairs, the page itself last. */
export function breadcrumbLd(lang: Lang, trail: [string, string][]) {
  const pre = lang === "vi" ? "vi/" : ""
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["vnlogos", ""] as [string, string], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${pre}${path}` })),
  }
}
