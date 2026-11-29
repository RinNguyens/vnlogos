// The old address, rinnguyens.github.io/vnlogos/, on GitHub Pages: the files people link to
// (logos, the shadcn registry, meta.json) as they are, and every page as a redirect to the same
// page on vnlogos.com, so old links and shadcn URLs keep working.
//   node scripts/pages-mirror.mjs   (after `npm run site`) → _site/
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const built = join(root, "web/dist/client");
const out = join(root, "_site");
const SITE = "https://vnlogos.com/";
const { pages } = JSON.parse(readFileSync(join(root, "web/src/generated/site.json"), "utf8"));

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const d of ["logos", "thumbs", "svg", "r", "assets"]) cpSync(join(built, d), join(out, d), { recursive: true });
for (const f of ["meta.json", "favicon.ico", "robots.txt", ".nojekyll"]) cpSync(join(built, f), join(out, f));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const redirect = (to) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>vnlogos</title>
<link rel="canonical" href="${esc(to)}"><meta http-equiv="refresh" content="0; url=${esc(to)}">
<meta name="robots" content="noindex"></head>
<body><p>vnlogos has moved to <a href="${esc(to)}">${esc(to)}</a>.</p>
<script>location.replace(${JSON.stringify(to)} + location.hash)</script></body></html>
`;
const paths = pages.flatMap((p) => [p, `vi/${p}`]);
for (const p of paths) {
  mkdirSync(join(out, p), { recursive: true });
  writeFileSync(join(out, p, "index.html"), redirect(`${SITE}${p}`));
}
writeFileSync(join(out, "404.html"), redirect(SITE));
console.log(`_site: ${paths.length} redirects to ${SITE}, plus logos, thumbs, svg, r/ and meta.json`);
