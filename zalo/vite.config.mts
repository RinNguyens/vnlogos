// The official ZMP template's Vite set-up (zmp-vite-plugin + React), plus two links into the repo:
// the card layouts are imported from the website as they are (web/src/lib/stand.ts, lixi.ts), and
// the VietQR builder is the package's own build (dist/vietqr.js, via web/src/lib/vietqr.ts).
import { createRequire } from "node:module"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import zaloMiniApp from "zmp-vite-plugin"
import react from "@vitejs/plugin-react"

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, "..")
const require = createRequire(import.meta.url)

// https://vitejs.dev/config/
export default () => {
  return defineConfig({
    root: "./src",
    base: "",
    plugins: [zaloMiniApp(), react()],
    build: {
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: [
        // web/src/lib/stand.ts imports "@/lib/vietqr" (the website's alias).
        { find: /^@\/lib\/vietqr$/, replacement: resolve(repo, "web/src/lib/vietqr.ts") },
        // The website's files sit outside this package, so their bare imports resolve from here.
        { find: /^uqr$/, replacement: require.resolve("uqr") },
        { find: /^@web\/(.*)$/, replacement: `${resolve(repo, "web/src/lib")}/$1` },
      ],
    },
    server: {
      fs: { allow: [repo] },
    },
  })
}
