// The last step of `npm run site`: the pages in Korean, Japanese, Chinese, French and Hindi go from one
// file each into packs, web/dist/client/_pages/<lang>-<key>.bin, which worker/page-packs.js reads (it
// also says why). Each language keeps its 404.html as a file. web/scripts/site-check.mjs reads both.
// Run again on a site already packed, it does nothing.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzip } from "node:zlib";
import { PACKED_LANGS, PAGE_DIR, packPages } from "../worker/page-packs.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "web/dist/client");
const out = join(dist, PAGE_DIR);
const zip = promisify(gzip);
/** What a pack must stay under: far below the 25 MiB Cloudflare takes, and quick for the Worker to read. */
const MAX = 4 * 1024 * 1024;

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

let pages = 0, packs = 0, largest = 0;
for (const lang of PACKED_LANGS) {
  const dir = join(dist, lang);
  if (!existsSync(dir)) throw new Error(`web/dist/client/${lang} is missing: run \`npm run site\``);
  const list = files(dir).filter((f) => f.endsWith(`${sep}index.html`)).sort();
  if (!list.length) continue;
  const entries = [];
  // A few at a time: gzip runs on threads, and the pages are ~200 KB each.
  for (let i = 0; i < list.length; i += 32) {
    entries.push(...await Promise.all(list.slice(i, i + 32).map(async (file) => {
      const html = readFileSync(file);
      const name = relative(dir, file).split(sep).join("/").replace(/index\.html$/, "");
      return [name, await zip(html, { level: 9 }), `"${createHash("sha256").update(html).digest("hex").slice(0, 32)}"`];
    })));
  }
  mkdirSync(out, { recursive: true });
  for (const [name, bytes] of packPages(lang, entries)) {
    if (bytes.length > MAX) throw new Error(`${PAGE_DIR}${name} is ${bytes.length} bytes: raise BITS in worker/page-packs.js`);
    writeFileSync(join(out, name), bytes);
    largest = Math.max(largest, bytes.length);
    packs++;
  }
  // Only once every page is in a pack: what is left of the folder is its 404.html.
  const kept = files(dir).filter((f) => !f.endsWith(`${sep}index.html`)).map((f) => [f, readFileSync(f)]);
  rmSync(dir, { recursive: true });
  for (const [file, bytes] of kept) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, bytes); }
  pages += list.length;
}
console.log(pages ? `page packs: ${pages} pages in ${packs} packs, the largest ${Math.round(largest / 1024)} KB` : "page packs: the pages are in packs already");
