// Checks the built site (web/dist/client) the way a crawler would see it, after `npm run site`:
//
//   - every link to a page or a file of the site goes to one that was built, or that _redirects leads to;
//   - every indexable page has a canonical to itself, and hreflang alternates that exist and
//     list it back;
//   - the sitemap lists exactly the indexable pages;
//   - every brand tile and line icon, most of which load from jsDelivr, answers at its address on the
//     site (_redirects, written by scripts/web-assets.mjs), within the rules Cloudflare takes.
//
// The pages in ko, ja, zh, fr and hi are read from their packs (scripts/page-packs.mjs), as the Worker does.
//
// Run: node web/scripts/site-check.mjs [dist]. Exits with 1 and the first few of each problem.
// Paths the Worker answers (/api/, /stats/, /r/, /logos/tech/…) are not pages and are skipped.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { gunzipSync } from "node:zlib"
import { entryIn } from "../../worker/og-packs.js"
import { PAGE_DIR } from "../../worker/page-packs.js"

const dist = process.argv[2] ?? new URL("../dist/client", import.meta.url).pathname
const SITE = "https://vnlogos.com/"
const WORKER = /^\/(api|stats|art|r|hooks|auth|og|svg|thumbs|logos\/tech|cdn-cgi)(\/|$)/

const files = []
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === "index.html") files.push(p) } }
walk(dist)

/** Every page in a pack: its address without the first slash ("fr/logo/vcb/") → where its HTML is. */
const packed = new Map()
const packDir = join(dist, PAGE_DIR)
for (const f of existsSync(packDir) ? readdirSync(packDir) : []) {
  const buffer = Uint8Array.from(readFileSync(join(packDir, f))).buffer
  const index = JSON.parse(Buffer.from(buffer, 4, new DataView(buffer).getUint32(0, true)).toString("utf8"))
  for (const name of Object.keys(index)) packed.set(`${f.split("-")[0]}/${name}`, () => gunzipSync(entryIn(buffer, name).bytes).toString("utf8"))
}

const known = new Map()
const built = (path) => {
  if (!known.has(path)) known.set(path, packed.has(path) || packed.has(`${path}/`) || existsSync(join(dist, path, "index.html")) || (path !== "" && existsSync(join(dist, path))))
  return known.get(path)
}

// _redirects, in file order: Cloudflare takes the first rule that matches. In an address, * is anything and
// :name is anything but a slash.
const rules = readFileSync(join(dist, "_redirects"), "utf8").split("\n").filter((l) => l.startsWith("/")).map((l) => l.split(/\s+/))
const isDynamic = (from) => /[*:]/.test(from)
const fixed = new Map(), patterns = []
rules.forEach(([from, to, status], order) => {
  const rule = { order, to, status }
  if (!isDynamic(from)) { if (!fixed.has(from)) fixed.set(from, rule); return }
  const source = from.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "(?<splat>.*)").replace(/:([A-Za-z]\w*)/g, "(?<$1>[^/]+)")
  patterns.push({ ...rule, match: new RegExp(`^${source}$`) })
})
/** Where the first rule for a path leads, as "<address> <status>", or undefined with no rule. */
const ruleFor = (path) => {
  const one = fixed.get(path), many = patterns.find((r) => r.match.test(path))
  if (one && !(many?.order < one.order)) return `${one.to} ${one.status}`
  if (!many) return undefined
  const { groups = {} } = path.match(many.match)
  return `${many.to.replace(/:([A-Za-z]\w*)/g, (all, name) => groups[name] ?? all)} ${many.status}`
}
const { version, brands, lines } = JSON.parse(readFileSync(join(dist, "meta.json"), "utf8"))
const CDN = `https://cdn.jsdelivr.net/npm/vnlogos@${version}/logos/`
const LOGOS = new URL("../../logos/", import.meta.url).pathname
/** Whether a rule answers a path with a file: one in the build (200), or one on jsDelivr at this version (302).
 *  That redirect takes any name, so the file must also be in logos/, or a misspelt link would pass. */
const answered = (path) => {
  const [to, status] = ruleFor(path)?.split(" ") ?? []
  if (status === "200") return existsSync(join(dist, to))
  return status === "302" && to.startsWith(CDN) && existsSync(join(LOGOS, to.slice(CDN.length)))
}
const problems = new Map()
const report = (kind, text) => { const list = problems.get(kind) ?? []; list.push(text); problems.set(kind, list) }
// A copy of a short string, so it does not keep the whole page it was cut from in memory.
const own = (s) => (s == null ? s : Buffer.from(s, "utf8").toString("utf8"))
const attr = (tag, name) => own(tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1])
const unescape = (s) => s.replace(/&amp;/g, "&")

const pages = new Map()
const sources = [...files.map((file) => [file.slice(dist.length + 1).replace(/index\.html$/, ""), () => readFileSync(file, "utf8")]), ...packed]
for (const [path, read] of sources) {
  const url = SITE + path
  const html = read()
  const end = html.indexOf("</head>")
  const head = html.slice(0, end)
  const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(head)
  const links = [...head.matchAll(/<link\b[^>]*>/g)].map((m) => m[0])
  const canonical = attr(links.find((l) => /rel="canonical"/.test(l)) ?? "", "href")
  const alternates = links.filter((l) => /rel="alternate"/.test(l) && /hreflang=/i.test(l)).map((l) => [attr(l, "hreflang"), attr(l, "href")])
  pages.set(url, { noindex, canonical, alternates })

  for (const m of html.slice(end).matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const path = decodeURIComponent(unescape(m[1]).split(/[?#]/)[0])
    if (WORKER.test(path) || built(path.slice(1)) || answered(path)) continue
    report("link to a page or file that was not built", own(`${url} → ${path}`))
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

const dynamic = rules.filter(([from]) => isDynamic(from)).length
if (rules.length - dynamic > 2000 || dynamic > 100) report("more redirects than Cloudflare takes (2,000 one-to-one, 100 with * or :)", `${rules.length - dynamic} and ${dynamic}`)
for (const { logo } of [...brands, ...lines]) {
  const path = `/logos/${logo.file}`
  if (!answered(path)) report("logo with no file at its address", `${path} → ${ruleFor(path)}`)
}

if (!problems.size) {
  console.log(`site-check: ${pages.size} pages (${packed.size} in packs), ${listed.size} in the sitemap, links and hreflang ok; ${rules.length} redirects`)
} else {
  for (const [kind, list] of problems) console.error(`${kind}: ${list.length}\n  ${list.slice(0, 5).join("\n  ")}`)
  process.exit(1)
}
