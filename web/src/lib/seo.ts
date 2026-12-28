// <head> for a page: title, description, canonical, hreflang alternates and Open Graph.
import { SITE } from "@/lib/data"
import { LANG_TAG, OG_LOCALE, href, pageLangs, type Lang } from "@/lib/i18n"

/** "logo/vcb/" in a language, as a full address. */
export const pageUrl = (lang: Lang, path: string) => SITE + href(lang, path).slice(1)

/** Search results show about 160 characters: end on a sentence, else a word, under that. */
export function snippet(text: string, max = 160) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "))
  if (stop > max * 0.6) return cut.slice(0, stop + 1)
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;·–-]+$/, "") + "…"
}

/**
 * Search results cut a title at about 600 px, some 65 Latin letters; Chinese, Japanese and Korean
 * letters are about twice as wide. A title past that drops its " · vnlogos" ending, which would only
 * be cut off, so the words that say what the page is stay whole (brand pages already do this).
 */
const TITLE_MAX = 65
export function fitTitle(title: string, max = TITLE_MAX) {
  const SUFFIX = " · vnlogos"
  return titleWidth(title) > max && title.endsWith(SUFFIX) ? title.slice(0, -SUFFIX.length) : title
}

/** How wide a title is, in Latin letters: a Chinese, Japanese or Korean letter counts as two. */
export const titleWidth = (title: string) => [...title].reduce((n, c) => n + (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uffef]/.test(c) ? 2 : 1), 0)

/** The first of these titles that search results show whole once seo() has fitted it, else the last (the shortest). */
export const firstFit = (...titles: string[]) => titles.find((x) => titleWidth(fitTitle(x)) <= TITLE_MAX) ?? titles[titles.length - 1]

/** Share cards are this many pixels square (OG_SIZE in scripts/og-cards.mjs). */
const OG_SIZE = 600

/**
 * The share card of a logo that ships only as SVG: a PNG of it centred on a plain ground, which
 * scripts/og-cards.mjs draws into web/public/og/ when the site is built.
 */
export const ogCard = (kind: "bank" | "dish" | "icon" | "tech" | "flag", id: string) => `og/${kind}/${id}.png`

/**
 * `path` is the page's path in the English tree, without a leading slash ("logo/vcb/", "" for home).
 * `image` is site-relative ("og/bank/vcb.png") or a full URL (logoFile). Social apps (Facebook, Zalo, X) don't draw SVG:
 * give a logo's page its card (ogCard), and anything else in SVG falls back to the site's card.
 */
export function seo({ lang, path, title, description, image = "assets/drum-og.png", noindex = false, ld }: {
  lang: Lang; path: string; title: string; description: string; image?: string; noindex?: boolean
  /** Structured data for the page (schema.org), written as a <script type="application/ld+json">. */
  ld?: Record<string, unknown>
}) {
  const langs = pageLangs(path)
  title = fitTitle(title)
  const card = image.endsWith(".svg") ? "assets/drum-og.png" : image
  const meta = [
    { title },
    { name: "description", content: snippet(description) },
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "vnlogos" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: pageUrl(lang, path) },
    { property: "og:image", content: /^https?:\/\//.test(card) ? card : `${SITE}${card}` },
    ...(card.startsWith("og/") ? [{ property: "og:image:width", content: String(OG_SIZE) }, { property: "og:image:height", content: String(OG_SIZE) }] : []),
    { property: "og:image:alt", content: title },
    { property: "og:locale", content: OG_LOCALE[lang] },
    // The router keeps one <meta> per name or property, and a page has one of these for each other language:
    // a name of its own keeps them all. Facebook reads the property.
    ...langs.filter((l) => l !== lang).map((l) => ({ name: `og:locale:alternate:${OG_LOCALE[l]}`, property: "og:locale:alternate", content: OG_LOCALE[l] })),
    { name: "twitter:card", content: "summary" },
    ...(ld && !noindex ? [{ "script:ld+json": { "@context": "https://schema.org", ...ld } }] : []),
  ]
  const links = noindex ? [] : [
    { rel: "canonical", href: pageUrl(lang, path) },
    ...langs.map((l) => ({ rel: "alternate", hrefLang: LANG_TAG[l], href: pageUrl(l, path) })),
    { rel: "alternate", hrefLang: "x-default", href: pageUrl("en", path) },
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
  const page = pageUrl(lang, path)
  return {
    "@type": "ImageObject",
    name, description: snippet(description, 300), contentUrl: /^https?:\/\//.test(image) ? image : `${SITE}${image.replace(/^\//, "")}`, url: page,
    encodingFormat: image.endsWith(".svg") ? "image/svg+xml" : "image/png", inLanguage: LANG_TAG[lang],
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
    { ...WEBSITE, "@id": `${SITE}#site`, alternateName: "vnlogos.com", description, inLanguage: Object.values(LANG_TAG), publisher: { "@id": `${SITE}#org` } },
    { "@type": "Organization", "@id": `${SITE}#org`, name: "vnlogos", url: SITE, logo: `${SITE}assets/drum-og.png`, sameAs: ["https://github.com/RinNguyens/vnlogos", "https://www.npmjs.com/package/vnlogos"] },
  ],
})

/** schema.org BreadcrumbList from the home page down: [name, site path] pairs, the page itself last. */
export function breadcrumbLd(lang: Lang, trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["vnlogos", ""] as [string, string], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(lang, path) })),
  }
}
