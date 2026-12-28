// Brings in the country flags: data/flags.json and logos/flags/ from the npm package @thesvg/flags
// (https://thesvg.org/collection/flags), whose drawings come from flag-icons and circle-flags. All of
// it is MIT; the notices that must travel with the files are in THIRD_PARTY_NOTICES.md.
//   npm pack @thesvg/flags && tar xf thesvg-flags-*.tgz      in an empty folder outside the repo
//   node scripts/flags-import.mjs <that folder>/package
//   pnpm --dir scripts/svg optimize                          then the usual build and tests
// Three shapes a flag: <code>.svg is 4:3, <code>-square.svg and <code>-round.svg. The names come in
// seven languages: English as in the package, the others from the Unicode CLDR that Node carries, or
// from OWN below. They are written into the data, so every build and every browser shows the same ones.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const from = process.argv[2] && resolve(process.argv[2]);
if (!from) { console.error("Usage: node scripts/flags-import.mjs <unpacked @thesvg/flags>"); process.exit(1); }
const { FLAGS } = await import(pathToFileURL(join(from, "dist/esm/search.js")).href);

const TAGS = { vi: "vi", ko: "ko", ja: "ja", zh: "zh-Hans", fr: "fr", hi: "hi" };
const cldr = Object.fromEntries(Object.entries(TAGS).map(([l, tag]) => [l, new Intl.DisplayNames([tag], { type: "region", fallback: "none", style: "long" })]));
// Regions CLDR has no name for, and a few of its names that are longer than anyone says.
const OWN = {
  "es-cn": { vi: "Quần đảo Canary", ko: "카나리아 제도", ja: "カナリア諸島", zh: "加那利群岛", fr: "Îles Canaries", hi: "कैनरी द्वीपसमूह" },
  "es-ct": { vi: "Catalunya", ko: "카탈루냐", ja: "カタルーニャ", zh: "加泰罗尼亚", fr: "Catalogne", hi: "कैटलोनिया" },
  "es-ga": { vi: "Galicia", ko: "갈리시아", ja: "ガリシア", zh: "加利西亚", fr: "Galice", hi: "गैलिसिया" },
  "es-ib": { vi: "Quần đảo Baleares", ko: "발레아레스 제도", ja: "バレアレス諸島", zh: "巴利阿里群岛", fr: "Îles Baléares", hi: "बैलेरिक द्वीपसमूह" },
  "es-pv": { vi: "Xứ Basque", ko: "바스크 지방", ja: "バスク地方", zh: "巴斯克地区", fr: "Pays basque", hi: "बास्क देश" },
  "es-vc": { vi: "Cộng đồng Valencia", ko: "발렌시아 지방", ja: "バレンシア州", zh: "巴伦西亚大区", fr: "Communauté valencienne", hi: "वैलेंसियाई समुदाय" },
  "fr-cor": { vi: "Corse", ko: "코르시카", ja: "コルシカ島", zh: "科西嘉", fr: "Corse", hi: "कोर्सिका" },
  "gb-eng": { vi: "Anh (England)", ko: "잉글랜드", ja: "イングランド", zh: "英格兰", fr: "Angleterre", hi: "इंग्लैंड" },
  "gb-sct": { vi: "Scotland", ko: "스코틀랜드", ja: "スコットランド", zh: "苏格兰", fr: "Écosse", hi: "स्कॉटलैंड" },
  "gb-wls": { vi: "Wales", ko: "웨일스", ja: "ウェールズ", zh: "威尔士", fr: "Pays de Galles", hi: "वेल्स" },
  occitania: { vi: "Occitania", ko: "옥시타니아", ja: "オクシタニア", zh: "奥克西塔尼亚", fr: "Occitanie", hi: "ऑक्सिटेनिया" },
  hk: { vi: "Hồng Kông", ko: "홍콩", ja: "香港", zh: "香港", fr: "Hong Kong", hi: "हाँग काँग" },
  eu: { vi: "Liên minh châu Âu" },
  bq: { vi: "Caribe thuộc Hà Lan" },
  tf: { vi: "Lãnh thổ phía Nam thuộc Pháp" },
  gs: { vi: "Nam Georgia và Quần đảo Nam Sandwich" },
  mm: { vi: "Myanmar" },
  mo: { vi: "Ma Cao", ko: "마카오", ja: "マカオ", zh: "澳门", fr: "Macao", hi: "मकाऊ" },
};
// Names Vietnamese readers also search by.
const ALSO = {
  us: ["Mỹ"], gb: ["Anh", "Anh Quốc"], kp: ["Bắc Triều Tiên", "Bắc Hàn"], kr: ["Nam Hàn", "Đại Hàn"], mm: ["Miến Điện"], ci: ["Bờ Biển Ngà"], tl: ["Đông Timor"],
  cz: ["Tiệp", "Cộng hòa Séc"], cy: ["Cyprus"], mn: ["Mông Cổ"], ps: ["Palestine"], sa: ["Ả Rập Saudi"], va: ["Vatican"], za: ["South Africa"], cv: ["Cabo Verde"], eu: ["Châu Âu", "EU"], un: ["LHQ", "UN"],
};
/** The group a flag is listed under: its continent, or what it is when it is not a country's. */
const group = (f) => (f.kind === "organization" ? "organizations" : f.kind === "subdivision" || f.kind === "region" ? "regions" : (f.continent ?? "Europe").toLowerCase().replace(/ /g, "-")); // Kosovo (xk) comes without a continent
const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d");

const out = [], missing = [];
const dir = join(root, "logos/flags");
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
for (const f of [...FLAGS].sort((a, b) => a.code.localeCompare(b.code))) {
  const names = {};
  for (const l of Object.keys(TAGS)) {
    names[l] = OWN[f.code]?.[l] ?? cldr[l].of(f.code.toUpperCase());
    if (!names[l]) missing.push(`${f.code} ${l}`);
  }
  // What is left of the search words once the names, the codes and the colours are taken out. The package's
  // own-language name ("native") is left out: it is one language of several, and wrong for the US, the UK or Taiwan.
  const known = new Set([f.name, ...Object.values(names), f.code, f.code.replace(/-/g, " "), f.alpha3 ?? "", f.numeric ?? "", f.emoji ?? "", ...f.colorNames, "tricolor", "tricolour"].map(fold));
  const aliases = [...new Set([...(ALSO[f.code] ?? []), f.official ?? "", ...f.aliases].map((a) => a.trim()))]
    .filter((a) => a && !known.has(fold(a)) && !/^[0-9a-f]{6}$|^[a-z]{2,3}(-[a-z]+)+$/.test(a) && !f.languages.includes(a) && !/中国台湾|republiek|koninkrijk|gemenebest|emiraat/i.test(a));
  out.push({
    id: `flag-${f.code}`, code: f.code, name: f.name, names, group: group(f),
    alpha3: f.alpha3, numeric: f.numeric, emoji: f.emoji, capital: f.capital,
    ...(f.parent && { parent: f.parent.toLowerCase() }),
    colors: f.colors.map((c) => `#${c.hex.toUpperCase()}`).map((c) => (c === "#000001" ? "#000000" : c)), aliases,
  });
  for (const [folder, suffix] of [["4x3", ""], ["1x1", "-square"], ["circle", "-round"]]) {
    const svg = readFileSync(join(from, "dist/svg", folder, `${f.code}.svg`), "utf8").trim();
    // The package's ids are one letter: two flags inline on a page would borrow each other's clips.
    const own = `${f.code}${suffix}-`;
    const safe = svg.replace(/\sid="([^"]+)"/g, ` id="${own}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${own}$1)`).replace(/href="#([^"]+)"/g, `href="#${own}$1"`);
    writeFileSync(join(dir, `${f.code}${suffix}.svg`), safe + "\n");
  }
}
if (missing.length) { console.error(`No name for ${missing.join(", ")}: add it to OWN.`); process.exit(1); }
writeFileSync(join(root, "data/flags.json"), `[\n${out.map((e) => " " + JSON.stringify(e)).join(",\n")}\n]\n`);
console.log(`${out.length} flags, ${out.length * 3} files`);
