// vnlogos.com: TanStack Start, prerendered to static HTML (dist/client/), served by the
// Cloudflare Worker in ../worker/ (and mirrored on GitHub Pages).
// Run `npm run web:assets` in the repository root first: it writes public/ files and src/generated/.
import { readFileSync } from "node:fs"
import { defineConfig } from "vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const { pages } = JSON.parse(readFileSync(new URL("./src/generated/site.json", import.meta.url), "utf8")) as { pages: string[] }

export default defineConfig({
  resolve: { tsconfigPaths: true },
  // /art/* is served by the Worker from R2, not from public/: in `pnpm dev` it comes from the live site.
  server: { port: 3000, proxy: { "/art": { target: "https://vnlogos.com", changeOrigin: true } } },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true, failOnError: true, autoStaticPathsDiscovery: false },
      pages: [
        // Every page in English and in Vietnamese.
        ...pages.flatMap((p) => [`/${p}`, `/vi/${p}`]).map((path) => ({ path })),
        { path: "/stats/" },
        { path: "/stats/login/" },
        { path: "/404", prerender: { enabled: true, outputPath: "/404.html" } },
      ],
    }),
    viteReact(),
  ],
})
