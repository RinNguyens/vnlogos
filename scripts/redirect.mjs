// Writes _redirect/: what the old address, rinnguyens.github.io/vnlogos/, serves now that the
// website lives at vnlogos.com. Every page sends the visitor to the same path on vnlogos.com.
// The shadcn registry files (r/*.json) are copied as they are, so `npx shadcn add` with an old
// URL keeps working: a CLI cannot follow a page redirect. Run after `npm run site`.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "web/dist/client");
const out = join(root, "_redirect");
const TO = "https://vnlogos.com";
const BASE = "/vnlogos";

if (!existsSync(join(site, "r"))) throw new Error("web/dist/client/r is missing: run `npm run site` first");

// Same path on vnlogos.com, without the /vnlogos base; query and hash are kept.
const script = `(function(){var p=location.pathname.replace(/^${BASE.replace("/", "\\/")}(?=\\/|$)/,"")||"/";location.replace("${TO}"+p+location.search+location.hash);})();`;
const page = (canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>vnlogos has moved to vnlogos.com</title>
<meta name="robots" content="noindex">
${canonical ? `<link rel="canonical" href="${TO}/">\n` : ""}<script>${script}</script>
<noscript><meta http-equiv="refresh" content="0; url=${TO}/"></noscript>
<style>body{font:16px/1.5 system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#1a1410;color:#f6eedf}a{color:#e7b14c}</style>
</head>
<body>
<p>vnlogos has moved to <a href="${TO}/">vnlogos.com</a>. · vnlogos đã chuyển sang <a href="${TO}/vi/">vnlogos.com</a>.</p>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), page(true));
writeFileSync(join(out, "404.html"), page(false)); // GitHub Pages serves this for every other path
writeFileSync(join(out, ".nojekyll"), "");
cpSync(join(site, "r"), join(out, "r"), { recursive: true });
console.log(`_redirect: index and 404 send ${BASE}/* to ${TO}/*, plus the shadcn registry (r/)`);
