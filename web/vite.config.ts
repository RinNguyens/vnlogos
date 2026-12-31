// vnlogos.com: TanStack Start, prerendered to static HTML (dist/client/), served by the
// Cloudflare Worker in ../worker/ (and mirrored on GitHub Pages).
// Run `npm run web:assets` in the repository root first: it writes public/ files and src/generated/.
import { createReadStream, existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import type { Plugin } from "vite"
import { defineConfig } from "vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const { pages, hidden = [] } = JSON.parse(readFileSync(new URL("./src/generated/pages.json", import.meta.url), "utf8")) as { pages: string[]; hidden?: string[] }
// The pages that are only in English and Vietnamese; the rest are in Korean, Japanese, Chinese, French and Hindi too (src/lib/wide.ts).
const duoOnly: string[] = JSON.parse(readFileSync(new URL("./src/i18n/duo-only.json", import.meta.url), "utf8"))
const wide = [...pages, ...hidden].filter((p) => !duoOnly.some((d) => p.startsWith(d)))

// In `pnpm dev`, /art/* comes from ../art/ when the file is there (new previews show before
// `node scripts/art-push.mjs`), and from the live site otherwise.
const ART_TYPES: Record<string, string> = { svg: "image/svg+xml", png: "image/png", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg" }
const localArt = (): Plugin => ({
  name: "vnlogos-local-art",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url?.split("?")[0] ?? ""
      const m = path.match(/^\/art\/((?:[a-z0-9-]+\/)*[a-z0-9-]+\.(svg|png|webp|jpe?g))$/)
      const file = m && new URL(`../art/${m[1]}`, import.meta.url)
      if (!m || !file || !existsSync(file) || !statSync(file).isFile()) return next()
      res.setHeader("content-type", ART_TYPES[m[2]])
      createReadStream(file).pipe(res)
    })
  },
})

// /svg/banks/* and /svg/brands/* are read by the Worker from packs (../worker/svg-packs.js): in `pnpm dev`
// they come from the files the packs are made of, ../extra/logos/. The brand tiles and line icons changed since
// the release, which _redirects answers from logos/_/ (../scripts/web-assets.mjs), come from ../logos/.
const localSvg = (): Plugin => ({
  name: "vnlogos-local-svg",
  apply: "serve",
  configureServer(server) {
    const extra = new URL("../extra/logos/", import.meta.url)
    server.middlewares.use((req, res, next) => {
      const own = req.url?.split("?")[0].match(/^\/logos\/((?:brands|lines)\/[a-z0-9][a-z0-9.-]*\.(svg|png))$/)
      const at = own && new URL(`../logos/${own[1]}`, import.meta.url)
      if (own && at && existsSync(at)) {
        res.setHeader("content-type", own[2] === "svg" ? "image/svg+xml" : "image/png")
        createReadStream(at).pipe(res)
        return
      }
      const m = req.url?.split("?")[0].match(/^\/svg\/(banks|brands)\/([a-z0-9][a-z0-9.-]*)\.svg$/)
      if (!m) return next()
      const file = m[2].endsWith("-wordmark") ? new URL(`../logos/brands/${m[2]}.svg`, import.meta.url) : (m[1] === "banks" ? ["ngan-hang"] : readdirSync(extra))
        .map((g) => new URL(`${g}/${m[2]}${m[1] === "banks" ? "" : "-tile"}.svg`, extra)).find((f) => existsSync(f))
      if (!file || !existsSync(file)) return next()
      res.setHeader("content-type", "image/svg+xml")
      createReadStream(file).pipe(res)
    })
  },
})

// `wrangler dev` for /api, /hooks and /strip.svg; WORKER_DEV=http://127.0.0.1:<port> points at another one.
const WORKER = process.env.WORKER_DEV || "http://127.0.0.1:8788"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  // The day of the build (YYYY-MM-DD, local time), the same in the prerender and in the browser:
  // dated things on the page (the sponsor launch offer) start from it, then follow the visitor's clock.
  define: { __BUILD_DAY__: JSON.stringify(new Date().toLocaleDateString("sv-SE")) },
  // /art/* is served by the Worker from R2, not from public/: in `pnpm dev` it comes from the live site.
  // /api and /hooks (sponsor cards, worker/sponsor.js, the numbers of /open/) and /strip.svg (the
  // payment strip image, worker/strip.js) go to `wrangler dev` (WORKER).
  server: {
    port: 3000,
    proxy: {
      "/art": { target: "https://vnlogos.com", changeOrigin: true },
      "/api": { target: WORKER },
      "/hooks": { target: WORKER },
      // Signing in (worker/auth.js); run `wrangler dev` with AUTH_ORIGIN set to this server's origin.
      "/auth": { target: WORKER },
      "/strip.svg": { target: WORKER },
      // The private stats pages' data (the pages themselves come from here, unlocked).
      "^/stats/(sites/|orders/|searches/)?api": { target: WORKER },
    },
  },
  // The prerender (`vite build`) starts this preview server and fetches every page from it. With
  // the default host, `localhost`, macOS binds it to ::1 only, and fetch tries ::1 and 127.0.0.1
  // with a 250–500 ms timer per address. Rendering pages keeps the event loop busy past that timer,
  // so fetch gives up on ::1, gets ECONNREFUSED on 127.0.0.1, and the build dies. An IP gives fetch
  // one address and no timer.
  preview: { host: "127.0.0.1" },
  plugins: [
    localArt(),
    localSvg(),
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true, failOnError: true, autoStaticPathsDiscovery: false },
      pages: [
        // Every page in English and in Vietnamese, and all but Tech and the private pages in the dictionary languages.
        ...[...pages, ...hidden].flatMap((p) => [`/${p}`, `/vi/${p}`]).map((path) => ({ path })),
        ...wide.flatMap((p) => ["ko", "ja", "zh", "fr", "hi"].map((l) => ({ path: `/${l}/${p}` }))),
        { path: "/stats/" },
        { path: "/stats/login/" },
        { path: "/stats/orders/" },
        { path: "/stats/searches/" },
        { path: "/stats/sites/" },
        // The 404 page in each language: Cloudflare serves the nearest 404.html for a missing path.
        ...["", "vi/", "ko/", "ja/", "zh/", "fr/", "hi/"].map((l) => ({ path: `/${l}404`, prerender: { enabled: true, outputPath: `/${l}404.html` } })),
      ],
    }),
    viteReact(),
  ],
})
