<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/drum-512-light.png">
    <img src=".github/readme/drum-512.png" width="112" height="112" alt="vnlogos: a Đông Sơn bronze drum">
  </picture>
</p>

<h1 align="center">vnlogos</h1>

<p align="center">
  <b>Vietnamese logos, dishes and line icons for developers.</b><br>
  <i>Logo ngân hàng, thương hiệu, món ăn và line icon văn hoá Việt.</i>
</p>

<p align="center">
  <a href="https://vnlogos.com/"><img src="https://img.shields.io/badge/website-vnlogos.com-e7b14c" alt="Website: vnlogos.com"></a>
  <a href="https://www.npmjs.com/package/vnlogos"><img src="https://img.shields.io/npm/v/vnlogos?color=e7b14c&label=npm" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/vnlogos"><img src="https://img.shields.io/npm/dm/vnlogos?color=3c2e24&label=downloads" alt="npm downloads"></a>
  <a href="#swift-and-android"><img src="https://img.shields.io/github/v/tag/RinNguyens/vnlogos?sort=semver&label=Swift%20Package&logo=swift&logoColor=white&color=e7b14c" alt="Swift Package: iOS, macOS, tvOS, watchOS, visionOS"></a>
  <a href="https://jitpack.io/#RinNguyens/vnlogos"><img src="https://img.shields.io/jitpack/version/com.github.RinNguyens/vnlogos?label=Android&logo=android&logoColor=white&color=3c2e24" alt="Android library on JitPack"></a>
  <a href="https://github.com/RinNguyens/vnlogos/actions/workflows/ci.yml"><img src="https://github.com/RinNguyens/vnlogos/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-d8402c" alt="MIT license for code and data"></a>
  <img src="https://img.shields.io/badge/dependencies-0-3c2e24" alt="No dependencies">
</p>

<p align="center">
  <a href="https://vnlogos.com/"><b>vnlogos.com</b></a> ·
  <a href="https://vnlogos.com/icons/">Line icons</a> ·
  <a href="https://vnlogos.com/di-san/">Heritage</a> ·
  <a href="https://vnlogos.com/docs/">Docs</a> ·
  <a href="https://www.npmjs.com/package/vnlogos">npm</a> ·
  <a href="#swift-and-android">Swift &amp; Android</a> ·
  <a href="#python">Python</a> ·
  <a href="#tiếng-việt">Tiếng Việt</a>
</p>

<p align="center">
  <a href="https://vnlogos.com/"><img src=".github/readme/readme-website.jpg" width="820" alt="The vnlogos.com home page: Vietnamese logos and icons, ready for your app. A search box, an install snippet for npm, pnpm, yarn and bun, and brand tiles circling a Đông Sơn drum"></a>
</p>

---

The logos people see on Vietnamese card statements, with the data around them: brand colours, the spellings banks print, merchant category codes and a matcher that turns `POS GS25 HCM` into GS25. Plus dishes and line icons of every province, drawn for vnlogos. Add them with one `npx` command, import the npm package (React, Vue and Svelte components included), add the [Swift package or Android library](#swift-and-android), install the [Python package](#python), or link a file from a CDN. No dependencies.

| | | Files | License |
| --- | ---: | --- | --- |
| **Banks** | 40 | Wordmark, SVG where published, plus a one-colour mask | Trademark of each bank |
| **Merchant brands** | 371 | 512 px square tile, in 36 categories, now with universities, fashion labels and more shop chains | Trademark of each brand |
| **Dishes** | 36 | SVG icon and round seal, 12 per region | MIT, drawn for vnlogos |
| **Line icons** | 513 | 24 px SVG in `currentColor`, 16 or more per province for 31 provinces, plus a Tết set | MIT, drawn for vnlogos |

## Quick start

Write React components into your project. No install, the logo travels inside the file:

```bash
npx vnlogos add vcb highlands pho-bo
```

```tsx
import { VcbLogo } from "@/components/logos/vcb";
import { HighlandsLogo } from "@/components/logos/highlands";

<VcbLogo height={24} />
<VcbLogo variant="mono" tint="#fff" />
<HighlandsLogo size={40} />
```

The same command writes `.vue` or `.svelte` files when your `package.json` uses Vue or Svelte (or pass `--vue`, `--svelte`):

```bash
npx vnlogos add vcb pho-bo khue-van-cac    # Vue: src/components/logos/VcbLogo.vue …
```

Or install the package for data, files and components:

```bash
npm install vnlogos
```

```tsx
import { getBrand, matchBrand } from "vnlogos";
import { BankLogo, LineIcon } from "vnlogos/react";

matchBrand("POS GS25 HCM")?.id;     // "gs25"
getBrand("phuc-long").background;   // "#0F5132"

<BankLogo bank="vcb" height={24} />
<LineIcon icon="khue-van-cac" />    // takes the text colour
```

Ids are lower case without accents (`phuc-long`, `bun-bo-hue`); banks use their short code (`vcb`, `tcb`, `mbb`). Find any id on the [website](https://vnlogos.com/) or with `npx vnlogos list`.

## CLI

Works with `npx`, `pnpm dlx`, `yarn dlx` and `bunx`.

| Command | |
| --- | --- |
| `vnlogos add <id...>` | One React, Vue or Svelte component per logo or line icon, picked from `package.json` or by `--react`, `--vue`, `--svelte`. `--dir <path>`, `--js` or `--ts`, `--overwrite`. |
| `vnlogos list [query]` | Ids and names; the query also matches provinces. `--banks`, `--brands`, `--dishes` or `--lines` narrows it. `--json` prints one entry per line. |
| `vnlogos info <id...>` | Colours, MCCs, statement spellings, provinces and files. `--json` adds each file's jsDelivr URL. |
| `vnlogos copy <dir>` | Copies the files into a folder such as `public/logos`. `--banks`, `--brands`, `--dishes` or `--lines` picks one kind. Existing files are kept unless `--overwrite`. |
| `vnlogos skill` | Writes the vnlogos skill for coding agents to `.claude/skills/vnlogos/`. `--global` for `~/.claude/skills`, `--dir <path>` for another agent's folder, `--overwrite` to update it. |

Brand components draw a square tile (`size`, `radius`); bank components draw the wordmark at a fixed `height`, in colour or, with `variant="mono"`, in one `tint`. Other props go to the `<img>`.

## AI agents

vnlogos ships an [Agent Skill](skills/vnlogos/SKILL.md): a short file that tells a coding agent how to look up an id, which command fits the project, and what the logos may be used for. The agent then works through the CLI (`list --json`, `info --json`, `add`), so it costs a few hundred tokens and only when a Vietnamese logo or icon comes up. Install it the way your agent likes:

```bash
npx skills add RinNguyens/vnlogos     # Claude Code, Codex, Cursor, Copilot, OpenCode and others
npx vnlogos skill                     # just this project, in .claude/skills/vnlogos
```

In Claude Code it is also a plugin that updates with each release:

```
/plugin install vnlogos --marketplace RinNguyens/vnlogos
```

On versions before 2.1.275, run `/plugin marketplace add RinNguyens/vnlogos` first, then `/plugin install vnlogos@vnlogos`.

## Package

| Import | Gives you |
| --- | --- |
| `vnlogos` | `brands`, `banks`, `dishes`, `lines`, `getBrand`, `getBank`, `getDish`, `getLine`, `matchBrand`, `logoUrl`, `tokens` |
| `vnlogos/react` | `<BrandTile>`, `<BankLogo>`, `<DishLogo>`, `<LineIcon>`, `<LogoProvider>` |
| `vnlogos/vue` | The same components for Vue 3, plus `app.use(vnlogos, { baseUrl })` |
| `vnlogos/svelte` | The same components for Svelte 5, plus `setLogoBaseUrl()` |
| `vnlogos/{brands,banks,dishes,lines}/<file>` | The file itself, for Vite, Next.js or webpack to turn into a URL |
| `vnlogos/inline` · `vnlogos/inline/<kind>/<id>` | Each file as a `data:` URI, one module per file: `brandGs25`, `bankVcb`, `dishPhoBoSeal`, `lineKhueVanCac` |
| `vnlogos/meta.json` | All the data as JSON |

ESM, CommonJS and TypeScript types, Node 18+. React, Vue and Svelte are optional peers; the Svelte components ship as `.svelte` files your app compiles. Import single modules from `vnlogos/inline`: all of it together is about 5.5 MB.

**Statement matching.** `matchBrand()` finds the brand in a merchant name as banks print it, ignoring accents and case. Names and aliases must appear as whole words, the earliest match wins, then the longest.

```ts
matchBrand("MINISTOP Q.3")?.id;        // "ministop"
matchBrand("Bách hoá xanh Q7")?.name;  // "Bách Hoá Xanh"
matchBrand("Corner shop");             // undefined
```

**Components that load files.** `npx vnlogos copy public/logos`, then wrap the app in `<LogoProvider baseUrl="/logos">` (Vue: `app.use(vnlogos, { baseUrl: "/logos" })`; Svelte: `setLogoBaseUrl("/logos")` in your root layout). `BrandTile` falls back to the brand's letters on its colour, `BankLogo` to the bank's name, and every component also takes `src` for an imported URL or data URI.

Every field is described in the [docs](https://vnlogos.com/docs/#data).

## Swift and Android

The same logos for SwiftUI and Jetpack Compose. Bank and brand logos and dishes come as PNG; line icons are vector paths that take any colour and stroke width.

```swift
// Xcode: File › Add Package Dependencies… https://github.com/RinNguyens/vnlogos
import VNLogos

BrandTile("gs25")
BankLogo("hsbc", variant: .mono, tint: .white)
DishLogo("pho-bo", tile: true)
LineIcon("khue-van-cac", size: 32, color: .orange)
VNLogos.matchBrand("POS GS25 HCM")?.id   // "gs25"
```

```kotlin
// settings.gradle.kts: maven("https://jitpack.io")
// implementation("com.github.RinNguyens:vnlogos:v0.5.3")
import com.vnlogos.*

BrandTile("gs25")
BankLogo("hsbc", variant = BankLogoVariant.Mono, tint = Color.White)
LineIcon("khue-van-cac", size = 32.dp, color = Color(0xFFA8541F))
VNLogos.catalog(context).matchBrand("POS GS25 HCM")?.id   // "gs25"
```

iOS 15, macOS 12, tvOS 15, watchOS 8 and visionOS 1; Android minSdk 21. Details in [native/README.md](native/README.md).

## Python

`python -m pip install vnlogos` on Python 3.10+. The package includes the catalog and every logo
file, works offline and has no dependencies.

```python
from vnlogos import get_bank, logo_url, match_brand

brand = match_brand("POS GS25 HCM")
if brand:
    print(brand["id"])  # gs25

print(logo_url(get_bank("hsbc"), variant="mono"))  # /logos/banks/hsbc-mono.svg
```

`data_uri()` gives a `data:` URI for HTML email, PDF reports and notebooks, and `inline_svg()` gives SVG markup. Types come with it. See the [Python SDK documentation](python/README.md) for the full API and building from source.

## Dishes · Món ăn

36 dishes, 12 from each region: phở bò, bún chả, bún bò Huế, mì Quảng, cơm tấm, cà phê sữa đá… Each is an SVG icon in three-quarter view and a round seal with its name and hometown, 200 × 200.

```tsx
<DishLogo dish="pho-bo" size={48} tile />              // on its region's colour
<DishLogo dish="bun-bo-hue" variant="seal" size={96} />
```

`getDish("bun-bo-hue")` gives the name, an English gloss, the region, the hometown, a one-line description and the seal text.

## Line icons · Di sản

513 line icons of landmarks, festivals, crafts and food, 16 or more for each of 31 provinces as they stand after the merger of 1 July 2025, plus 16 for Tết Đinh Mùi 2027: Khuê Văn Các, Chùa Một Cột, Cầu Long Biên, Thánh địa Mỹ Sơn, chợ nổi Cái Răng… Stroke 1.75 on the Lucide 24 px grid, drawn in `currentColor`. Browse, filter and copy them on the [icons page](https://vnlogos.com/icons/).

```bash
npx vnlogos list --lines "ha noi"         # the 16 icons of Hà Nội
npx vnlogos add khue-van-cac              # writes khue-van-cac-icon.tsx: <KhueVanCacIcon />
```

```tsx
<LineIcon icon="khue-van-cac" />
<LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
<KhueVanCacIcon size={32} strokeWidth={1.5} />          // inline SVG, no file to copy

lines.filter((l) => l.province === "hue");   // the 16 icons of Huế
```

Each entry has the province after the merger, the province before it and the place. `LineIcon` draws through a CSS mask; a plain `<img>` would draw the icon black, so inline the SVG or use a mask. Line icons have their own ids, so `bun-bo-hue` is both a dish and a line icon; the CLI takes the dish unless you add `--lines`.

## Website

**[vnlogos.com](https://vnlogos.com/)** is the home of the library, in English and [Vietnamese](https://vnlogos.com/vi/):

- a home page with search and the install command for npm, pnpm, yarn or bun, one click to copy;
- every logo, dish and line icon in one searchable grid of equal cards, seven to a row and split into pages, with accents optional (press <kbd>⌘K</kbd> or <kbd>/</kbd>);
- a page per logo with its colours, files, SVG source and code to copy for npx, shadcn, the package, Vue, Svelte, Swift, Kotlin or plain HTML;
- the [line icons](https://vnlogos.com/icons/) by province, each with a Customise panel for stroke colour and shadow;
- Logo Studio, to restyle a dish or a line icon and download it as SVG or PNG;
- [Heritage](https://vnlogos.com/di-san/), every province's illustrated icons and seals to browse and buy (see [vnlogos Pro](#vnlogos-pro)), and the [Tết Đinh Mùi 2027](https://vnlogos.com/tet/) page;
- the [docs](https://vnlogos.com/docs/), a [request page](https://vnlogos.com/request/) for the logo your app is missing, and a [sponsor page](https://vnlogos.com/sponsor/).

Copy buttons still copy where the browser or an embedded view denies the Clipboard API.

Every logo and line icon is also a shadcn registry item. The registry is this repository ([`registry.json`](registry.json)), so the shadcn CLI reads it from GitHub:

```bash
npx shadcn@latest add RinNguyens/vnlogos/vcb
```

Pin a release with `#v0.5.3` after the name. `npx shadcn@latest list RinNguyens/vnlogos` lists every item.

No build step? Link a file from jsDelivr, pinned to a version: `https://cdn.jsdelivr.net/npm/vnlogos@0.5.3/logos/brands/gs25.png`, and all the data at `…/dist/meta.json`.

The site has no accounts, cookies or ads. It counts page views, copies and downloads per logo, without knowing who made them; the [privacy page](https://vnlogos.com/privacy/) lists every field.

## vnlogos Pro

The full-colour illustrated icons and seals behind the line icons, one pack per province, are a paid collection. They are not in this repository or the npm package. The [Heritage page](https://vnlogos.com/di-san/) shows all 31 provinces, 16 icons and 4 seals each, filtered by area or by what is drawn; open a province to see every drawing with its place, then buy it alone or take the whole set. Payment goes through Polar. `extra/pro/` keeps the catalogue; the watermarked previews are served from a private bucket at `vnlogos.com/art/pro/`.

## Development

```
data/      brands.json, banks.json, dishes.json, lines.json
logos/     brands/, banks/, dishes/, lines/
src/       core.js (lookups, matchBrand), react.js (components)
bin/       the CLI and the component writer
skills/    the Agent Skill for coding agents (.claude-plugin/ makes it a Claude Code plugin)
scripts/   build, test, readme, native, registry, web-assets, redirect
registry/  the shadcn registry items, one React component each (registry.json lists them)
web/       the website: TanStack Start, React and shadcn/ui, prerendered to static HTML
worker/    the Cloudflare Worker: static files, counting, the private stats page
extra/     SVG sources for brand tiles and bank wordmarks, Pro previews
native/    the Swift package (swift/) and Android library (android/), and the files they share (assets/)
python/    the Python SDK and its tests
```

| | |
| --- | --- |
| `npm run build` | Checks `data/` and `logos/` and writes `dist/`. Fails on a missing file, a bad colour, a duplicate id or a script in an SVG. |
| `npm test` | Builds, then checks ESM and CommonJS agree, every file exists, matching works and the CLI writes components. |
| `npm run readme` | Rebuilds the gallery below. |
| `npm run native` | Writes `native/assets/` for Swift and Android (on a Mac: SVGs are drawn to PNG with AppKit). Commit it after changing a logo. |
| `npm run registry` | Writes `registry.json` and `registry/`, the shadcn GitHub registry. Commit it after changing a logo. |
| `npm run web:assets` | Writes the website's files (logos, thumbnails, hosted copies of the shadcn registry, sitemap) and data into `web/`. |
| `npm run web:dev` | Runs the website with hot reload at http://localhost:3000. Needs `pnpm --dir web install` once. |
| `npm run site` | Builds every page in both languages into `web/dist/client/` (about 1,500 pages, a few seconds). |
| `npx wrangler@4 deploy` | Publishes `web/dist/client/` and the Worker to vnlogos.com (Cloudflare), after `npm run site`. |

GitHub Actions test on Node 18, 20 and 22, run `swift test` on macOS and the Android tests, check `native/assets` and the shadcn registry are up to date, deploy the website from `main` to [vnlogos.com](https://vnlogos.com/) (the old rinnguyens.github.io/vnlogos address redirects there, and keeps the shadcn registry files), and publish to npm on a `v*` tag. The private stats page (name and password) and the counting are set up as described in [worker/README.md](worker/README.md).

## Contributing and trademarks

New banks, brands and better files are welcome: add the file and its entry in `data/`, run `npm test` and `npm run readme`, and open a pull request with the source. Only official sources. Details in [CONTRIBUTING.md](CONTRIBUTING.md), or [suggest a logo](https://github.com/RinNguyens/vnlogos/issues/new?template=add-logo.yml).

Every bank and brand logo is a trademark of its owner, shown only to identify the bank or shop. vnlogos is not affiliated with any of them, and the MIT license covers the code, the data, the dishes and the line icons, not the bank and brand logos ([TRADEMARKS.md](TRADEMARKS.md)). Owners can [ask for a change or removal](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

## Support

vnlogos is free and has no ads. Every line icon and dish is drawn by hand; support pays for more of them, more logos and the time to keep the data right. The ways to give, and the free ways to help (a star, a share, a logo request), are on [vnlogos.com/sponsor](https://vnlogos.com/sponsor/).

## Star history

<a href="https://star-history.com/#RinNguyens/vnlogos&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=RinNguyens/vnlogos&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=RinNguyens/vnlogos&type=Date" width="600" alt="Star history chart of RinNguyens/vnlogos">
  </picture>
</a>

## License

[MIT](LICENSE) © Nguyễn Văn Rin, for the code, the data, the dishes and the line icons. Bank and brand logos belong to their owners ([TRADEMARKS.md](TRADEMARKS.md)). vnlogos Pro previews on the website are not covered by the MIT license ([NOTICE](extra/pro/NOTICE.md)).

---

## Tiếng Việt

**vnlogos** là thư viện mở gồm logo **40 ngân hàng** và **371 thương hiệu** quen thuộc trên sao kê thẻ ở Việt Nam (có cả trường đại học, thời trang và chuỗi cửa hàng), kèm màu thương hiệu, các cách viết tên trên sao kê và mã MCC. Thư viện còn có **36 món ăn** ba miền (icon và con dấu) và **513 line icon** văn hoá của 31 tỉnh, thành sau sáp nhập 1/7/2025 và bộ Tết Đinh Mùi 2027, đều do vnlogos tự vẽ, giấy phép MIT.

```bash
npx vnlogos add vcb highlands pho-bo    # ghi component React, Vue hoặc Svelte vào dự án
npm install vnlogos                     # dữ liệu, file, data URI, component React / Vue / Svelte
```

- iOS, macOS (SwiftUI) và Android (Jetpack Compose): thêm Swift Package `https://github.com/RinNguyens/vnlogos` hoặc `com.github.RinNguyens:vnlogos` qua JitPack, rồi dùng `BrandTile("gs25")`, `LineIcon("khue-van-cac")`. Xem [phần Swift và Android](#swift-and-android).
- AI agent (Claude Code, Codex, Cursor…): `npx skills add RinNguyens/vnlogos` hoặc `npx vnlogos skill` để agent tự tìm đúng logo, icon và thêm vào dự án. Xem [phần AI agents](#ai-agents).
- Python: `pip install vnlogos`, dùng được offline, có sẵn `match_brand()` để gắn thương hiệu cho cả file sao kê. Xem [phần Python](#python).

- Website: **[vnlogos.com](https://vnlogos.com/vi/)**, tìm (không cần gõ dấu), xem màu, tải file và copy code cho mọi logo, món ăn và line icon; trang chủ có sẵn lệnh cài cho npm, pnpm, yarn và bun; chỉnh màu, nền, viền trong Logo Studio; [gửi yêu cầu](https://vnlogos.com/vi/request/) logo còn thiếu.
- `matchBrand("POS GS25 HCM")`: nhận diện thương hiệu từ tên trên sao kê, không phân biệt dấu và hoa thường.
- `<LineIcon icon="khue-van-cac" />`: line icon nhận màu chữ. Xem, đổi màu và copy cả 513 icon ở [trang Line icons](https://vnlogos.com/vi/icons/).
- Bản minh hoạ màu và con dấu của từng tỉnh là bộ trả phí riêng (vnlogos Pro): xem đủ 31 tỉnh, mỗi tỉnh 16 icon và 4 con dấu, rồi mua lẻ hoặc cả bộ ở trang [Di sản](https://vnlogos.com/vi/di-san/). Bộ Tết Đinh Mùi 2027 ở [trang Tết](https://vnlogos.com/vi/tet/).
- Muốn ủng hộ dự án? Xem [vnlogos.com/vi/sponsor](https://vnlogos.com/vi/sponsor/): ủng hộ bằng tiền, hoặc thả sao, chia sẻ, gửi yêu cầu logo.
- Website không có tài khoản, cookie hay quảng cáo; chỉ đếm lượt xem, chép và tải theo từng logo, không biết ai làm ([quyền riêng tư](https://vnlogos.com/vi/privacy/)).

Logo ngân hàng và thương hiệu thuộc về chủ sở hữu; giấy phép MIT chỉ áp dụng cho code, dữ liệu, hình món ăn và line icon. Đóng góp theo [CONTRIBUTING.md](CONTRIBUTING.md), logo phải lấy từ nguồn chính thức. Chủ thương hiệu có thể [yêu cầu sửa hoặc gỡ logo](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

---

## Gallery

<!-- GALLERY:START -->
<details>
<summary><b>Banks · Ngân hàng (40)</b></summary>

| | id | Name |
| --- | --- | --- |
| <img src="logos/banks/vcb.png" height="20" alt="Vietcombank"> | `vcb` | Vietcombank |
| <img src="logos/banks/tcb.svg" height="20" alt="Techcombank"> | `tcb` | Techcombank |
| <img src="logos/banks/vpb.svg" height="20" alt="VPBank"> | `vpb` | VPBank |
| <img src="logos/banks/vib.svg" height="20" alt="VIB"> | `vib` | VIB |
| <img src="logos/banks/bidv.png" height="20" alt="BIDV"> | `bidv` | BIDV |
| <img src="logos/banks/ctg.svg" height="20" alt="VietinBank"> | `ctg` | VietinBank |
| <img src="logos/banks/mbb.svg" height="20" alt="MB Bank"> | `mbb` | MB Bank |
| <img src="logos/banks/acb.svg" height="20" alt="ACB"> | `acb` | ACB |
| <img src="logos/banks/tpb.png" height="20" alt="TPBank"> | `tpb` | TPBank |
| <img src="logos/banks/stb.svg" height="20" alt="Sacombank"> | `stb` | Sacombank |
| <img src="logos/banks/hsbc.svg" height="20" alt="HSBC Vietnam"> | `hsbc` | HSBC Vietnam |
| <img src="logos/banks/sc.svg" height="20" alt="Standard Chartered"> | `sc` | Standard Chartered |
| <img src="logos/banks/agribank.svg" height="20" alt="Agribank"> | `agribank` | Agribank |
| <img src="logos/banks/shb.png" height="20" alt="SHB"> | `shb` | SHB |
| <img src="logos/banks/hdb.png" height="20" alt="HDBank"> | `hdb` | HDBank |
| <img src="logos/banks/ocb.png" height="20" alt="OCB"> | `ocb` | OCB |
| <img src="logos/banks/seab.svg" height="20" alt="SeABank"> | `seab` | SeABank |
| <img src="logos/banks/msb.svg" height="20" alt="MSB"> | `msb` | MSB |
| <img src="logos/banks/eib.svg" height="20" alt="Eximbank"> | `eib` | Eximbank |
| <img src="logos/banks/lpb.png" height="20" alt="LPBank"> | `lpb` | LPBank |
| <img src="logos/banks/nab.svg" height="20" alt="Nam A Bank"> | `nab` | Nam A Bank |
| <img src="logos/banks/scb.png" height="20" alt="SCB"> | `scb` | SCB |
| <img src="logos/banks/shinhan.svg" height="20" alt="Shinhan Bank"> | `shinhan` | Shinhan Bank |
| <img src="logos/banks/uob.svg" height="20" alt="UOB"> | `uob` | UOB |
| <img src="logos/banks/woori.svg" height="20" alt="Woori Bank"> | `woori` | Woori Bank |
| <img src="logos/banks/pbvn.png" height="20" alt="Public Bank"> | `pbvn` | Public Bank |
| <img src="logos/banks/cimb.svg" height="20" alt="CIMB"> | `cimb` | CIMB |
| <img src="logos/banks/ivb.svg" height="20" alt="Indovina Bank"> | `ivb` | Indovina Bank |
| <img src="logos/banks/klb.png" height="20" alt="KienlongBank"> | `klb` | KienlongBank |
| <img src="logos/banks/abb.png" height="20" alt="ABBANK"> | `abb` | ABBANK |
| <img src="logos/banks/bab.png" height="20" alt="Bac A Bank"> | `bab` | Bac A Bank |
| <img src="logos/banks/pvcb.png" height="20" alt="PVcomBank"> | `pvcb` | PVcomBank |
| <img src="logos/banks/vbb.png" height="20" alt="VietBank"> | `vbb` | VietBank |
| <img src="logos/banks/vab.svg" height="20" alt="VietABank"> | `vab` | VietABank |
| — | `ncb` | NCB |
| <img src="logos/banks/bvb.png" height="20" alt="BVBank"> | `bvb` | BVBank |
| <img src="logos/banks/bvbh.png" height="20" alt="BaoViet Bank"> | `bvbh` | BaoViet Bank |
| <img src="logos/banks/vikki.png" height="20" alt="Vikki Bank"> | `vikki` | Vikki Bank |
| <img src="logos/banks/cake.png" height="20" alt="Cake"> | `cake` | Cake |
| <img src="logos/banks/coopbank.svg" height="20" alt="Co-opBank"> | `coopbank` | Co-opBank |

</details>

<details>
<summary><b>Brands · Thương hiệu (371)</b></summary>

**Convenience** · MCC 5499

<img src="logos/brands/gs25.png" width="36" height="36" alt="GS25" title="GS25 (gs25)"> <img src="logos/brands/circle-k.png" width="36" height="36" alt="Circle K" title="Circle K (circle-k)"> <img src="logos/brands/familymart.png" width="36" height="36" alt="FamilyMart" title="FamilyMart (familymart)"> <img src="logos/brands/7-eleven.png" width="36" height="36" alt="7-Eleven" title="7-Eleven (7-eleven)"> <img src="logos/brands/ministop.png" width="36" height="36" alt="Ministop" title="Ministop (ministop)"> <img src="logos/brands/bsmart.png" width="36" height="36" alt="B's Mart" title="B's Mart (bsmart)">

**Supermarkets** · MCC 5411, 5300

<img src="logos/brands/winmart.png" width="36" height="36" alt="WinMart" title="WinMart (winmart)"> <img src="logos/brands/coopmart.png" width="36" height="36" alt="Co.opmart" title="Co.opmart (coopmart)"> <img src="logos/brands/bach-hoa-xanh.png" width="36" height="36" alt="Bách Hoá Xanh" title="Bách Hoá Xanh (bach-hoa-xanh)"> <img src="logos/brands/aeon.png" width="36" height="36" alt="AEON" title="AEON (aeon)"> <img src="logos/brands/lotte-mart.png" width="36" height="36" alt="Lotte Mart" title="Lotte Mart (lotte-mart)"> <img src="logos/brands/go.png" width="36" height="36" alt="GO!" title="GO! (go)"> <img src="logos/brands/mm-mega-market.png" width="36" height="36" alt="MM Mega Market" title="MM Mega Market (mm-mega-market)"> <img src="logos/brands/satra.png" width="36" height="36" alt="Satra" title="Satra (satra)"> <img src="logos/brands/kingfoodmart.png" width="36" height="36" alt="Kingfoodmart" title="Kingfoodmart (kingfoodmart)"> <img src="logos/brands/hapro.png" width="36" height="36" alt="Hapro" title="Hapro (hapro)"> <img src="logos/brands/meat-deli.png" width="36" height="36" alt="Meat Deli" title="Meat Deli (meat-deli)">

**Coffee & fast food** · MCC 5812, 5814

<img src="logos/brands/highlands.png" width="36" height="36" alt="Highlands Coffee" title="Highlands Coffee (highlands)"> <img src="logos/brands/starbucks.png" width="36" height="36" alt="Starbucks" title="Starbucks (starbucks)"> <img src="logos/brands/phuc-long.png" width="36" height="36" alt="Phúc Long" title="Phúc Long (phuc-long)"> <img src="logos/brands/kfc.png" width="36" height="36" alt="KFC" title="KFC (kfc)"> <img src="logos/brands/lotteria.png" width="36" height="36" alt="Lotteria" title="Lotteria (lotteria)"> <img src="logos/brands/jollibee.png" width="36" height="36" alt="Jollibee" title="Jollibee (jollibee)"> <img src="logos/brands/mcdonalds.png" width="36" height="36" alt="McDonald's" title="McDonald's (mcdonalds)"> <img src="logos/brands/pizza-4ps.png" width="36" height="36" alt="Pizza 4P's" title="Pizza 4P's (pizza-4ps)">

**Coffee & tea** · MCC 5814

<img src="logos/brands/katinat.png" width="36" height="36" alt="Katinat" title="Katinat (katinat)"> <img src="logos/brands/the-coffee-house.png" width="36" height="36" alt="The Coffee House" title="The Coffee House (the-coffee-house)"> <img src="logos/brands/trung-nguyen-legend.png" width="36" height="36" alt="Trung Nguyên Legend" title="Trung Nguyên Legend (trung-nguyen-legend)"> <img src="logos/brands/koi-the.png" width="36" height="36" alt="Koi Thé" title="Koi Thé (koi-the)"> <img src="logos/brands/gong-cha.png" width="36" height="36" alt="Gong Cha" title="Gong Cha (gong-cha)"> <img src="logos/brands/mixue.png" width="36" height="36" alt="Mixue" title="Mixue (mixue)"> <img src="logos/brands/phe-la.png" width="36" height="36" alt="Phê La" title="Phê La (phe-la)"> <img src="logos/brands/cong-ca-phe.png" width="36" height="36" alt="Cộng Cà Phê" title="Cộng Cà Phê (cong-ca-phe)"> <img src="logos/brands/tocotoco.png" width="36" height="36" alt="Tocotoco" title="Tocotoco (tocotoco)"> <img src="logos/brands/ong-bau.png" width="36" height="36" alt="Cà phê Ông Bầu" title="Cà phê Ông Bầu (ong-bau)"> <img src="logos/brands/arabica.png" width="36" height="36" alt="%Arabica" title="%Arabica (arabica)"> <img src="logos/brands/zangtee.png" width="36" height="36" alt="ZangTee" title="ZangTee (zangtee)">

**Fast food** · MCC 5814

<img src="logos/brands/dominos.png" width="36" height="36" alt="Domino's Pizza" title="Domino's Pizza (dominos)"> <img src="logos/brands/pizza-hut.png" width="36" height="36" alt="Pizza Hut" title="Pizza Hut (pizza-hut)"> <img src="logos/brands/pizza-company.png" width="36" height="36" alt="The Pizza Company" title="The Pizza Company (pizza-company)"> <img src="logos/brands/popeyes.png" width="36" height="36" alt="Popeyes" title="Popeyes (popeyes)"> <img src="logos/brands/texas-chicken.png" width="36" height="36" alt="Texas Chicken" title="Texas Chicken (texas-chicken)"> <img src="logos/brands/burger-king.png" width="36" height="36" alt="Burger King" title="Burger King (burger-king)"> <img src="logos/brands/subway.png" width="36" height="36" alt="Subway" title="Subway (subway)"> <img src="logos/brands/banh-mi-huynh-hoa.png" width="36" height="36" alt="Bánh mì Huỳnh Hoa" title="Bánh mì Huỳnh Hoa (banh-mi-huynh-hoa)">

**Restaurants** · MCC 5812

<img src="logos/brands/sushi-hokkaido-sachi.png" width="36" height="36" alt="Sushi Hokkaido Sachi" title="Sushi Hokkaido Sachi (sushi-hokkaido-sachi)"> <img src="logos/brands/isushi.png" width="36" height="36" alt="iSushi" title="iSushi (isushi)"> <img src="logos/brands/tokyo-deli.png" width="36" height="36" alt="Tokyo Deli" title="Tokyo Deli (tokyo-deli)"> <img src="logos/brands/marukame-udon.png" width="36" height="36" alt="Marukame Udon" title="Marukame Udon (marukame-udon)"> <img src="logos/brands/sushi-tei.png" width="36" height="36" alt="Sushi Tei" title="Sushi Tei (sushi-tei)"> <img src="logos/brands/al-frescos.png" width="36" height="36" alt="Al Fresco's" title="Al Fresco's (al-frescos)"> <img src="logos/brands/nha-hang-ngon.png" width="36" height="36" alt="Nhà hàng Ngon" title="Nhà hàng Ngon (nha-hang-ngon)"> <img src="logos/brands/pho-thin.png" width="36" height="36" alt="Phở Thìn" title="Phở Thìn (pho-thin)"> <img src="logos/brands/crystal-jade.png" width="36" height="36" alt="Crystal Jade" title="Crystal Jade (crystal-jade)"> <img src="logos/brands/wrap-roll.png" width="36" height="36" alt="Wrap & Roll" title="Wrap & Roll (wrap-roll)"> <img src="logos/brands/quan-bui.png" width="36" height="36" alt="Quán Bụi" title="Quán Bụi (quan-bui)">

**Hotpot & BBQ** · MCC 5812

<img src="logos/brands/gogi.png" width="36" height="36" alt="Gogi House" title="Gogi House (gogi)"> <img src="logos/brands/manwah.png" width="36" height="36" alt="Manwah" title="Manwah (manwah)"> <img src="logos/brands/kichi-kichi.png" width="36" height="36" alt="Kichi-Kichi" title="Kichi-Kichi (kichi-kichi)"> <img src="logos/brands/dookki.png" width="36" height="36" alt="Dookki" title="Dookki (dookki)"> <img src="logos/brands/sumo-bbq.png" width="36" height="36" alt="Sumo BBQ" title="Sumo BBQ (sumo-bbq)"> <img src="logos/brands/king-bbq.png" width="36" height="36" alt="King BBQ" title="King BBQ (king-bbq)"> <img src="logos/brands/hutong.png" width="36" height="36" alt="Hutong" title="Hutong (hutong)"> <img src="logos/brands/lau-phan.png" width="36" height="36" alt="Lẩu Phan" title="Lẩu Phan (lau-phan)"> <img src="logos/brands/ashima.png" width="36" height="36" alt="Ashima" title="Ashima (ashima)"> <img src="logos/brands/haidilao.png" width="36" height="36" alt="Haidilao" title="Haidilao (haidilao)">

**Bakeries** · MCC 5462, 5814

<img src="logos/brands/breadtalk.png" width="36" height="36" alt="BreadTalk" title="BreadTalk (breadtalk)"> <img src="logos/brands/givral.png" width="36" height="36" alt="Givral" title="Givral (givral)"> <img src="logos/brands/tous-les-jours.png" width="36" height="36" alt="Tous les Jours" title="Tous les Jours (tous-les-jours)"> <img src="logos/brands/paris-baguette.png" width="36" height="36" alt="Paris Baguette" title="Paris Baguette (paris-baguette)"> <img src="logos/brands/abc-bakery.png" width="36" height="36" alt="ABC Bakery" title="ABC Bakery (abc-bakery)"> <img src="logos/brands/banh-mi-nhu-lan.png" width="36" height="36" alt="Bánh mì Như Lan" title="Bánh mì Như Lan (banh-mi-nhu-lan)">

**Bars & karaoke** · MCC 5813, 5812

<img src="logos/brands/pasteur-street.png" width="36" height="36" alt="Pasteur Street Brewing" title="Pasteur Street Brewing (pasteur-street)"> <img src="logos/brands/vuvuzela.png" width="36" height="36" alt="Vuvuzela" title="Vuvuzela (vuvuzela)"> <img src="logos/brands/chill-sky-bar.png" width="36" height="36" alt="Chill Sky Bar" title="Chill Sky Bar (chill-sky-bar)"> <img src="logos/brands/icool.png" width="36" height="36" alt="ICOOL Karaoke" title="ICOOL Karaoke (icool)">

**Ride-hailing** · MCC 4121

<img src="logos/brands/grab.png" width="36" height="36" alt="Grab" title="Grab (grab)"> <img src="logos/brands/be.png" width="36" height="36" alt="Be" title="Be (be)"> <img src="logos/brands/xanh-sm.png" width="36" height="36" alt="Xanh SM" title="Xanh SM (xanh-sm)">

**E-commerce** · MCC 5969, 5399

<img src="logos/brands/shopee.png" width="36" height="36" alt="Shopee" title="Shopee (shopee)"> <img src="logos/brands/lazada.png" width="36" height="36" alt="Lazada" title="Lazada (lazada)"> <img src="logos/brands/tiki.png" width="36" height="36" alt="Tiki" title="Tiki (tiki)"> <img src="logos/brands/tiktok-shop.png" width="36" height="36" alt="TikTok Shop" title="TikTok Shop (tiktok-shop)">

**Social & ads** · MCC 7311

<img src="logos/brands/facebook.png" width="36" height="36" alt="Facebook" title="Facebook (facebook)"> <img src="logos/brands/instagram.png" width="36" height="36" alt="Instagram" title="Instagram (instagram)"> <img src="logos/brands/tiktok.png" width="36" height="36" alt="TikTok" title="TikTok (tiktok)"> <img src="logos/brands/threads.png" width="36" height="36" alt="Threads" title="Threads (threads)"> <img src="logos/brands/x.png" width="36" height="36" alt="X" title="X (x)">

**E-wallets** · MCC 6540, 4829

<img src="logos/brands/momo.png" width="36" height="36" alt="MoMo" title="MoMo (momo)"> <img src="logos/brands/zalopay.png" width="36" height="36" alt="Zalopay" title="Zalopay (zalopay)"> <img src="logos/brands/vnpay.png" width="36" height="36" alt="VNPAY" title="VNPAY (vnpay)">

**Cars & motorbikes** · MCC 5511, 5571, 7538

<img src="logos/brands/vinfast.png" width="36" height="36" alt="VinFast" title="VinFast (vinfast)"> <img src="logos/brands/honda.png" width="36" height="36" alt="Honda" title="Honda (honda)"> <img src="logos/brands/hyundai.png" width="36" height="36" alt="Hyundai" title="Hyundai (hyundai)"> <img src="logos/brands/mercedes-benz.png" width="36" height="36" alt="Mercedes-Benz" title="Mercedes-Benz (mercedes-benz)">

**Delivery & logistics** · MCC 4215

<img src="logos/brands/viettel-post.png" width="36" height="36" alt="Viettel Post" title="Viettel Post (viettel-post)"> <img src="logos/brands/ghn.png" width="36" height="36" alt="GHN" title="GHN (ghn)">

**Electronics & retail** · MCC 5732, 5651, 5942

<img src="logos/brands/the-gioi-di-dong.png" width="36" height="36" alt="Thế Giới Di Động" title="Thế Giới Di Động (the-gioi-di-dong)"> <img src="logos/brands/fpt-shop.png" width="36" height="36" alt="FPT Shop" title="FPT Shop (fpt-shop)"> <img src="logos/brands/dien-may-xanh.png" width="36" height="36" alt="Điện Máy Xanh" title="Điện Máy Xanh (dien-may-xanh)"> <img src="logos/brands/cellphones.png" width="36" height="36" alt="CellphoneS" title="CellphoneS (cellphones)"> <img src="logos/brands/uniqlo.png" width="36" height="36" alt="Uniqlo" title="Uniqlo (uniqlo)"> <img src="logos/brands/fahasa.png" width="36" height="36" alt="Fahasa" title="Fahasa (fahasa)"> <img src="logos/brands/thien-long.png" width="36" height="36" alt="Thiên Long" title="Thiên Long (thien-long)">

**Pharmacy & beauty** · MCC 5912, 5977

<img src="logos/brands/pharmacity.png" width="36" height="36" alt="Pharmacity" title="Pharmacity (pharmacity)"> <img src="logos/brands/long-chau.png" width="36" height="36" alt="Long Châu" title="Long Châu (long-chau)"> <img src="logos/brands/hasaki.png" width="36" height="36" alt="Hasaki" title="Hasaki (hasaki)"> <img src="logos/brands/guardian.png" width="36" height="36" alt="Guardian" title="Guardian (guardian)"> <img src="logos/brands/medicare.png" width="36" height="36" alt="Medicare" title="Medicare (medicare)"> <img src="logos/brands/innisfree.png" width="36" height="36" alt="Innisfree" title="Innisfree (innisfree)"> <img src="logos/brands/watsons.png" width="36" height="36" alt="Watsons" title="Watsons (watsons)"> <img src="logos/brands/the-gioi-skinfood.png" width="36" height="36" alt="Thế Giới Skinfood" title="Thế Giới Skinfood (the-gioi-skinfood)">

**Entertainment** · MCC 7832, 5968

<img src="logos/brands/cgv.png" width="36" height="36" alt="CGV" title="CGV (cgv)"> <img src="logos/brands/lotte-cinema.png" width="36" height="36" alt="Lotte Cinema" title="Lotte Cinema (lotte-cinema)"> <img src="logos/brands/galaxy-cinema.png" width="36" height="36" alt="Galaxy Cinema" title="Galaxy Cinema (galaxy-cinema)"> <img src="logos/brands/bhd-star.png" width="36" height="36" alt="BHD Star" title="BHD Star (bhd-star)"> <img src="logos/brands/netflix.png" width="36" height="36" alt="Netflix" title="Netflix (netflix)"> <img src="logos/brands/spotify.png" width="36" height="36" alt="Spotify" title="Spotify (spotify)">

**Fuel & travel** · MCC 5541, 4511, 4722

<img src="logos/brands/petrolimex.png" width="36" height="36" alt="Petrolimex" title="Petrolimex (petrolimex)"> <img src="logos/brands/pvoil.png" width="36" height="36" alt="PVOIL" title="PVOIL (pvoil)"> <img src="logos/brands/vietnam-airlines.png" width="36" height="36" alt="Vietnam Airlines" title="Vietnam Airlines (vietnam-airlines)"> <img src="logos/brands/vietjet.png" width="36" height="36" alt="Vietjet Air" title="Vietjet Air (vietjet)"> <img src="logos/brands/bamboo-airways.png" width="36" height="36" alt="Bamboo Airways" title="Bamboo Airways (bamboo-airways)"> <img src="logos/brands/traveloka.png" width="36" height="36" alt="Traveloka" title="Traveloka (traveloka)">

**Construction** · MCC 1520, 1771

<img src="logos/brands/coteccons.png" width="36" height="36" alt="Coteccons" title="Coteccons (coteccons)"> <img src="logos/brands/hoa-binh.png" width="36" height="36" alt="Hòa Bình" title="Hòa Bình (hoa-binh)"> <img src="logos/brands/ricons.png" width="36" height="36" alt="Ricons" title="Ricons (ricons)"> <img src="logos/brands/newtecons.png" width="36" height="36" alt="Newtecons" title="Newtecons (newtecons)"> <img src="logos/brands/delta-group.png" width="36" height="36" alt="Delta Group" title="Delta Group (delta-group)"> <img src="logos/brands/central-cons.png" width="36" height="36" alt="Central Cons" title="Central Cons (central-cons)"> <img src="logos/brands/vinaconex.png" width="36" height="36" alt="Vinaconex" title="Vinaconex (vinaconex)"> <img src="logos/brands/fecon.png" width="36" height="36" alt="FECON" title="FECON (fecon)"> <img src="logos/brands/licogi.png" width="36" height="36" alt="Licogi" title="Licogi (licogi)"> <img src="logos/brands/hung-thinh-incons.png" width="36" height="36" alt="Hưng Thịnh Incons" title="Hưng Thịnh Incons (hung-thinh-incons)"> <img src="logos/brands/unicons.png" width="36" height="36" alt="Unicons" title="Unicons (unicons)"> <img src="logos/brands/phuc-hung-holdings.png" width="36" height="36" alt="Phục Hưng Holdings" title="Phục Hưng Holdings (phuc-hung-holdings)"> <img src="logos/brands/cc1.png" width="36" height="36" alt="CC1" title="CC1 (cc1)"> <img src="logos/brands/song-da.png" width="36" height="36" alt="Sông Đà" title="Sông Đà (song-da)"> <img src="logos/brands/an-phong.png" width="36" height="36" alt="An Phong" title="An Phong (an-phong)"> <img src="logos/brands/searefico.png" width="36" height="36" alt="Searefico" title="Searefico (searefico)">

**Building materials** · MCC 5211, 5039

<img src="logos/brands/hoa-phat.png" width="36" height="36" alt="Hòa Phát" title="Hòa Phát (hoa-phat)"> <img src="logos/brands/hoa-sen.png" width="36" height="36" alt="Hoa Sen" title="Hoa Sen (hoa-sen)"> <img src="logos/brands/vicem.png" width="36" height="36" alt="Vicem" title="Vicem (vicem)"> <img src="logos/brands/viglacera.png" width="36" height="36" alt="Viglacera" title="Viglacera (viglacera)"> <img src="logos/brands/dong-tam.png" width="36" height="36" alt="Đồng Tâm" title="Đồng Tâm (dong-tam)"> <img src="logos/brands/prime.png" width="36" height="36" alt="Prime" title="Prime (prime)"> <img src="logos/brands/insee.png" width="36" height="36" alt="INSEE" title="INSEE (insee)"> <img src="logos/brands/toto.png" width="36" height="36" alt="TOTO" title="TOTO (toto)">

**Architecture** · MCC 8911

<img src="logos/brands/vtn-architects.png" width="36" height="36" alt="VTN Architects" title="VTN Architects (vtn-architects)"> <img src="logos/brands/mia-design-studio.png" width="36" height="36" alt="MIA Design Studio" title="MIA Design Studio (mia-design-studio)"> <img src="logos/brands/a21studio.png" width="36" height="36" alt="a21studio" title="a21studio (a21studio)"> <img src="logos/brands/kientruc-o.png" width="36" height="36" alt="Kientruc O" title="Kientruc O (kientruc-o)"> <img src="logos/brands/t3-architecture.png" width="36" height="36" alt="T3 Architecture" title="T3 Architecture (t3-architecture)"> <img src="logos/brands/1-1-2-architects.png" width="36" height="36" alt="1+1&gt;2 Architects" title="1+1&gt;2 Architects (1-1-2-architects)"> <img src="logos/brands/h-p-architects.png" width="36" height="36" alt="H&P Architects" title="H&P Architects (h-p-architects)"> <img src="logos/brands/tropical-space.png" width="36" height="36" alt="Tropical Space" title="Tropical Space (tropical-space)"> <img src="logos/brands/g8a-architecture.png" width="36" height="36" alt="G8A Architecture" title="G8A Architecture (g8a-architecture)"> <img src="logos/brands/ho-khue-architects.png" width="36" height="36" alt="Ho Khue Architects" title="Ho Khue Architects (ho-khue-architects)"> <img src="logos/brands/sanuki-daisuke.png" width="36" height="36" alt="Sanuki Daisuke" title="Sanuki Daisuke (sanuki-daisuke)"> <img src="logos/brands/archetype-vietnam.png" width="36" height="36" alt="Archetype Vietnam" title="Archetype Vietnam (archetype-vietnam)">

**Furniture** · MCC 5712, 5719

<img src="logos/brands/nha-xinh.png" width="36" height="36" alt="Nhà Xinh" title="Nhà Xinh (nha-xinh)"> <img src="logos/brands/jysk.png" width="36" height="36" alt="JYSK" title="JYSK (jysk)"> <img src="logos/brands/an-cuong.png" width="36" height="36" alt="An Cường" title="An Cường (an-cuong)"> <img src="logos/brands/index-living-mall.png" width="36" height="36" alt="Index Living Mall" title="Index Living Mall (index-living-mall)"> <img src="logos/brands/baya.png" width="36" height="36" alt="BAYA" title="BAYA (baya)"> <img src="logos/brands/kohler.png" width="36" height="36" alt="Kohler" title="Kohler (kohler)"> <img src="logos/brands/hafele.png" width="36" height="36" alt="Hafele" title="Hafele (hafele)"> <img src="logos/brands/malloca.png" width="36" height="36" alt="Malloca" title="Malloca (malloca)"> <img src="logos/brands/muji.png" width="36" height="36" alt="MUJI" title="MUJI (muji)">

**Electronics & appliances** · MCC 5722, 5732

<img src="logos/brands/samsung.png" width="36" height="36" alt="Samsung" title="Samsung (samsung)"> <img src="logos/brands/lg.png" width="36" height="36" alt="LG" title="LG (lg)"> <img src="logos/brands/sony.png" width="36" height="36" alt="Sony" title="Sony (sony)"> <img src="logos/brands/panasonic.png" width="36" height="36" alt="Panasonic" title="Panasonic (panasonic)"> <img src="logos/brands/toshiba.png" width="36" height="36" alt="Toshiba" title="Toshiba (toshiba)"> <img src="logos/brands/sharp.png" width="36" height="36" alt="Sharp" title="Sharp (sharp)"> <img src="logos/brands/hitachi.png" width="36" height="36" alt="Hitachi" title="Hitachi (hitachi)"> <img src="logos/brands/daikin.png" width="36" height="36" alt="Daikin" title="Daikin (daikin)"> <img src="logos/brands/electrolux.png" width="36" height="36" alt="Electrolux" title="Electrolux (electrolux)"> <img src="logos/brands/philips.png" width="36" height="36" alt="Philips" title="Philips (philips)"> <img src="logos/brands/xiaomi.png" width="36" height="36" alt="Xiaomi" title="Xiaomi (xiaomi)"> <img src="logos/brands/apple.png" width="36" height="36" alt="Apple" title="Apple (apple)"> <img src="logos/brands/sunhouse.png" width="36" height="36" alt="Sunhouse" title="Sunhouse (sunhouse)"> <img src="logos/brands/kangaroo.png" width="36" height="36" alt="Kangaroo" title="Kangaroo (kangaroo)"> <img src="logos/brands/dien-quang.png" width="36" height="36" alt="Điện Quang" title="Điện Quang (dien-quang)"> <img src="logos/brands/rang-dong.png" width="36" height="36" alt="Rạng Đông" title="Rạng Đông (rang-dong)">

**Computers** · MCC 5732, 5045

<img src="logos/brands/dell.png" width="36" height="36" alt="Dell" title="Dell (dell)"> <img src="logos/brands/hp.png" width="36" height="36" alt="HP" title="HP (hp)"> <img src="logos/brands/lenovo.png" width="36" height="36" alt="Lenovo" title="Lenovo (lenovo)"> <img src="logos/brands/asus.png" width="36" height="36" alt="ASUS" title="ASUS (asus)"> <img src="logos/brands/acer.png" width="36" height="36" alt="Acer" title="Acer (acer)"> <img src="logos/brands/bkav.png" width="36" height="36" alt="BKAV" title="BKAV (bkav)"> <img src="logos/brands/canon.png" width="36" height="36" alt="Canon" title="Canon (canon)"> <img src="logos/brands/logitech.png" width="36" height="36" alt="Logitech" title="Logitech (logitech)">

**Electronics chains** · MCC 5732

<img src="logos/brands/nguyen-kim.png" width="36" height="36" alt="Nguyễn Kim" title="Nguyễn Kim (nguyen-kim)"> <img src="logos/brands/mediamart.png" width="36" height="36" alt="MediaMart" title="MediaMart (mediamart)"> <img src="logos/brands/pico.png" width="36" height="36" alt="Pico" title="Pico (pico)"> <img src="logos/brands/dien-may-hc.png" width="36" height="36" alt="Điện Máy HC" title="Điện Máy HC (dien-may-hc)"> <img src="logos/brands/hoang-ha-mobile.png" width="36" height="36" alt="Hoàng Hà Mobile" title="Hoàng Hà Mobile (hoang-ha-mobile)"> <img src="logos/brands/di-dong-viet.png" width="36" height="36" alt="Di Động Việt" title="Di Động Việt (di-dong-viet)"> <img src="logos/brands/phong-vu.png" width="36" height="36" alt="Phong Vũ" title="Phong Vũ (phong-vu)"> <img src="logos/brands/gearvn.png" width="36" height="36" alt="GearVN" title="GearVN (gearvn)"> <img src="logos/brands/hacom.png" width="36" height="36" alt="Hacom" title="Hacom (hacom)">

**Telecom** · MCC 4814, 4899

<img src="logos/brands/viettel.png" width="36" height="36" alt="Viettel" title="Viettel (viettel)"> <img src="logos/brands/vnpt.png" width="36" height="36" alt="VNPT" title="VNPT (vnpt)"> <img src="logos/brands/mobifone.png" width="36" height="36" alt="MobiFone" title="MobiFone (mobifone)"> <img src="logos/brands/fpt-telecom.png" width="36" height="36" alt="FPT Telecom" title="FPT Telecom (fpt-telecom)">

**Universities** · MCC 8220

<img src="logos/brands/hust.png" width="36" height="36" alt="Đại học Bách khoa Hà Nội" title="Đại học Bách khoa Hà Nội (hust)"> <img src="logos/brands/ftu.png" width="36" height="36" alt="Đại học Ngoại thương" title="Đại học Ngoại thương (ftu)"> <img src="logos/brands/vnu.png" width="36" height="36" alt="Đại học Quốc gia Hà Nội" title="Đại học Quốc gia Hà Nội (vnu)"> <img src="logos/brands/vnu-uet.png" width="36" height="36" alt="Trường Đại học Công nghệ (ĐHQGHN)" title="Trường Đại học Công nghệ (ĐHQGHN) (vnu-uet)"> <img src="logos/brands/vnu-ump.png" width="36" height="36" alt="Trường Đại học Y Dược (ĐHQGHN)" title="Trường Đại học Y Dược (ĐHQGHN) (vnu-ump)"> <img src="logos/brands/vnu-vju.png" width="36" height="36" alt="Trường Đại học Việt Nhật (ĐHQGHN)" title="Trường Đại học Việt Nhật (ĐHQGHN) (vnu-vju)"> <img src="logos/brands/vnu-sis.png" width="36" height="36" alt="Trường Khoa học liên ngành và Nghệ thuật (ĐHQGHN)" title="Trường Khoa học liên ngành và Nghệ thuật (ĐHQGHN) (vnu-sis)"> <img src="logos/brands/utc.png" width="36" height="36" alt="Đại học Giao thông Vận tải" title="Đại học Giao thông Vận tải (utc)"> <img src="logos/brands/hou.png" width="36" height="36" alt="Đại học Mở Hà Nội" title="Đại học Mở Hà Nội (hou)"> <img src="logos/brands/uad.png" width="36" height="36" alt="Đại học Mỹ thuật Công nghiệp" title="Đại học Mỹ thuật Công nghiệp (uad)"> <img src="logos/brands/hnue.png" width="36" height="36" alt="Đại học Sư phạm Hà Nội" title="Đại học Sư phạm Hà Nội (hnue)"> <img src="logos/brands/hupes.png" width="36" height="36" alt="Đại học Sư phạm Thể dục Thể thao Hà Nội" title="Đại học Sư phạm Thể dục Thể thao Hà Nội (hupes)"> <img src="logos/brands/tmu.png" width="36" height="36" alt="Đại học Thương mại" title="Đại học Thương mại (tmu)"> <img src="logos/brands/haui.png" width="36" height="36" alt="Đại học Công nghiệp Hà Nội" title="Đại học Công nghiệp Hà Nội (haui)"> <img src="logos/brands/naem.png" width="36" height="36" alt="Học viện Quản lý giáo dục" title="Học viện Quản lý giáo dục (naem)"> <img src="logos/brands/vnam.png" width="36" height="36" alt="Học viện Âm nhạc Quốc gia Việt Nam" title="Học viện Âm nhạc Quốc gia Việt Nam (vnam)"> <img src="logos/brands/huc.png" width="36" height="36" alt="Đại học Văn hóa Hà Nội" title="Đại học Văn hóa Hà Nội (huc)"> <img src="logos/brands/skda.png" width="36" height="36" alt="Đại học Sân khấu – Điện ảnh Hà Nội" title="Đại học Sân khấu – Điện ảnh Hà Nội (skda)"> <img src="logos/brands/viu.png" width="36" height="36" alt="Đại học Công nghiệp Việt – Hung" title="Đại học Công nghiệp Việt – Hung (viu)"> <img src="logos/brands/uneti.png" width="36" height="36" alt="Đại học Kinh tế – Kỹ thuật Công nghiệp" title="Đại học Kinh tế – Kỹ thuật Công nghiệp (uneti)"> <img src="logos/brands/epu.png" width="36" height="36" alt="Đại học Điện lực" title="Đại học Điện lực (epu)"> <img src="logos/brands/vaa.png" width="36" height="36" alt="Học viện Hàng không Việt Nam" title="Học viện Hàng không Việt Nam (vaa)"> <img src="logos/brands/apd.png" width="36" height="36" alt="Học viện Chính sách và Phát triển" title="Học viện Chính sách và Phát triển (apd)"> <img src="logos/brands/tlu.png" width="36" height="36" alt="Đại học Thủy lợi" title="Đại học Thủy lợi (tlu)"> <img src="logos/brands/hunre.png" width="36" height="36" alt="Đại học Tài nguyên và Môi trường Hà Nội" title="Đại học Tài nguyên và Môi trường Hà Nội (hunre)"> <img src="logos/brands/hvnh.png" width="36" height="36" alt="Học viện Ngân hàng" title="Học viện Ngân hàng (hvnh)"> <img src="logos/brands/usth.png" width="36" height="36" alt="Trường Đại học Khoa học và Công nghệ Hà Nội" title="Trường Đại học Khoa học và Công nghệ Hà Nội (usth)"> <img src="logos/brands/ajc.png" width="36" height="36" alt="Học viện Báo chí và Tuyên truyền" title="Học viện Báo chí và Tuyên truyền (ajc)"> <img src="logos/brands/ptit.png" width="36" height="36" alt="Học viện Công nghệ Bưu chính Viễn thông" title="Học viện Công nghệ Bưu chính Viễn thông (ptit)"> <img src="logos/brands/dav.png" width="36" height="36" alt="Học viện Ngoại giao" title="Học viện Ngoại giao (dav)"> <img src="logos/brands/hlu.png" width="36" height="36" alt="Trường Đại học Luật Hà Nội" title="Trường Đại học Luật Hà Nội (hlu)"> <img src="logos/brands/hnmu.png" width="36" height="36" alt="Trường Đại học Thủ đô Hà Nội" title="Trường Đại học Thủ đô Hà Nội (hnmu)"> <img src="logos/brands/utt.png" width="36" height="36" alt="Trường Đại học Công nghệ Giao thông Vận tải" title="Trường Đại học Công nghệ Giao thông Vận tải (utt)"> <img src="logos/brands/cmcu.png" width="36" height="36" alt="Trường Đại học CMC" title="Trường Đại học CMC (cmcu)"> <img src="logos/brands/ntu.png" width="36" height="36" alt="Trường Đại học Nguyễn Trãi" title="Trường Đại học Nguyễn Trãi (ntu)"> <img src="logos/brands/tdu.png" width="36" height="36" alt="Trường Đại học Thành Đô" title="Trường Đại học Thành Đô (tdu)"> <img src="logos/brands/thanglong.png" width="36" height="36" alt="Trường Đại học Thăng Long" title="Trường Đại học Thăng Long (thanglong)"> <img src="logos/brands/vinuni.png" width="36" height="36" alt="Trường Đại học VinUni" title="Trường Đại học VinUni (vinuni)"> <img src="logos/brands/hpu2.png" width="36" height="36" alt="Trường Đại học Sư phạm Hà Nội 2" title="Trường Đại học Sư phạm Hà Nội 2 (hpu2)"> <img src="logos/brands/hvcnm.png" width="36" height="36" alt="Học viện Kỹ thuật Mật mã" title="Học viện Kỹ thuật Mật mã (hvcnm)"> <img src="logos/brands/naue.png" width="36" height="36" alt="Trường Đại học Kinh tế Nghệ An" title="Trường Đại học Kinh tế Nghệ An (naue)"> <img src="logos/brands/vui.png" width="36" height="36" alt="Trường Đại học Công nghiệp Việt Trì" title="Trường Đại học Công nghiệp Việt Trì (vui)"> <img src="logos/brands/tbump.png" width="36" height="36" alt="Trường Đại học Y Dược Thái Bình" title="Trường Đại học Y Dược Thái Bình (tbump)"> <img src="logos/brands/hyute.png" width="36" height="36" alt="Trường Đại học Công nghệ Kỹ thuật Hưng Yên" title="Trường Đại học Công nghệ Kỹ thuật Hưng Yên (hyute)"> <img src="logos/brands/nute.png" width="36" height="36" alt="Trường Đại học Sư phạm Kỹ thuật Nam Định" title="Trường Đại học Sư phạm Kỹ thuật Nam Định (nute)"> <img src="logos/brands/thanhdong.png" width="36" height="36" alt="Trường Đại học Thành Đông" title="Trường Đại học Thành Đông (thanhdong)"> <img src="logos/brands/uhl.png" width="36" height="36" alt="Trường Đại học Hạ Long" title="Trường Đại học Hạ Long (uhl)"> <img src="logos/brands/ictu.png" width="36" height="36" alt="Trường Đại học Công nghệ Thông tin và Truyền thông (ĐH Thái Nguyên)" title="Trường Đại học Công nghệ Thông tin và Truyền thông (ĐH Thái Nguyên) (ictu)"> <img src="logos/brands/tnut.png" width="36" height="36" alt="Trường Đại học Kỹ thuật Công nghiệp (ĐH Thái Nguyên)" title="Trường Đại học Kỹ thuật Công nghiệp (ĐH Thái Nguyên) (tnut)"> <img src="logos/brands/tump.png" width="36" height="36" alt="Trường Đại học Y Dược (ĐH Thái Nguyên)" title="Trường Đại học Y Dược (ĐH Thái Nguyên) (tump)"> <img src="logos/brands/hdiu.png" width="36" height="36" alt="Trường Đại học Đông Đô" title="Trường Đại học Đông Đô (hdiu)"> <img src="logos/brands/hpuq.png" width="36" height="36" alt="Trường Đại học Quản lý và Công nghệ Hải Phòng" title="Trường Đại học Quản lý và Công nghệ Hải Phòng (hpuq)"> <img src="logos/brands/hue-university.png" width="36" height="36" alt="Đại học Huế" title="Đại học Huế (hue-university)"> <img src="logos/brands/husc.png" width="36" height="36" alt="Trường Đại học Khoa học, Đại học Huế" title="Trường Đại học Khoa học, Đại học Huế (husc)"> <img src="logos/brands/hce.png" width="36" height="36" alt="Trường Đại học Kinh tế, Đại học Huế" title="Trường Đại học Kinh tế, Đại học Huế (hce)"> <img src="logos/brands/hul.png" width="36" height="36" alt="Trường Đại học Luật, Đại học Huế" title="Trường Đại học Luật, Đại học Huế (hul)"> <img src="logos/brands/hua.png" width="36" height="36" alt="Trường Đại học Nghệ thuật, Đại học Huế" title="Trường Đại học Nghệ thuật, Đại học Huế (hua)"> <img src="logos/brands/hucfl.png" width="36" height="36" alt="Trường Đại học Ngoại ngữ, Đại học Huế" title="Trường Đại học Ngoại ngữ, Đại học Huế (hucfl)"> <img src="logos/brands/huaf.png" width="36" height="36" alt="Trường Đại học Nông Lâm, Đại học Huế" title="Trường Đại học Nông Lâm, Đại học Huế (huaf)"> <img src="logos/brands/huce.png" width="36" height="36" alt="Trường Đại học Sư phạm, Đại học Huế" title="Trường Đại học Sư phạm, Đại học Huế (huce)"> <img src="logos/brands/hume.png" width="36" height="36" alt="Trường Đại học Y Dược, Đại học Huế" title="Trường Đại học Y Dược, Đại học Huế (hume)"> <img src="logos/brands/huht.png" width="36" height="36" alt="Trường Du lịch, Đại học Huế" title="Trường Du lịch, Đại học Huế (huht)"> <img src="logos/brands/udn.png" width="36" height="36" alt="Đại học Đà Nẵng" title="Đại học Đà Nẵng (udn)"> <img src="logos/brands/dut.png" width="36" height="36" alt="Trường Đại học Bách khoa, Đại học Đà Nẵng" title="Trường Đại học Bách khoa, Đại học Đà Nẵng (dut)"> <img src="logos/brands/dnufl.png" width="36" height="36" alt="Trường Đại học Ngoại ngữ, Đại học Đà Nẵng" title="Trường Đại học Ngoại ngữ, Đại học Đà Nẵng (dnufl)"> <img src="logos/brands/dnute.png" width="36" height="36" alt="Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng" title="Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng (dnute)"> <img src="logos/brands/vku.png" width="36" height="36" alt="Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn" title="Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn (vku)"> <img src="logos/brands/dumtp.png" width="36" height="36" alt="Trường Đại học Kỹ thuật Y Dược Đà Nẵng" title="Trường Đại học Kỹ thuật Y Dược Đà Nẵng (dumtp)"> <img src="logos/brands/dsu.png" width="36" height="36" alt="Trường Đại học Thể dục Thể thao Đà Nẵng" title="Trường Đại học Thể dục Thể thao Đà Nẵng (dsu)"> <img src="logos/brands/dtu.png" width="36" height="36" alt="Đại học Duy Tân" title="Đại học Duy Tân (dtu)"> <img src="logos/brands/adu.png" width="36" height="36" alt="Trường Đại học Kiến trúc Đà Nẵng" title="Trường Đại học Kiến trúc Đà Nẵng (adu)"> <img src="logos/brands/pxu.png" width="36" height="36" alt="Trường Đại học Phú Xuân" title="Trường Đại học Phú Xuân (pxu)"> <img src="logos/brands/pyu.png" width="36" height="36" alt="Trường Đại học Phú Yên" title="Trường Đại học Phú Yên (pyu)"> <img src="logos/brands/muce.png" width="36" height="36" alt="Trường Đại học Xây dựng Miền Trung" title="Trường Đại học Xây dựng Miền Trung (muce)"> <img src="logos/brands/hue-academy-of-music.png" width="36" height="36" alt="Học viện Âm nhạc Huế" title="Học viện Âm nhạc Huế (hue-academy-of-music)"> <img src="logos/brands/vnuhcm.png" width="36" height="36" alt="Đại học Quốc gia Thành phố Hồ Chí Minh" title="Đại học Quốc gia Thành phố Hồ Chí Minh (vnuhcm)"> <img src="logos/brands/hcmut.png" width="36" height="36" alt="Trường Đại học Bách khoa, ĐHQG-HCM" title="Trường Đại học Bách khoa, ĐHQG-HCM (hcmut)"> <img src="logos/brands/hcmus.png" width="36" height="36" alt="Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM" title="Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (hcmus)"> <img src="logos/brands/uel.png" width="36" height="36" alt="Trường Đại học Kinh tế - Luật, ĐHQG-HCM" title="Trường Đại học Kinh tế - Luật, ĐHQG-HCM (uel)"> <img src="logos/brands/hcmue.png" width="36" height="36" alt="Trường Đại học Sư phạm Thành phố Hồ Chí Minh" title="Trường Đại học Sư phạm Thành phố Hồ Chí Minh (hcmue)"> <img src="logos/brands/ump.png" width="36" height="36" alt="Đại học Y Dược Thành phố Hồ Chí Minh" title="Đại học Y Dược Thành phố Hồ Chí Minh (ump)"> <img src="logos/brands/iuh.png" width="36" height="36" alt="Trường Đại học Công nghiệp Thành phố Hồ Chí Minh" title="Trường Đại học Công nghiệp Thành phố Hồ Chí Minh (iuh)"> <img src="logos/brands/huit.png" width="36" height="36" alt="Trường Đại học Công Thương Thành phố Hồ Chí Minh" title="Trường Đại học Công Thương Thành phố Hồ Chí Minh (huit)"> <img src="logos/brands/uth.png" width="36" height="36" alt="Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh" title="Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (uth)"> <img src="logos/brands/uah.png" width="36" height="36" alt="Trường Đại học Kiến trúc Thành phố Hồ Chí Minh" title="Trường Đại học Kiến trúc Thành phố Hồ Chí Minh (uah)"> <img src="logos/brands/ush.png" width="36" height="36" alt="Trường Đại học Thể dục Thể thao Thành phố Hồ Chí Minh" title="Trường Đại học Thể dục Thể thao Thành phố Hồ Chí Minh (ush)"> <img src="logos/brands/vhs.png" width="36" height="36" alt="Trường Đại học Văn hóa Thành phố Hồ Chí Minh" title="Trường Đại học Văn hóa Thành phố Hồ Chí Minh (vhs)"> <img src="logos/brands/hca.png" width="36" height="36" alt="Học viện Cán bộ Thành phố Hồ Chí Minh" title="Học viện Cán bộ Thành phố Hồ Chí Minh (hca)"> <img src="logos/brands/stu.png" width="36" height="36" alt="Trường Đại học Công nghệ Sài Gòn" title="Trường Đại học Công nghệ Sài Gòn (stu)"> <img src="logos/brands/gdu.png" width="36" height="36" alt="Trường Đại học Gia Định" title="Trường Đại học Gia Định (gdu)"> <img src="logos/brands/hsu.png" width="36" height="36" alt="Trường Đại học Hoa Sen" title="Trường Đại học Hoa Sen (hsu)"> <img src="logos/brands/dhv.png" width="36" height="36" alt="Trường Đại học Hùng Vương Thành phố Hồ Chí Minh" title="Trường Đại học Hùng Vương Thành phố Hồ Chí Minh (dhv)"> <img src="logos/brands/huflit.png" width="36" height="36" alt="Trường Đại học Ngoại ngữ - Tin học Thành phố Hồ Chí Minh" title="Trường Đại học Ngoại ngữ - Tin học Thành phố Hồ Chí Minh (huflit)"> <img src="logos/brands/umt.png" width="36" height="36" alt="Trường Đại học Quản lý và Công nghệ Thành phố Hồ Chí Minh" title="Trường Đại học Quản lý và Công nghệ Thành phố Hồ Chí Minh (umt)"> <img src="logos/brands/hiu.png" width="36" height="36" alt="Trường Đại học Quốc tế Hồng Bàng" title="Trường Đại học Quốc tế Hồng Bàng (hiu)"> <img src="logos/brands/tdmu.png" width="36" height="36" alt="Trường Đại học Thủ Dầu Một" title="Trường Đại học Thủ Dầu Một (tdmu)"> <img src="logos/brands/vgu.png" width="36" height="36" alt="Trường Đại học Việt Đức" title="Trường Đại học Việt Đức (vgu)"> <img src="logos/brands/eiu.png" width="36" height="36" alt="Trường Đại học Quốc tế Miền Đông" title="Trường Đại học Quốc tế Miền Đông (eiu)"> <img src="logos/brands/lhu.png" width="36" height="36" alt="Trường Đại học Lạc Hồng" title="Trường Đại học Lạc Hồng (lhu)"> <img src="logos/brands/bvu.png" width="36" height="36" alt="Trường Đại học Bà Rịa - Vũng Tàu" title="Trường Đại học Bà Rịa - Vũng Tàu (bvu)"> <img src="logos/brands/dthu.png" width="36" height="36" alt="Trường Đại học Đồng Tháp" title="Trường Đại học Đồng Tháp (dthu)"> <img src="logos/brands/vlute.png" width="36" height="36" alt="Trường Đại học Công nghệ Kỹ thuật Vĩnh Long" title="Trường Đại học Công nghệ Kỹ thuật Vĩnh Long (vlute)"> <img src="logos/brands/mku.png" width="36" height="36" alt="Trường Đại học Cửu Long" title="Trường Đại học Cửu Long (mku)"> <img src="logos/brands/mtu.png" width="36" height="36" alt="Trường Đại học Xây dựng Miền Tây" title="Trường Đại học Xây dựng Miền Tây (mtu)"> <img src="logos/brands/ctut.png" width="36" height="36" alt="Trường Đại học Kỹ thuật - Công nghệ Cần Thơ" title="Trường Đại học Kỹ thuật - Công nghệ Cần Thơ (ctut)"> <img src="logos/brands/taydo.png" width="36" height="36" alt="Trường Đại học Tây Đô" title="Trường Đại học Tây Đô (taydo)"> <img src="logos/brands/dnu.png" width="36" height="36" alt="Trường Đại học Đại Nam" title="Trường Đại học Đại Nam (dnu)"> <img src="logos/brands/hcmussh.png" width="36" height="36" alt="Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQG-HCM" title="Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQG-HCM (hcmussh)"> <img src="logos/brands/hub.png" width="36" height="36" alt="Trường Đại học Ngân hàng Thành phố Hồ Chí Minh" title="Trường Đại học Ngân hàng Thành phố Hồ Chí Minh (hub)"> <img src="logos/brands/siu.png" width="36" height="36" alt="Trường Đại học Quốc tế Sài Gòn" title="Trường Đại học Quốc tế Sài Gòn (siu)"> <img src="logos/brands/kgu.png" width="36" height="36" alt="Trường Đại học Kiên Giang" title="Trường Đại học Kiên Giang (kgu)">

**Fashion** · MCC 5651, 5699

<img src="logos/brands/dirtycoins.png" width="36" height="36" alt="DirtyCoins (DICO)" title="DirtyCoins (DICO) (dirtycoins)"> <img src="logos/brands/swe.png" width="36" height="36" alt="SWE" title="SWE (swe)"> <img src="logos/brands/degrey.png" width="36" height="36" alt="Degrey" title="Degrey (degrey)"> <img src="logos/brands/levents.png" width="36" height="36" alt="Levents" title="Levents (levents)"> <img src="logos/brands/hades.png" width="36" height="36" alt="HADES" title="HADES (hades)"> <img src="logos/brands/paradox.png" width="36" height="36" alt="Paradox" title="Paradox (paradox)"> <img src="logos/brands/tsun.png" width="36" height="36" alt="TSUN" title="TSUN (tsun)"> <img src="logos/brands/owen.png" width="36" height="36" alt="Owen" title="Owen (owen)"> <img src="logos/brands/lider.png" width="36" height="36" alt="LIDER" title="LIDER (lider)"> <img src="logos/brands/teelab.png" width="36" height="36" alt="Teelab" title="Teelab (teelab)"> <img src="logos/brands/street-gang.png" width="36" height="36" alt="Street Gang" title="Street Gang (street-gang)"> <img src="logos/brands/cocosin.png" width="36" height="36" alt="COCOSIN" title="COCOSIN (cocosin)"> <img src="logos/brands/clownz.png" width="36" height="36" alt="ClownZ" title="ClownZ (clownz)"> <img src="logos/brands/dottie.png" width="36" height="36" alt="Dottie" title="Dottie (dottie)"> <img src="logos/brands/floralpunk.png" width="36" height="36" alt="Floralpunk" title="Floralpunk (floralpunk)"> <img src="logos/brands/bad-rabbit.png" width="36" height="36" alt="Bad Rabbit" title="Bad Rabbit (bad-rabbit)"> <img src="logos/brands/lee-and-tee.png" width="36" height="36" alt="Lee & Tee" title="Lee & Tee (lee-and-tee)"> <img src="logos/brands/lamer.png" width="36" height="36" alt="Lamer" title="Lamer (lamer)"> <img src="logos/brands/canifa.png" width="36" height="36" alt="Canifa" title="Canifa (canifa)"> <img src="logos/brands/elise.png" width="36" height="36" alt="Elise" title="Elise (elise)"> <img src="logos/brands/yody.png" width="36" height="36" alt="Yody" title="Yody (yody)"> <img src="logos/brands/coolmate.png" width="36" height="36" alt="Coolmate" title="Coolmate (coolmate)"> <img src="logos/brands/viet-tien.png" width="36" height="36" alt="Việt Tiến" title="Việt Tiến (viet-tien)"> <img src="logos/brands/aristino.png" width="36" height="36" alt="Aristino" title="Aristino (aristino)"> <img src="logos/brands/vascara.png" width="36" height="36" alt="Vascara" title="Vascara (vascara)"> <img src="logos/brands/juno.png" width="36" height="36" alt="Juno" title="Juno (juno)"> <img src="logos/brands/ananas.png" width="36" height="36" alt="Ananas" title="Ananas (ananas)"> <img src="logos/brands/eva-de-eva.png" width="36" height="36" alt="Eva de Eva" title="Eva de Eva (eva-de-eva)"> <img src="logos/brands/may-10.png" width="36" height="36" alt="May 10" title="May 10 (may-10)"> <img src="logos/brands/novelty.png" width="36" height="36" alt="Novelty" title="Novelty (novelty)"> <img src="logos/brands/bitis.png" width="36" height="36" alt="Biti's" title="Biti's (bitis)"> <img src="logos/brands/sixdo.png" width="36" height="36" alt="Sixdo" title="Sixdo (sixdo)"> <img src="logos/brands/couple-tx.png" width="36" height="36" alt="Couple TX" title="Couple TX (couple-tx)"> <img src="logos/brands/4men.png" width="36" height="36" alt="4MEN" title="4MEN (4men)"> <img src="logos/brands/marc-fashion.png" width="36" height="36" alt="Marc Fashion" title="Marc Fashion (marc-fashion)"> <img src="logos/brands/highway-menswear.png" width="36" height="36" alt="Highway Menswear" title="Highway Menswear (highway-menswear)"> <img src="logos/brands/torano.png" width="36" height="36" alt="Torano" title="Torano (torano)"> <img src="logos/brands/ninomaxx.png" width="36" height="36" alt="Ninomaxx" title="Ninomaxx (ninomaxx)"> <img src="logos/brands/vina-giay.png" width="36" height="36" alt="Vina-Giầy" title="Vina-Giầy (vina-giay)"> <img src="logos/brands/libe-workshop.png" width="36" height="36" alt="Libé Workshop" title="Libé Workshop (libe-workshop)"> <img src="logos/brands/nem.png" width="36" height="36" alt="NEM" title="NEM (nem)">

**Jewelry** · MCC 5944

<img src="logos/brands/pnj.png" width="36" height="36" alt="PNJ" title="PNJ (pnj)"> <img src="logos/brands/doji.png" width="36" height="36" alt="DOJI" title="DOJI (doji)"> <img src="logos/brands/phu-quy.png" width="36" height="36" alt="Phú Quý" title="Phú Quý (phu-quy)">

**Malls** · MCC 5311

<img src="logos/brands/vincom-retail.png" width="36" height="36" alt="Vincom Retail" title="Vincom Retail (vincom-retail)"> <img src="logos/brands/hung-vuong-plaza.png" width="36" height="36" alt="Hùng Vương Plaza" title="Hùng Vương Plaza (hung-vuong-plaza)"> <img src="logos/brands/takashimaya.png" width="36" height="36" alt="Takashimaya" title="Takashimaya (takashimaya)"> <img src="logos/brands/crescent-mall.png" width="36" height="36" alt="Crescent Mall" title="Crescent Mall (crescent-mall)">

**Eyewear** · MCC 8043

<img src="logos/brands/owndays.png" width="36" height="36" alt="OWNDAYS" title="OWNDAYS (owndays)">

**Mom & baby** · MCC 5641

<img src="logos/brands/con-cung.png" width="36" height="36" alt="Con Cưng" title="Con Cưng (con-cung)"> <img src="logos/brands/kids-plaza.png" width="36" height="36" alt="Kids Plaza" title="Kids Plaza (kids-plaza)">

**Pets** · MCC 5995

<img src="logos/brands/pet-mart.png" width="36" height="36" alt="Pet Mart" title="Pet Mart (pet-mart)">

**Finance & investing** · MCC 6211

<img src="logos/brands/horsemoon.png" width="36" height="36" alt="Horsemoon" title="Horsemoon (horsemoon)">

**Software & apps** · MCC 5817

<img src="logos/brands/parrot-tts.png" width="36" height="36" alt="Parrot-TTS" title="Parrot-TTS (parrot-tts)">

</details>

<details>
<summary><b>Dishes · Món ăn (36)</b></summary>

**Miền Bắc**

<img src="logos/dishes/pho-bo.svg" width="56" height="56" alt="Phở bò" title="Phở bò (pho-bo)"> <img src="logos/dishes/bun-cha.svg" width="56" height="56" alt="Bún chả" title="Bún chả (bun-cha)"> <img src="logos/dishes/bun-thang.svg" width="56" height="56" alt="Bún thang" title="Bún thang (bun-thang)"> <img src="logos/dishes/cha-ca-la-vong.svg" width="56" height="56" alt="Chả cá Lã Vọng" title="Chả cá Lã Vọng (cha-ca-la-vong)"> <img src="logos/dishes/banh-cuon.svg" width="56" height="56" alt="Bánh cuốn" title="Bánh cuốn (banh-cuon)"> <img src="logos/dishes/bun-dau-mam-tom.svg" width="56" height="56" alt="Bún đậu mắm tôm" title="Bún đậu mắm tôm (bun-dau-mam-tom)"> <img src="logos/dishes/banh-chung.svg" width="56" height="56" alt="Bánh chưng" title="Bánh chưng (banh-chung)"> <img src="logos/dishes/nem-ran.svg" width="56" height="56" alt="Nem rán" title="Nem rán (nem-ran)"> <img src="logos/dishes/xoi-xeo.svg" width="56" height="56" alt="Xôi xéo" title="Xôi xéo (xoi-xeo)"> <img src="logos/dishes/ca-phe-trung.svg" width="56" height="56" alt="Cà phê trứng" title="Cà phê trứng (ca-phe-trung)"> <img src="logos/dishes/banh-da-cua.svg" width="56" height="56" alt="Bánh đa cua" title="Bánh đa cua (banh-da-cua)"> <img src="logos/dishes/cha-muc.svg" width="56" height="56" alt="Chả mực" title="Chả mực (cha-muc)">

<img src="logos/dishes/pho-bo-seal.svg" width="56" height="56" alt="Phở bò seal" title="Phở bò · Hà Nội"> <img src="logos/dishes/bun-cha-seal.svg" width="56" height="56" alt="Bún chả seal" title="Bún chả · Hà Nội"> <img src="logos/dishes/bun-thang-seal.svg" width="56" height="56" alt="Bún thang seal" title="Bún thang · Hà Nội"> <img src="logos/dishes/cha-ca-la-vong-seal.svg" width="56" height="56" alt="Chả cá Lã Vọng seal" title="Chả cá Lã Vọng · Phố Chả Cá, Hà Nội"> <img src="logos/dishes/banh-cuon-seal.svg" width="56" height="56" alt="Bánh cuốn seal" title="Bánh cuốn · Thanh Trì, Hà Nội"> <img src="logos/dishes/bun-dau-mam-tom-seal.svg" width="56" height="56" alt="Bún đậu mắm tôm seal" title="Bún đậu mắm tôm · Hà Nội"> <img src="logos/dishes/banh-chung-seal.svg" width="56" height="56" alt="Bánh chưng seal" title="Bánh chưng · Đồng bằng Bắc Bộ"> <img src="logos/dishes/nem-ran-seal.svg" width="56" height="56" alt="Nem rán seal" title="Nem rán · Hà Nội"> <img src="logos/dishes/xoi-xeo-seal.svg" width="56" height="56" alt="Xôi xéo seal" title="Xôi xéo · Hà Nội"> <img src="logos/dishes/ca-phe-trung-seal.svg" width="56" height="56" alt="Cà phê trứng seal" title="Cà phê trứng · Phố cổ Hà Nội"> <img src="logos/dishes/banh-da-cua-seal.svg" width="56" height="56" alt="Bánh đa cua seal" title="Bánh đa cua · Hải Phòng"> <img src="logos/dishes/cha-muc-seal.svg" width="56" height="56" alt="Chả mực seal" title="Chả mực · Hạ Long, Quảng Ninh">

**Miền Trung**

<img src="logos/dishes/bun-bo-hue.svg" width="56" height="56" alt="Bún bò Huế" title="Bún bò Huế (bun-bo-hue)"> <img src="logos/dishes/mi-quang.svg" width="56" height="56" alt="Mì Quảng" title="Mì Quảng (mi-quang)"> <img src="logos/dishes/cao-lau.svg" width="56" height="56" alt="Cao lầu" title="Cao lầu (cao-lau)"> <img src="logos/dishes/banh-beo.svg" width="56" height="56" alt="Bánh bèo chén" title="Bánh bèo chén (banh-beo)"> <img src="logos/dishes/banh-bot-loc.svg" width="56" height="56" alt="Bánh bột lọc" title="Bánh bột lọc (banh-bot-loc)"> <img src="logos/dishes/com-hen.svg" width="56" height="56" alt="Cơm hến" title="Cơm hến (com-hen)"> <img src="logos/dishes/nem-lui.svg" width="56" height="56" alt="Nem lụi" title="Nem lụi (nem-lui)"> <img src="logos/dishes/banh-mi-hoi-an.svg" width="56" height="56" alt="Bánh mì Hội An" title="Bánh mì Hội An (banh-mi-hoi-an)"> <img src="logos/dishes/banh-can.svg" width="56" height="56" alt="Bánh căn" title="Bánh căn (banh-can)"> <img src="logos/dishes/bun-cha-ca.svg" width="56" height="56" alt="Bún chả cá" title="Bún chả cá (bun-cha-ca)"> <img src="logos/dishes/com-ga.svg" width="56" height="56" alt="Cơm gà" title="Cơm gà (com-ga)"> <img src="logos/dishes/banh-trang-cuon-thit-heo.svg" width="56" height="56" alt="Bánh tráng cuốn thịt heo" title="Bánh tráng cuốn thịt heo (banh-trang-cuon-thit-heo)">

<img src="logos/dishes/bun-bo-hue-seal.svg" width="56" height="56" alt="Bún bò Huế seal" title="Bún bò Huế · Huế"> <img src="logos/dishes/mi-quang-seal.svg" width="56" height="56" alt="Mì Quảng seal" title="Mì Quảng · Quảng Nam"> <img src="logos/dishes/cao-lau-seal.svg" width="56" height="56" alt="Cao lầu seal" title="Cao lầu · Hội An"> <img src="logos/dishes/banh-beo-seal.svg" width="56" height="56" alt="Bánh bèo chén seal" title="Bánh bèo chén · Huế"> <img src="logos/dishes/banh-bot-loc-seal.svg" width="56" height="56" alt="Bánh bột lọc seal" title="Bánh bột lọc · Huế"> <img src="logos/dishes/com-hen-seal.svg" width="56" height="56" alt="Cơm hến seal" title="Cơm hến · Cồn Hến, Huế"> <img src="logos/dishes/nem-lui-seal.svg" width="56" height="56" alt="Nem lụi seal" title="Nem lụi · Huế"> <img src="logos/dishes/banh-mi-hoi-an-seal.svg" width="56" height="56" alt="Bánh mì Hội An seal" title="Bánh mì Hội An · Hội An"> <img src="logos/dishes/banh-can-seal.svg" width="56" height="56" alt="Bánh căn seal" title="Bánh căn · Phan Rang, Ninh Thuận"> <img src="logos/dishes/bun-cha-ca-seal.svg" width="56" height="56" alt="Bún chả cá seal" title="Bún chả cá · Đà Nẵng"> <img src="logos/dishes/com-ga-seal.svg" width="56" height="56" alt="Cơm gà seal" title="Cơm gà · Hội An · Tam Kỳ"> <img src="logos/dishes/banh-trang-cuon-thit-heo-seal.svg" width="56" height="56" alt="Bánh tráng cuốn thịt heo seal" title="Bánh tráng cuốn thịt heo · Đà Nẵng">

**Miền Nam**

<img src="logos/dishes/com-tam.svg" width="56" height="56" alt="Cơm tấm" title="Cơm tấm (com-tam)"> <img src="logos/dishes/banh-xeo.svg" width="56" height="56" alt="Bánh xèo" title="Bánh xèo (banh-xeo)"> <img src="logos/dishes/goi-cuon.svg" width="56" height="56" alt="Gỏi cuốn" title="Gỏi cuốn (goi-cuon)"> <img src="logos/dishes/hu-tieu-nam-vang.svg" width="56" height="56" alt="Hủ tiếu Nam Vang" title="Hủ tiếu Nam Vang (hu-tieu-nam-vang)"> <img src="logos/dishes/banh-khot.svg" width="56" height="56" alt="Bánh khọt" title="Bánh khọt (banh-khot)"> <img src="logos/dishes/lau-mam.svg" width="56" height="56" alt="Lẩu mắm" title="Lẩu mắm (lau-mam)"> <img src="logos/dishes/ca-loc-nuong-trui.svg" width="56" height="56" alt="Cá lóc nướng trui" title="Cá lóc nướng trui (ca-loc-nuong-trui)"> <img src="logos/dishes/ca-kho-to.svg" width="56" height="56" alt="Cá kho tộ" title="Cá kho tộ (ca-kho-to)"> <img src="logos/dishes/banh-canh-cua.svg" width="56" height="56" alt="Bánh canh cua" title="Bánh canh cua (banh-canh-cua)"> <img src="logos/dishes/che-ba-mau.svg" width="56" height="56" alt="Chè ba màu" title="Chè ba màu (che-ba-mau)"> <img src="logos/dishes/banh-tet.svg" width="56" height="56" alt="Bánh tét" title="Bánh tét (banh-tet)"> <img src="logos/dishes/ca-phe-sua-da.svg" width="56" height="56" alt="Cà phê sữa đá" title="Cà phê sữa đá (ca-phe-sua-da)">

<img src="logos/dishes/com-tam-seal.svg" width="56" height="56" alt="Cơm tấm seal" title="Cơm tấm · Sài Gòn"> <img src="logos/dishes/banh-xeo-seal.svg" width="56" height="56" alt="Bánh xèo seal" title="Bánh xèo · Miền Tây"> <img src="logos/dishes/goi-cuon-seal.svg" width="56" height="56" alt="Gỏi cuốn seal" title="Gỏi cuốn · Sài Gòn"> <img src="logos/dishes/hu-tieu-nam-vang-seal.svg" width="56" height="56" alt="Hủ tiếu Nam Vang seal" title="Hủ tiếu Nam Vang · Sài Gòn"> <img src="logos/dishes/banh-khot-seal.svg" width="56" height="56" alt="Bánh khọt seal" title="Bánh khọt · Vũng Tàu"> <img src="logos/dishes/lau-mam-seal.svg" width="56" height="56" alt="Lẩu mắm seal" title="Lẩu mắm · Cần Thơ · miền Tây"> <img src="logos/dishes/ca-loc-nuong-trui-seal.svg" width="56" height="56" alt="Cá lóc nướng trui seal" title="Cá lóc nướng trui · Đồng bằng sông Cửu Long"> <img src="logos/dishes/ca-kho-to-seal.svg" width="56" height="56" alt="Cá kho tộ seal" title="Cá kho tộ · Miền Tây"> <img src="logos/dishes/banh-canh-cua-seal.svg" width="56" height="56" alt="Bánh canh cua seal" title="Bánh canh cua · Sài Gòn"> <img src="logos/dishes/che-ba-mau-seal.svg" width="56" height="56" alt="Chè ba màu seal" title="Chè ba màu · Sài Gòn"> <img src="logos/dishes/banh-tet-seal.svg" width="56" height="56" alt="Bánh tét seal" title="Bánh tét · Nam Bộ"> <img src="logos/dishes/ca-phe-sua-da-seal.svg" width="56" height="56" alt="Cà phê sữa đá seal" title="Cà phê sữa đá · Sài Gòn">

</details>

<details>
<summary><b>Line icons · Di sản (513)</b></summary>

Three icons from each of the 32 provinces. All 513, with names and a copy button, are on the [icons page](https://vnlogos.com/icons/).

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/readme-lines-dark.svg"><img src=".github/readme/readme-lines-light.svg" width="800" alt="96 line icons, three from each province: Tràng An, Tam Cốc, Hang Múa, Khuê Văn Các, Hồ Gươm · Tháp Rùa, Chùa Một Cột…"></picture>

</details>

<!-- GALLERY:END -->

---

<p align="center"><sub>Code, data, dishes and line icons: MIT. Bank and brand logos: their owners.</sub></p>
