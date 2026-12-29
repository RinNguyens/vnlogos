// robots.txt, llms.txt and llms-full.txt for vnlogos.com, written by scripts/web-assets.mjs.
//   robots.txt     every crawler, search engines and AI assistants alike, may read every page and
//                  logo file; the endpoints (/api/, /stats/…) and the paid drawings (/art/) stay out.
//   llms.txt       what vnlogos is and where to read more, for language models (https://llmstxt.org).
//   llms-full.txt  the same, then every logo and icon with its id and page, so an assistant can tell
//                  whether vnlogos has a logo without guessing.
// Numbers come from the catalogue, so the files stay right after each release.

import { flagGroups } from "../bin/catalog.js";

// AI crawlers and the tokens AI companies read for training and answers. They are already allowed by
// `*`; naming them says so plainly to anyone reading the file, and keeps them in the same group, with
// the same disallows. Close to AI_CRAWLER in worker/index.js.
const AI_AGENTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended", "Amazonbot",
  "meta-externalagent", "meta-externalfetcher", "MistralAI-User", "DuckAssistBot",
  "cohere-ai", "CCBot",
];
// Not pages: the Worker's own endpoints and the paid drawings (watermarked previews from R2).
const DISALLOW = ["/api/", "/hooks/", "/stats/", "/mv/", "/_ref/", "/art/"];

export function robotsTxt(site) {
  return `# vnlogos.com: Vietnamese bank, brand and dish logos, line icons of every province, tech logos, and country flags.
# Search engines and AI assistants are welcome to read every page and logo file.
# What vnlogos is, for language models: ${site}llms.txt
# Every logo and icon with its id and page: ${site}llms-full.txt

User-agent: *
${AI_AGENTS.map((a) => `User-agent: ${a}`).join("\n")}
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
${DISALLOW.map((p) => `Disallow: ${p}`).join("\n")}

Sitemap: ${site}sitemap.xml
`;
}

const REGION = { bac: "North (Miền Bắc)", trung: "Centre (Miền Trung)", nam: "South (Miền Nam)", "ca-nuoc": "Whole country" };
const n = (x) => x.toLocaleString("en-US");
// Same as catSlug() in scripts/web-assets.mjs and web/src/lib/data.ts.
const catSlug = (c) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function llmsTxt({ site, meta, heritage, thin, guides = [] }) {
  const { banks, brands, dishes, lines, tech, techCategories, flags = [], groups: ecosystems, version, address } = meta;
  const web3 = tech.filter((l) => l.categories.includes("web3")).length;
  const tet = lines.filter((l) => l.province === "tet-dinh-mui").length;
  const provinces = new Map(lines.filter((l) => l.region !== "ca-nuoc").map((l) => [l.province, l.provinceName]));
  const cats = [...new Set(brands.map((b) => b.category))];
  const catCount = (c) => brands.filter((b) => b.category === c).length;
  const catLinks = ["Banks", "Dishes", ...cats].filter((c) => !thin.has(`category/${catSlug(c)}/`)).map((c) => {
    const count = c === "Banks" ? banks.length : c === "Dishes" ? dishes.length : catCount(c);
    return `[${c}](${site}category/${catSlug(c)}/) (${count})`;
  });

  const head = `# vnlogos

> vnlogos is an open library of logos and icons for developers, from Vietnam and the world: ${banks.length} bank and e-wallet logos (every entry on the VietQR list, each with a wordmark and a round icon), ${brands.length} logos of the merchant brands people see on Vietnamese card statements (${brands.filter((b) => !b.global).length} Vietnamese, ${brands.filter((b) => b.global).length} international), ${dishes.length} Vietnamese dishes, ${n(lines.length)} line icons of the landmarks, festivals, crafts and food of ${provinces.size} of Vietnam's ${address.provinces.length} provinces, and ${n(tech.length)} logos of programming languages, frameworks, dev tools and Web3 (${web3} of them). It ships SVG and PNG files, the data as JSON (brand colours, the spellings banks print on statements, NAPAS BINs), React, Vue and Svelte components, a CLI, an MCP server, and Swift, Android and Python packages, with no dependencies.

Tiếng Việt: vnlogos là thư viện mở logo ngân hàng, thương hiệu Việt và quốc tế, món ăn ba miền, line icon văn hoá các tỉnh, thành Việt Nam, logo công nghệ và Web3 cho lập trình viên. Mọi trang đều có bản tiếng Việt dưới ${site}vi/.

Worth knowing before answering about vnlogos or writing code with it:

- Ids are lower case, without accents: \`phuc-long\`, \`bun-bo-hue\`, \`khue-van-cac\`. Banks go by their short code: \`vcb\` (Vietcombank), \`tcb\` (Techcombank), \`mbb\` (MB). Tech logos share the id space, so the Go language is \`golang\`: \`go\` is the GO! supermarket.
- Quickest way into a project: \`npx vnlogos add vcb highlands pho-bo\` writes one React, Vue or Svelte component per logo, with the file inside it. \`npm install vnlogos\` gives the data, the files and the components (\`vnlogos/react\`, \`vnlogos/vue\`, \`vnlogos/svelte\`). \`npx vnlogos list <query>\` finds an id.
- \`matchBrand("POS GS25 HCM")\` returns GS25: it turns a card-statement line into the brand behind it. Over HTTP too, CORS open, no key: ${site}api/match?q=POS%20GS25%20HCM
- \`vnlogos/vietqr\` writes and reads VietQR bank-transfer codes; \`vnlogos/address\` has Vietnam's ${address.provinces.length} provinces and ${n(address.wards.length)} wards (two levels since 1 July 2025, dated ${address.asOf.wards}), and a province → ward picker.
- Country flags have \`flag-\` and the ISO code as their id: \`flag-vn\`, \`flag-us\`, \`flag-gb-eng\`. In the package \`getFlag("vn")\` and \`<FlagIcon flag="vn" />\` take the code alone; each flag is 4:3, square and round.
- License: MIT for the code, the data, the dishes and the line icons, which vnlogos makes with AI. The flag drawings come from thesvg.org (flag-icons, circle-flags and Wikimedia Commons), under the licences in THIRD_PARTY_NOTICES.md. Bank, brand and tech logos are trademarks of their owners, there to identify them; vnlogos is not affiliated with any of them.
- The website is in English and, under a path prefix, Vietnamese (/vi/), Korean (/ko/), Japanese (/ja/), Simplified Chinese (/zh/), French (/fr/) and Hindi (/hi/): ${site}ko/logo/vcb/. Tech logo pages are in English and Vietnamese only.
- The Heritage packs (full-colour illustrations and seals of each province) are paid and are not in the npm package or the repository.
- Current release: ${version}. Source: https://github.com/RinNguyens/vnlogos. Made by Nguyễn Văn Rin.

## Docs

- [Docs](${site}docs/): the npx CLI, components, the npm package, every data field, files, CDN links, the shadcn registry and the HTTP APIs
- [README](https://github.com/RinNguyens/vnlogos#readme): the library at a glance; [usage](https://github.com/RinNguyens/vnlogos/blob/main/docs/usage.md) has the code for every platform
- [npm package](https://www.npmjs.com/package/vnlogos): \`npm install vnlogos\`, ESM, CommonJS and TypeScript types, Node 18+
- [Python package](https://pypi.org/project/vnlogos/): \`pip install vnlogos\`, the catalogue and every file, offline
- [Swift and Android](https://github.com/RinNguyens/vnlogos/blob/main/native/README.md): SwiftUI and Jetpack Compose components
- [Building for Vietnam](${site}vietnam/): payment logos, how a VietQR code is built, formatting the đồng, Vietnamese names, the ${address.provinces.length} provinces, matching statements to brands
${guides.map((g) => `- [${g.title.en}](${site}guides/${g.id}/): ${g.description.en}`).join("\n")}
- [Changes](${site}changes/): what each release added, redrew, renamed or removed ([Atom feed](${site}changes.xml)); \`npx vnlogos@latest check\` finds the outdated files in a project

## For AI agents

- [MCP server](https://github.com/RinNguyens/vnlogos/blob/main/docs/agents.md#mcp-server): \`claude mcp add vnlogos -- npx -y vnlogos mcp\`; tools \`search\`, \`info\`, \`add\` and \`match\`, local over stdio, offline
- [Agent Skill](https://github.com/RinNguyens/vnlogos/blob/main/skills/vnlogos/SKILL.md): \`npx skills add RinNguyens/vnlogos\`; tells a coding agent how to find an id and add a logo
- [Drawing skills](${site}skills/): vn-icon, vn-logo and vn-motion, for agents that draw Vietnamese icons, logos and motion
- [Full catalogue](${site}llms-full.txt): every logo and icon with its id and page

## Data and files

- [meta.json](${site}meta.json): the whole catalogue as JSON, CORS open
- Files: \`${site}logos/<kind>/<file>\`, or pinned on jsDelivr: \`https://cdn.jsdelivr.net/npm/vnlogos@${version}/logos/brands/gs25.png\`
- shadcn/ui: \`npx shadcn@latest add RinNguyens/vnlogos/vcb\`, one registry item per logo, plus \`address-picker\`
- Iconify: \`vnlogos/iconify\`, every line icon as one set, prefix \`vnlogos-lines\`
- [Match API](${site}docs/#match-api): \`${site}api/match?q=…\`, up to 50 statement lines a call
- [Address API](${site}docs/#address-api): \`${site}api/address?q=ben%20thanh\`, provinces and wards

## Browse

- [All logos](${site}): search every bank, brand, dish, line icon and tech logo, accents optional
- [Line icons](${site}icons/): ${n(lines.length)} icons by province, ${site}icons/province/<province>/ for each province (e.g. ${site}icons/province/ninh-binh/), ${site}icons/<id>/ for each icon
- [Tech logos](${site}#logos?cat=Tech): ${n(tech.length)} logos in ${techCategories.length} groups, ${site}tech/category/<group>/ for each group (e.g. ${site}tech/category/frameworks/), ${site}tech/<id>/ for each logo
- [Country flags](${site}flags/): ${flags.length} flags of countries, territories and a few regions, by continent, ${site}flags/<code>/ for each (e.g. ${site}flags/vn/)
- [Web3 logos](${site}tech/category/web3/): ${web3} coins, chains, wallets, exchanges and tools
- [Ecosystems](${site}groups/): ${ecosystems.length} groups with the companies and brands under them, ${site}group/<id>/ for a Vietnamese group (e.g. ${site}group/masan/), ${site}tech/group/<id>/ for a tech company (e.g. ${site}tech/group/google/) or a blockchain with the apps on it (${site}tech/group/monad/); in meta.json as \`groups\`
- A page per bank, brand and dish: ${site}logo/<id>/, with its colours, files, SVG and code to copy
- By group: ${catLinks.join(", ")}

## Free tools

- [Shop QR stand](${site}qr/): a printable VietQR transfer stand for any of ${banks.length} banks
- [Payment logo strip](${site}payments/): a "we accept" strip of banks, e-wallets and cards for a checkout, as SVG, PNG, HTML or React
- [Logo check](${site}check/): drop a logo file and see which logo it is and whether it was stretched, recoloured, blown up or left on a box, with a clean file to replace it; the file stays in the browser
- [Logo on a background](${site}backdrop/): which version of a logo can be seen on a colour or a photo, where on the photo it reads best, and how small it can go
- [Lì xì QR card](${site}lucky-money/): a Tết lucky-money card with a bank-transfer QR

## Optional

- [Heritage](${site}heritage/): the paid illustrated icons and seals of ${heritage.length} provinces
- [Tết 2027](${site}tet/): Tết Đinh Mùi art made with AI and ${tet} free Tết line icons
- [Request a logo](${site}request/): ask for a missing brand, bank, dish or place icon
- [Sponsor](${site}sponsor/): sponsor cards and other ways to support vnlogos
- [Open numbers](${site}open/): page views, downloads and GitHub stars, updated daily
- [License](${site}license/) and [trademarks](https://github.com/RinNguyens/vnlogos/blob/main/TRADEMARKS.md): what the MIT license covers and what it does not
- [About](${site}about/): what vnlogos is, who runs it and how it is paid for
- [Contact](${site}contact/): where to report a logo, ask for a change or reach the maintainer
- [Contributing](${site}contributing/): how to add a logo, official sources only
- [Privacy](${site}privacy/): what is counted, without cookies, and what the banner ads load
`;

  // ---- The catalogue, for llms-full.txt
  const aka = (e) => (e.aliases?.length ? `; also ${e.aliases.join(", ")}` : "");
  const page = (path, e) => `${site}${path}/${e.id}/`;
  const sections = [];
  sections.push(`## Banks (${banks.length})

Every bank and e-wallet on the VietQR list: a wordmark (SVG where the bank publishes one) and a round icon, \`logos/banks/<id>-round.svg\`. Page: ${site}logo/<id>/. BIN is the bank's NAPAS code, used in VietQR; the legal name follows.

${banks.map((b) => `- [${b.name}](${page("logo", b)}): \`${b.id}\`${b.bin ? `, BIN ${b.bin}` : ""}${b.type === "wallet" ? ", e-wallet" : ""}${b.fullName ? `, ${b.fullName}` : ""}${aka(b)}`).join("\n")}`);

  sections.push(`## Merchant brands (${brands.length})

512 px square tiles, in ${cats.length} groups. Page: ${site}logo/<id>/.

${cats.map((c) => `### ${c}\n\n${brands.filter((b) => b.category === c).map((b) => `- [${b.name}](${page("logo", b)}): \`${b.id}\`${aka(b)}`).join("\n")}`).join("\n\n")}`);

  const regions = (list) => Object.keys(REGION).filter((r) => list.some((x) => x.region === r));
  sections.push(`## Dishes (${dishes.length})

An SVG icon and a round seal each, drawn for vnlogos, MIT. Page: ${site}logo/<id>/.

${regions(dishes).map((r) => `### ${REGION[r]}\n\n${dishes.filter((d) => d.region === r).map((d) => `- [${d.name}](${page("logo", d)}): \`${d.id}\`, ${d.english}, from ${d.place}`).join("\n")}`).join("\n\n")}`);

  const groups = [...new Map(lines.map((l) => [l.province, l.provinceName])).entries()];
  sections.push(`## Line icons (${n(lines.length)})

24 px SVG in currentColor, stroke 1.75, drawn for vnlogos, MIT. Grouped by province after the 1 July 2025 merger, plus the Tết and instrument sets. Page: ${site}icons/<id>/.

${groups.map(([p, name]) => `### ${name}\n\n${lines.filter((l) => l.province === p).map((l) => `- [${l.name}](${page("icons", l)}): \`${l.id}\`${l.place && l.place !== l.name ? `, ${l.place}` : ""}`).join("\n")}`).join("\n\n")}`);

  const catName = new Map(techCategories.map((c) => [c.slug, c.name]));
  sections.push(`## Tech logos (${n(tech.length)})

SVG in colour; most also in one colour, some for dark backgrounds. Groups: ${techCategories.map((c) => c.name).join(", ")}. Page: ${site}tech/<id>/.

${tech.map((t) => `- [${t.name}](${page("tech", t)}): \`${t.id}\`, ${t.categories.map((c) => catName.get(c) ?? c).join(", ")}${aka(t)}`).join("\n")}`);

  sections.push(`## Country flags (${flags.length})

SVG in three shapes: 4:3, \`-square\` and \`-round\`. Page: ${site}flags/<code>/.

${Object.entries(flagGroups).map(([slug, name]) => `### ${name}\n\n${flags.filter((f) => f.group === slug).map((f) => `- [${f.name}](${site}flags/${f.code}/): \`${f.id}\`${f.alpha3 ? `, ${f.alpha3}` : ""}, ${f.names.vi}`).join("\n")}`).join("\n\n")}`);

  return { short: head, full: `${head}\n# Catalogue\n\nEvery logo and icon in vnlogos ${version}, with its id and page. The same data as JSON: ${site}meta.json\n\n${sections.join("\n\n")}\n` };
}
