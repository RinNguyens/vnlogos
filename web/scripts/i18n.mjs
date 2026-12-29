// The English side of every t("English", "Tiếng Việt") call, for the dictionaries in src/i18n/<lang>.json.
//
//   node scripts/i18n.mjs                  how many keys each dictionary has and lacks
//   node scripts/i18n.mjs missing ko       the strings ko.json lacks, as JSON ready to fill in
//   node scripts/i18n.mjs keys [files…]    every key in these files (default: every file the dictionaries cover)
//   node scripts/i18n.mjs where            every key with the file it comes from
//   node scripts/i18n.mjs check ko         ko.json, docs.ko.html and text/ko.json keep every {0}, <0> tag,
//                                          {{count}}, HTML tag and id of the English
//
// A key is the English text. A template literal becomes a pattern: `${n} brands` is "{0} brands", and
// the translation puts {0} where it belongs ("{0}개 브랜드"). A t() whose English is JSX has no key:
// its tags are numbered (see src/lib/i18n.ts).
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import ts from "typescript"

const ROOT = new URL("..", import.meta.url).pathname
const SRC = join(ROOT, "src")
const DICT_LANGS = ["ko", "ja", "zh", "fr", "hi"]

/**
 * The files whose strings the dictionary languages show: everything under src/ but Tech, the guides, the
 * private pages (orders, accounts, payment steps; src/i18n/duo-only.json) and generated code.
 */
const SKIP = /^(generated\/|content\/guides|components\/guides\/|routes\/\{-\$lang\}\/guides\/|routeTree|routes\/stats|routes\/\{-\$lang\}\/tech\/|routes\/\{-\$lang\}\/(order|account|wrapped|sponsor_\.done|sponsor_\.pay|commission_\.pay)\.tsx|routes\/\{-\$lang\}\/heritage\/pay\.tsx|routes\/\{-\$lang\}\/logos\/tech\.tsx|components\/logos\/tech\.ts|components\/tools\/|routes\/\{-\$lang\}\/(check|backdrop)\.tsx|components\/site\/(sponsor-dashboard|sponsor-steps|pay-method)\.tsx|lib\/(tech|wrapped|wrapped-card)\.ts)/
export const WIDE_FILES = files([""]).filter((f) => !SKIP.test(f))

function files(paths) {
  const out = []
  for (const p of paths) {
    const abs = join(SRC, p)
    if (statSync(abs).isDirectory()) out.push(...files(readdirSync(abs).sort().map((f) => (p ? `${p}/${f}` : f))))
    else if (/\.tsx?$/.test(abs)) out.push(p)
  }
  return out
}

// JSX text the way React's compiler cleans it: lines trimmed where they meet a line break, blank
// lines dropped, the rest joined with a space; then entities decoded.
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", rsquo: "\u2019", lsquo: "\u2018", ldquo: "\u201c", rdquo: "\u201d", mdash: "\u2014", ndash: "\u2013", hellip: "\u2026", middot: "\u00b7", times: "\u00d7", rarr: "\u2192", larr: "\u2190", copy: "\u00a9" }
function jsxText(raw) {
  const lines = raw.split(/\r\n|\n|\r/)
  let last = 0 // as in Babel: a line of spaces alone stays as it is
  lines.forEach((l, i) => { if (/[^ \t]/.test(l)) last = i })
  let out = ""
  lines.forEach((l, i) => {
    let s = l.replace(/\t/g, " ")
    if (i > 0) s = s.replace(/^ +/, "")
    if (i < lines.length - 1) s = s.replace(/ +$/, "")
    if (s) out += i === last ? s : s + " "
  })
  return out.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENTITIES[e] ?? m)
}

/**
 * The key of JSX, as src/lib/i18n.ts reads it at run time: text as it is, each element a numbered tag
 * in the order it opens (<0>…</0>, <1/> when it has no children), and {expression} text as {0}, {1}….
 */
function jsxKey(node) {
  let el = 0, ph = 0
  const kids = (children) => children.map(child).join("")
  const child = (c) => {
    if (ts.isJsxText(c)) return jsxText(c.text)
    if (ts.isJsxExpression(c)) {
      const e = c.expression
      if (!e) return ""
      if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) return e.text
      if (ts.isJsxElement(e) || ts.isJsxSelfClosingElement(e) || ts.isJsxFragment(e)) return child(e)
      return `{${ph++}}`
    }
    if (ts.isJsxFragment(c)) return kids(c.children)
    if (ts.isJsxSelfClosingElement(c)) return `<${el++}/>`
    if (ts.isJsxElement(c)) {
      const i = el++
      return c.children.length ? `<${i}>${kids(c.children)}</${i}>` : `<${i}/>`
    }
    return ""
  }
  return child(node)
}

/** The key for the English argument, or null when it is not text (a variable, a number). */
function keyOf(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isTemplateExpression(node)) return node.head.text + node.templateSpans.map((s, i) => `{${i}}` + s.literal.text).join("")
  if (ts.isParenthesizedExpression(node)) return keyOf(node.expression)
  if (ts.isJsxElement(node) || ts.isJsxFragment(node) || ts.isJsxSelfClosingElement(node)) return jsxKey(node)
  return null
}

/**
 * Text kept as data, read through t(en, vi) or tr(lang, en) from a variable: mark the declaration
 * with a "// i18n" comment above it, and every ["English", "Tiếng Việt"] pair and every en: "…"
 * property inside it is a key ("// i18n keys": its property names as well). A single string in a
 * constant is a key when wrapped in msg("…").
 */
function dataKeys(node, add, keysToo) {
  const visit = (n) => {
    if (ts.isArrayLiteralExpression(n) && n.elements.length === 2 && n.elements.every((e) => keyOf(e) !== null && !ts.isJsxElement(e)))
      add(keyOf(n.elements[0]))
    // en: "…" is the English of its object; an en: [English, Vietnamese] pair is a key already (above)
    if (ts.isPropertyAssignment(n) && n.name.getText() === "en" && !(ts.isArrayLiteralExpression(n.initializer) && n.initializer.elements.length === 2)) {
      if (keyOf(n.initializer) !== null) add(keyOf(n.initializer))
      else if (ts.isObjectLiteralExpression(n.initializer) || ts.isArrayLiteralExpression(n.initializer)) deepKeys(n.initializer, add)
    }
    if (keysToo && ts.isPropertyAssignment(n)) add(ts.isStringLiteral(n.name) ? n.name.text : n.name.getText())
    ts.forEachChild(n, visit)
  }
  visit(node)
}
// Fields that hold names of things in code, never text (CODE_FIELDS in src/lib/i18n.ts).
const CODE_FIELDS = new Set(["id", "kind", "href", "to", "src", "url", "icon", "slug", "file", "logo", "code", "key", "at", "side", "arrow", "lang", "ids"])
/**
 * The keys in t()'s English argument: the text itself, or for an array or object the text in it,
 * as the run time walks it. A bare word in lowercase there ("swing", "payments") is taken for a
 * name in code; text starts with a capital or has a space.
 */
/** Inside an array or object, text has a space or a capital, and is not markup or a link. */
const prose = (s) => /\s|^[A-Z]/.test(s) && !/^(?:<|https?:\/\/\S+$)/.test(s)
function deepKeys(a, add, nested = false) {
  if (ts.isParenthesizedExpression(a)) return deepKeys(a.expression, add, nested)
  if (ts.isConditionalExpression(a)) { deepKeys(a.whenTrue, add, nested); deepKeys(a.whenFalse, add, nested); return }
  if (ts.isArrayLiteralExpression(a)) return a.elements.forEach((e) => deepKeys(e, add, true))
  if (ts.isObjectLiteralExpression(a)) {
    for (const p of a.properties) if (ts.isPropertyAssignment(p) && !CODE_FIELDS.has(p.name.getText().replace(/["']/g, ""))) deepKeys(p.initializer, add, true)
    return
  }
  const k = keyOf(a)
  if (k === null || (nested && !ts.isJsxElement(a) && !ts.isJsxFragment(a) && !prose(k))) return
  add(k)
}

const comments = (n, src) => (ts.getLeadingCommentRanges(src.text, n.getFullStart()) ?? []).map((r) => src.text.slice(r.pos, r.end))
const marked = (n, src) => comments(n, src).some((c) => /^\/\/ i18n\b/.test(c))
/** "// i18n keys": the property names are English keys too (a map from English to Vietnamese). */
const markedKeys = (n, src) => comments(n, src).some((c) => /^\/\/ i18n keys\b/.test(c))

export function extract(paths) {
  const keys = new Map() // key → first file
  let rich = 0
  const add = (f) => (k) => { if (k && /[A-Za-z]/.test(k) && !keys.has(k)) keys.set(k, f) }
  for (const f of files(paths)) {
    const src = ts.createSourceFile(f, readFileSync(join(SRC, f), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const visit = (n) => {
      // t(en, vi), or tFor(lang)(en, vi) called in place
      const tFor = (e) => ts.isCallExpression(e) && ts.isIdentifier(e.expression) && e.expression.text === "tFor"
      if (ts.isCallExpression(n) && (ts.isIdentifier(n.expression) || tFor(n.expression)) && n.arguments.length === 2) {
        const name = tFor(n.expression) ? "t" : n.expression.text
        if (name === "t") {
          const a = n.arguments[0]
          if (ts.isJsxElement(a) || ts.isJsxFragment(a) || ts.isJsxSelfClosingElement(a)) rich++
          deepKeys(a, add(f))
        } else if (name === "tr") add(f)(keyOf(n.arguments[1]))
      }
      if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === "msg" && n.arguments.length === 1) add(f)(keyOf(n.arguments[0]))
      if ((ts.isVariableStatement(n) || ts.isPropertyAssignment(n)) && marked(n, src)) dataKeys(n, add(f), markedKeys(n, src))
      ts.forEachChild(n, visit)
    }
    visit(src)
  }
  jsonKeys(keys)
  return { keys, rich }
}

/**
 * English text that lives in JSON, outside the code: read by the site through tr(lang, en) or
 * t(x.en, x.vi). [file, how to get the strings].
 */
const JSON_TEXT = [
  ["src/content/claim.json", (j) => Object.values(j.copy).map((c) => c.en)],
  ["src/content/commission.json", (j) => j.packages.map((p) => p.name.en)],
  ["../data/dishes.json", (j) => (Array.isArray(j) ? j : j.dishes).map((d) => d.english).filter(Boolean)],
]
function jsonKeys(keys) {
  for (const [f, get] of JSON_TEXT) for (const k of get(JSON.parse(readFileSync(join(ROOT, f), "utf8")))) if (!keys.has(k)) keys.set(k, f)
}

const dict = (lang) => JSON.parse(readFileSync(join(SRC, "i18n", `${lang}.json`), "utf8"))

const [cmd, ...args] = process.argv.slice(2)
if (cmd === "keys") {
  const { keys } = extract(args.length ? args.map((a) => relative(SRC, join(process.cwd(), a))) : WIDE_FILES)
  console.log(JSON.stringify([...keys.keys()], null, 1))
} else if (cmd === "where") {
  // every key with the file it first comes from, for a translator who wants the context
  console.log(JSON.stringify(Object.fromEntries(extract(WIDE_FILES).keys), null, 1))
} else if (cmd === "missing") {
  const lang = args[0]
  const d = dict(lang), { keys } = extract(WIDE_FILES)
  console.log(JSON.stringify(Object.fromEntries([...keys.keys()].filter((k) => !(k in d)).map((k) => [k, ""])), null, 1))
} else if (cmd === "check") {
  const bad = []
  for (const lang of args.length ? args : DICT_LANGS) bad.push(...check(lang))
  for (const b of bad) console.log(b)
  if (bad.length) process.exit(1)
  console.log("ok")
} else {
  const { keys, rich } = extract(WIDE_FILES)
  console.log(`${keys.size} keys (${rich} of them JSX) in ${WIDE_FILES.length} files`)
  for (const lang of DICT_LANGS) {
    const d = dict(lang)
    const miss = [...keys.keys()].filter((k) => !(k in d)).length
    const stale = Object.keys(d).filter((k) => !keys.has(k)).length
    console.log(`${lang}: ${keys.size - miss} translated, ${miss} missing${stale ? `, ${stale} not used on these pages` : ""}`)
  }
}

/** What a translation must keep of its English: placeholders, numbered tags, counts, HTML tags and ids, code. */
function marks(s) {
  const sorted = (re) => [...s.matchAll(re)].map((m) => m[0]).sort().join(" ")
  return {
    "placeholders": sorted(/\{\{?\w+\}\}?/g),
    "tags": sorted(/<\/?\d+\/?>/g),
    "HTML tags": sorted(/<\/?[a-z][a-z0-9]*\b/g),
    "ids": sorted(/\bid="[^"]*"/g),
    "hrefs": sorted(/\bhref="[^"]*"/g),
    "code": [...s.matchAll(/<(code|pre)\b[^>]*>[\s\S]*?<\/\1>/g)].map((m) => m[0]).join("\n"),
  }
}
function same(where, en, tr, out, code = true) {
  const a = marks(en), b = marks(tr)
  for (const k of Object.keys(a)) if ((code || k !== "code") && a[k] !== b[k]) out.push(`${where}: ${k} differ\n  en: ${a[k].slice(0, 300)}\n  tr: ${b[k].slice(0, 300)}`)
  // Japanese and Chinese put no space between words, so " and more" may lose its space there.
  if (!/^(ja|zh)\b/.test(where) && (/^\s/.test(en) !== /^\s/.test(tr) || /\s$/.test(en) !== /\s$/.test(tr))) out.push(`${where}: spaces at the ends differ`)
}
function check(lang) {
  const out = [], d = dict(lang), { keys } = extract(WIDE_FILES)
  for (const [k, v] of Object.entries(d)) {
    if (typeof v !== "string") { out.push(`${lang}.json "${k}": not a string`); continue }
    if (!keys.has(k)) out.push(`${lang}.json "${k}": not a key (stale or mistyped)`)
    else if (v !== "" || k === "s") same(`${lang}.json "${k}"`, k, v, out)
    else out.push(`${lang}.json "${k}": empty`)
  }
  const file = (p) => { try { return readFileSync(join(SRC, p), "utf8") } catch { return null } }
  const docs = file(`content/docs.${lang}.html`)
  if (docs !== null) same(`docs.${lang}.html`, file("content/docs.html"), docs, out, false)
  const text = file(`content/text/${lang}.json`)
  if (text !== null) {
    const en = JSON.parse(file("content/text/en.json")), tr = JSON.parse(text)
    for (const [page, fields] of Object.entries(en))
      for (const [f, v] of Object.entries(fields)) {
        if (typeof tr[page]?.[f] !== "string") out.push(`text/${lang}.json ${page}.${f}: missing`)
        else same(`text/${lang}.json ${page}.${f}`, v, tr[page][f], out, false)
      }
  }
  return out
}
