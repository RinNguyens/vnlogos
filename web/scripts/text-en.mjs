// The English text pages (src/content/text-pages.ts, TEXT_EN) as JSON, the source the dictionary
// languages translate into src/content/text/<lang>.json. The counts that change with each release
// ("Bank logos (48)") are written as {{banks}}, {{brands}}, {{dishes}} and {{lines}}, which
// text-pages.ts fills in again. Run after changing the English pages:
//
//   node scripts/text-en.mjs > src/content/text/en.json
import { createServer } from "vite"

const server = await createServer({ configFile: false, root: new URL("..", import.meta.url).pathname, logLevel: "silent", server: { middlewareMode: true }, appType: "custom",
  resolve: { alias: { "@": new URL("../src", import.meta.url).pathname } } })
try {
  const { TEXT_EN } = await server.ssrLoadModule("/src/content/text-pages.ts")
  const { banks, brands, dishes, lineCount } = await server.ssrLoadModule("/src/lib/data.ts")
  const counts = { banks: banks.length, brands: brands.length, dishes: dishes.length, lines: lineCount }
  const out = {}
  for (const [slug, page] of Object.entries(TEXT_EN)) {
    const { slug: _, ...rest } = page
    out[slug] = Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, Object.entries(counts).reduce((s, [name, n]) => s.replaceAll(`(${n})`, `({{${name}}})`), v)]))
  }
  process.stdout.write(JSON.stringify(out, null, 1) + "\n")
} finally {
  await server.close()
}
