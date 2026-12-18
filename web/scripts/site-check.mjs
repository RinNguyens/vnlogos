// Checks the built site (web/dist/client) the way a crawler would see it, after `npm run site`:
//
//   - every link to a page of the site goes to a page that was built;
//   - every indexable page has a canonical to itself, and hreflang alternates that exist and
//     list it back;
//   - the sitemap lists exactly the indexable pages.
//
// Run: node web/scripts/site-check.mjs [dist]. Exits with 1 and the first few of each problem.
// Paths the Worker answers (/api/, /stats/, /r/, /logos/tech/…) are not pages and are skipped.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const dist = process.argv[2] ?? new URL("../dist/client", import.meta.url).pathname
const SITE = "https://vnlogos.com/"
const WORKER = /^\/(api|stats|art|r|hooks|auth|og|svg|thumbs|logos\/tech|cdn-cgi)(\/|$)/

const files = []
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === "index.html") files.push(p) } }
walk(dist)

const known = new Map()
const built = (path) => {
  if (!known.has(path)) known.set(path, existsSync(join(dist, path, "index.html")) || (path !== "" && existsSync(join(dist, path))))
  return known.get(path)
}
const problems = new Map()
const report = (kind, text) => { const list = problems.get(kind) ?? []; list.push(text); problems.set(kind, list) }
// A copy of a short string, so it does not keep the whole page it was cut from in memory.
const own = (s) => (s == null ? s : Buffer.from(s, "utf8").toString("utf8"))
const attr = (tag, name) => own(tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1])
const unescape = (s) => s.replace(/&amp;/g, "&")

const pages = new Map()
for (const file of files) {
  const url = SITE + file.slice(dist.length + 1).replace(/index\.html$/, "")
  const html = readFileSync(file, "utf8")
  const end = html.indexOf("</head>")
  const head = html.slice(0, end)
  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head)
  const links = [...head.matchAll(/<link\b[^>]*>/g)].map((m) => m[0])
  const canonical = attr(links.find((l) => /rel="canonical"/.test(l)) ?? "", "href")
  const alternates = links.filter((l) => /rel="alternate"/.test(l) && /hreflang=/i.test(l)).map((l) => [attr(l, "hreflang"), attr(l, "href")])
  pages.set(url, { noindex, canonical, alternates })

  for (const m of html.slice(end).matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(unescape(m[1]).split(/[?#]/)[0])
    if (WORKER.test(path) || built(path.slice(1))) continue
    report("link to a page that was not built", own(`${url} → ${path}`))
  }
}

for (const [url, p] of pages) {
  if (p.noindex || url === `${SITE}404.html`) continue
  if (p.canonical !== url) report("canonical is not the page itself", `${url} → ${p.canonical}`)
  if (!p.alternates.length) report("no hreflang alternates", url)
  for (const [lang, href] of p.alternates) {
    const q = pages.get(href)
    if (!q) report("hreflang to a page that was not built", `${url} ${lang} → ${href}`)
    else if (q.noindex) report("hreflang to a noindex page", `${url} ${lang} → ${href}`)
    else if (href !== url && !q.alternates.some(([, h]) => h === url)) report("hreflang not returned", `${url} ${lang} → ${href}`)
  }
}

const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8")
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => unescape(m[1])))
for (const url of listed) {
  const p = pages.get(url)
  if (!p) report("sitemap lists a page that was not built", url)
  else if (p.noindex) report("sitemap lists a noindex page", url)
}
for (const [url, p] of pages) if (!p.noindex && url !== `${SITE}404.html` && !listed.has(url)) report("indexable page missing from the sitemap", url)

if (!problems.size) {
  console.log(`site-check: ${pages.size} pages, ${listed.size} in the sitemap, links and hreflang ok`)
} else {
  for (const [kind, list] of problems) console.error(`${kind}: ${list.length}\n  ${list.slice(0, 5).join("\n  ")}`)
  process.exit(1)
}
