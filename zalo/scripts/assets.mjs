// Writes src/generated/ from the repo: the banks (with their BIN, colour and logo) and the line
// icons for the card frames, so the mini app carries every picture it draws and asks no server for
// anything. Run by `npm install`, `npm start` and `npm run build`; src/generated/ is not in git.
//
// Sources, all in this repo and all published under the npm package already:
//   ../dist/meta.json   the package build (node ../scripts/build.mjs), run here when missing
//   ../logos/banks/     bank logos (trademarks of the banks: see ../TRADEMARKS.md)
//   ../logos/lines/     the free line icons (MIT)
// Nothing comes from ../premium/ (the paid heritage art, private): the guard below stops the build
// if a path ever points there.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const app = resolve(here, "..")
const root = resolve(app, "..")
const gen = join(app, "src/generated")

if (!existsSync(join(root, "dist/meta.json")) || !existsSync(join(root, "dist/vietqr.js"))) {
  console.log("zalo: building the package first (node scripts/build.mjs in the repo root)")
  execFileSync(process.execPath, [join(root, "scripts/build.mjs")], { cwd: root, stdio: "inherit" })
}
const meta = JSON.parse(readFileSync(join(root, "dist/meta.json"), "utf8"))

const guard = (p) => {
  if (/(^|[\\/])premium([\\/]|$)/.test(p)) throw new Error(`zalo: ${p} is in premium/, which never ships`)
  return p
}

rmSync(gen, { recursive: true, force: true })
mkdirSync(join(gen, "banks"), { recursive: true })
mkdirSync(join(gen, "frames"), { recursive: true })

// Banks: the ones with a colour logo, in the package's order. The logo is copied next to the list
// so Vite bundles it (src/lib/banks.ts imports them with import.meta.glob).
const banks = meta.banks.filter((b) => b.logos?.color).map((b) => {
  const f = b.logos.color
  const name = f.file.replace(/^banks\//, "")
  copyFileSync(guard(join(root, "logos", f.file)), join(gen, "banks", name))
  return { id: b.id, name: b.name, bin: b.bin, color: b.color, logo: name, ratio: +(f.width / f.height).toFixed(4) }
})
writeFileSync(join(gen, "banks.json"), JSON.stringify(banks))

// Line icons, one file per frame: each province's set and the Tết set. A frame is loaded only
// when it is picked, so the first screen stays small.
const sets = new Map()
for (const l of meta.lines) {
  const key = l.province.startsWith("tet-") ? "tet" : l.region === "ca-nuoc" ? null : l.province
  if (!key) continue
  if (!sets.has(key)) sets.set(key, { id: key, name: l.provinceName.replace(/ mới$/, ""), icons: [] })
  sets.get(key).icons.push(readFileSync(guard(join(root, "logos", l.logo.file)), "utf8").trim())
}
for (const s of sets.values()) writeFileSync(join(gen, "frames", `${s.id}.json`), JSON.stringify(s.icons))
const provinces = [...sets.values()].filter((s) => s.id !== "tet").map(({ id, name }) => ({ id, name }))
  .sort((a, b) => a.name.localeCompare(b.name, "vi"))
writeFileSync(join(gen, "provinces.json"), JSON.stringify(provinces))

console.log(`zalo: ${banks.length} banks, ${provinces.length} provinces and the Tết set in src/generated/`)
