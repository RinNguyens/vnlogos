<p align="center">
  <img src="site/assets/xu-512.png" width="112" height="112" alt="Xu, the vnlogos mascot">
</p>

<h1 align="center">vnlogos</h1>

<p align="center">
  <b>Every logo on a Vietnamese card statement.</b><br>
  <i>Logo ngân hàng &amp; thương hiệu Việt.</i>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vnlogos"><img src="https://img.shields.io/npm/v/vnlogos?color=e7b14c&label=npm" alt="npm version"></a>
  <a href="https://github.com/RinNguyens/vnlogos/actions/workflows/ci.yml"><img src="https://github.com/RinNguyens/vnlogos/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-d8402c" alt="MIT license for code and data"></a>
  <img src="https://img.shields.io/badge/dependencies-0-3c2e24" alt="No dependencies">
</p>

<p align="center">
  <a href="https://rinnguyens.github.io/vnlogos/"><b>Website</b></a> ·
  <a href="https://rinnguyens.github.io/vnlogos/docs/">Docs</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#tiếng-việt">Tiếng Việt</a> ·
  <a href="#gallery">Gallery</a>
</p>

---

vnlogos is an open library of **39 Vietnamese bank logos** and **99 merchant brand logos**: the names people actually see on their card statements, from Vietcombank and Techcombank to GS25, Highlands Coffee, Grab, Phúc Long and the bánh mì shop down the road.

Every logo comes with the data you need around it:

- **Brand colours** for tiles, fallbacks and themes.
- **Statement spellings**: how the name is printed on receipts and bank statements (`POS GS25 HCM`, `SHOPEEPAY*SHOPEE`).
- **MCCs**: the merchant category codes each brand usually charges under.
- **A matcher** that turns raw statement text into a brand.

Use it four ways: an `npx` command that writes React components into your project, an npm package with files, data URIs and typed data, a shadcn registry, or plain links from a CDN. No dependencies.

## Contents

- [Quick start](#quick-start)
- [The npx CLI](#the-npx-cli)
- [Components](#components)
- [The npm package](#the-npm-package)
  - [Data](#data)
  - [Statement matching](#statement-matching)
  - [Files and data URIs](#files-and-data-uris)
  - [React helpers](#react-helpers)
- [shadcn registry](#shadcn-registry)
- [CDN and JSON](#cdn-and-json)
- [What's inside](#whats-inside)
- [Development](#development)
- [Contributing](#contributing)
- [Trademarks](#trademarks)
- [Tiếng Việt](#tiếng-việt)
- [Gallery](#gallery)

## Quick start

Add logos to a React project as components. No install needed:

```bash
npx vnlogos add vcb highlands
```

```
✓ components/logos/vcb.tsx  <VcbLogo />
✓ components/logos/highlands.tsx  <HighlandsLogo />
```

```tsx
import { VcbLogo } from "@/components/logos/vcb";
import { HighlandsLogo } from "@/components/logos/highlands";

export function Payment() {
  return (
    <>
      <VcbLogo height={24} />
      <VcbLogo variant="mono" tint="#fff" />
      <HighlandsLogo size={40} />
    </>
  );
}
```

Each file holds its logo as a data URI, so there is nothing else to copy or configure, and the file is yours to edit. Not using React? See [the npm package](#the-npm-package) or [CDN and JSON](#cdn-and-json).

## The npx CLI

Every command works with `npx`, `pnpm dlx`, `yarn dlx` and `bunx`.

| Command | What it does |
| --- | --- |
| `vnlogos add <id...>` | Writes one React component per logo into your project. |
| `vnlogos list [query]` | Lists ids and names. `--banks` or `--brands` narrows it. |
| `vnlogos info <id>` | Colours, MCCs, statement spellings and file paths. |
| `vnlogos copy <dir>` | Copies every PNG and SVG into a folder, such as `public/logos`. |

Options for `add`:

| Option | Default |
| --- | --- |
| `--dir <path>` | `src/components/logos` when there is a `src` folder, else `components/logos` |
| `--js` | Writes `.jsx`. Without a `tsconfig.json` this is already the default. |
| `--overwrite` | Replaces a file that already exists; otherwise it is kept. |

```bash
npx vnlogos list coffee
npx vnlogos info phuc-long
npx vnlogos copy public/logos --banks
```

Ids are lower case without accents: `phuc-long`, `bach-hoa-xanh`. Banks use their short code: `vcb`, `tcb`, `mbb`. Find any id on the [website](https://rinnguyens.github.io/vnlogos/) or with `npx vnlogos list`.

## Components

Brand components draw a square tile; bank components draw the wordmark at a fixed height.

| Prop | Applies to | Default | Meaning |
| --- | --- | --- | --- |
| `size` | Brands | `40` | Tile side in px. |
| `radius` | Brands | 24% of size | Corner radius in px. |
| `height` | Banks | `24` | Height in px; width follows the logo. |
| `variant` | Banks | `"color"` | `"mono"` draws the logo in one colour through a CSS mask. |
| `tint` | Banks | `currentColor` | The colour for `variant="mono"`. |

Every other prop goes to the `<img>` (`className`, `alt`, `loading`…). Bank logos in colour are made for light backgrounds; on a dark one, use `variant="mono"` with a light `tint`, or put the logo on a white plate.

## The npm package

```bash
npm install vnlogos
```

Also `pnpm add vnlogos`, `yarn add vnlogos` or `bun add vnlogos`. Node 18 or later. ESM, CommonJS and TypeScript types are included; React is an optional peer, only needed for `vnlogos/react`.

| Import | Gives you |
| --- | --- |
| `vnlogos` | `brands`, `banks`, `getBrand`, `getBank`, `matchBrand`, `logoUrl`, `tokens` |
| `vnlogos/brands/<id>.png` | The brand tile file, for your bundler |
| `vnlogos/banks/<id>.(svg\|png)` | The bank logo file; `<id>-mono` is its one-colour mask |
| `vnlogos/inline` | Every logo as a `data:` URI, one module each: `brandGs25`, `bankVcb` |
| `vnlogos/inline/<kind>/<id>` | One logo as a `data:` URI (default export) |
| `vnlogos/react` | `<BrandTile>`, `<BankLogo>`, `<LogoProvider>` |
| `vnlogos/meta.json` | All the data as JSON |

### Data

```ts
import { brands, banks, getBrand, getBank } from "vnlogos";

getBrand("gs25");
// {
//   id: "gs25", name: "GS25", mark: "GS25",
//   background: "#0A8FD1", foreground: "#FFFFFF",
//   aliases: ["gs 25"], category: "Convenience", mccs: ["5499"],
//   logo: { file: "brands/gs25.png", format: "png", width: 512, height: 512, bytes: … }
// }

getBank("vcb").logos.color.file; // "banks/vcb.png"
```

**Brands**

| Field | Meaning |
| --- | --- |
| `id` | Lower-case kebab-case key, also the file name. |
| `name` | Display name with accents: “Phúc Long”. |
| `mark` | One to four characters to draw when there is no image. |
| `background`<br>`foreground` | Tile and mark colours, `#RRGGBB`. The background matches the edge of the logo. |
| `aliases` | Other ways the name is printed on receipts and statements. |
| `category`<br>`mccs` | The kind of merchant and the MCCs it usually charges under. |
| `logo` | File path, format, size in px and bytes. |

**Banks**

| Field | Meaning |
| --- | --- |
| `id` | The bank's short code: `vcb`, `tcb`, `mbb`. |
| `name` | Display name. |
| `color`<br>`accent` | The two logo colours. |
| `cardsUrl` | The bank's credit card page. |
| `logos.color` | The logo file as published. |
| `logos.mono`<br>`oneColour` | To draw the logo in one colour, use `logos.mono ?? logos.color` as a mask. `mono` exists only where the colour file has a detail a fill would cover (HSBC's white square). `oneColour` is false when the file sits on a solid box (BIDV). |

### Statement matching

`matchBrand()` finds the brand in the merchant name a bank prints. Accents and case don't matter.

```ts
import { matchBrand } from "vnlogos";

matchBrand("POS GS25 HCM")?.id;        // "gs25"
matchBrand("MINISTOP Q.3")?.id;        // "ministop"
matchBrand("Bách hoá xanh Q7")?.name;  // "Bách Hoá Xanh"
matchBrand("Corner shop");             // undefined
```

- A name or alias must appear as whole words, so “Bé Mart” does not match Be.
- When several brands match, the earliest one in the text wins, then the longest.
- One- and two-letter aliases only match the whole text.

### Files and data URIs

Vite, Next.js and webpack turn a file import into a URL:

```ts
import gs25 from "vnlogos/brands/gs25.png";
import vcb from "vnlogos/banks/vcb.png";
```

For email, canvas or PDF work, import a `data:` URI. Each logo is its own module, so a bundler keeps only what you import:

```ts
import { brandGs25, bankVcb } from "vnlogos/inline";
import tcb from "vnlogos/inline/banks/tcb";
```

Don't `import *` from `vnlogos/inline`: that is every logo, about 10 MB.

### React helpers

If you'd rather not copy components, the package has two that load files from a folder:

```bash
npx vnlogos copy public/logos
```

```tsx
import { BrandTile, BankLogo, LogoProvider } from "vnlogos/react";

<LogoProvider baseUrl="/logos">
  <BrandTile brand="highlands" size={44} />
  <BankLogo bank="vcb" height={24} />
  <BankLogo bank="hsbc" variant="mono" color="#fff" />
</LogoProvider>
```

`BrandTile` falls back to the brand's `mark` on its colour when the image is missing; `BankLogo` falls back to the bank's name. Both take `src` to use an imported URL or data URI instead of `baseUrl`.

## shadcn registry

Every logo is also a shadcn registry item, holding the same component `npx vnlogos add` writes:

```bash
npx shadcn@latest add https://rinnguyens.github.io/vnlogos/r/vcb.json
```

Swap `vcb` for any id.

## CDN and JSON

No build step? Link a file from jsDelivr, pinned to a version:

```html
<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.1.0/logos/brands/gs25.png" width="44" alt="GS25">
<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.1.0/logos/banks/vcb.png" height="24" alt="Vietcombank">
```

All the data as one file: `https://cdn.jsdelivr.net/npm/vnlogos@0.1.0/dist/meta.json`.

## What's inside

- **39 banks** that issue credit cards in Vietnam, from Vietcombank, Techcombank, VPBank, BIDV, VietinBank and MB to HSBC, Standard Chartered, Shinhan, UOB, Woori and Cake. 46 files, SVG where the bank publishes one. NCB has no logo file yet.
- **99 merchant brands** in 15 categories: convenience stores, supermarkets, coffee and tea, fast food, restaurants, hotpot and BBQ, bakeries, bars and karaoke, ride-hailing, e-commerce, electronics, pharmacy and beauty, entertainment, fuel and travel. Each is a 512 px square tile.
- **20 MCCs** across the brands.

See them all on the [website](https://rinnguyens.github.io/vnlogos/) or in the [gallery](#gallery) below.

## Development

```
data/            brands.json, banks.json: names, colours, aliases, MCCs
logos/           brands/<id>.png, banks/<id>.(svg|png), banks/<id>-mono.*
src/             core.js (lookups, matchBrand), react.js (components)
bin/             vnlogos.js (the CLI), component.js (component writer)
scripts/         build.mjs, test.mjs, readme.mjs, site.mjs
site/            the website: styles, scripts, docs page, Xu favicon
```

| Command | Does |
| --- | --- |
| `npm run build` | Checks `data/` and `logos/`, then writes `dist/` (ESM, CommonJS, types, data URIs, React). Fails on a missing file, a bad colour, a duplicate id, a non-square tile or a script inside an SVG. |
| `npm test` | Builds, then checks ESM and CommonJS agree, every file exists, matching works and the CLI writes components. |
| `npm run readme` | Rebuilds the gallery at the bottom of this README. |
| `npm run site` | Builds the website into `_site/`: Home, Docs, one page per logo and the shadcn registry. Serve it with `python3 -m http.server -d _site`. |

No dependencies, Node 18+. GitHub Actions run the tests on Node 18, 20 and 22, deploy the website to GitHub Pages from `main`, and publish to npm when a `v*` tag is pushed (needs the `NPM_TOKEN` secret).

## Contributing

New banks, brands and better files are welcome. In short:

1. Add `logos/brands/<id>.png` (square, at least 512 px) or `logos/banks/<id>.svg` (or a PNG at most 240 px high).
2. Add the entry to `data/brands.json` or `data/banks.json`.
3. Run `npm test` and `npm run readme`, then open a pull request with a link to where the logo came from.

Only official sources: the brand's website or press kit, its App Store or Google Play icon, or Wikimedia Commons. Details in [CONTRIBUTING.md](CONTRIBUTING.md). Not sure how? [Suggest a logo](https://github.com/RinNguyens/vnlogos/issues/new?template=add-logo.yml) instead.

## Trademarks

Every logo is a trademark of its owner. vnlogos is not affiliated with or endorsed by any bank or brand in it, and the MIT license covers only the code and data, not the logos. Use a logo to identify a bank or merchant, for example next to a card or a transaction, not to suggest a partnership. See [TRADEMARKS.md](TRADEMARKS.md).

Own a brand and want its logo changed or removed? [Open a removal request](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

---

## Tiếng Việt

**vnlogos** là thư viện mở gồm logo của **39 ngân hàng** và **99 thương hiệu** quen thuộc trên sao kê thẻ ở Việt Nam, kèm màu thương hiệu, các cách viết tên trên sao kê và mã **MCC** thường gặp. Không có dependency.

**Thêm logo vào dự án React bằng một lệnh:**

```bash
npx vnlogos add vcb highlands
```

Lệnh này ghi `components/logos/vcb.tsx` và `components/logos/highlands.tsx` (hoặc `.jsx` nếu dự án không có tsconfig), logo nằm sẵn trong file. Dùng được với `npx`, `pnpm dlx`, `yarn dlx` và `bunx`.

**Các cách dùng khác:**

- `npm install vnlogos`: dữ liệu có type, file PNG/SVG, data URI, component React.
- `matchBrand("POS GS25 HCM")`: nhận diện thương hiệu từ tên merchant trên sao kê, không phân biệt dấu và hoa thường.
- `npx shadcn@latest add https://rinnguyens.github.io/vnlogos/r/vcb.json`: thêm component qua shadcn.
- Link thẳng file từ jsDelivr, xem mục [CDN and JSON](#cdn-and-json).

**Đóng góp:** thêm ngân hàng, thương hiệu hoặc file logo tốt hơn theo [CONTRIBUTING.md](CONTRIBUTING.md). Logo phải lấy từ nguồn chính thức.

**Nhãn hiệu:** mọi logo thuộc về chủ sở hữu. vnlogos không liên kết với hay được bảo trợ bởi bất kỳ thương hiệu nào; giấy phép MIT chỉ áp dụng cho code và dữ liệu. Chủ thương hiệu có thể [yêu cầu sửa hoặc gỡ logo](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

---

## Gallery

<!-- GALLERY:START -->
### Banks · Ngân hàng (39)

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
| <img src="logos/banks/agribank.png" height="20" alt="Agribank"> | `agribank` | Agribank |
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

### Brands · Thương hiệu (99)

**Convenience** · MCC 5499

<img src="logos/brands/gs25.png" width="36" height="36" alt="GS25" title="GS25 (gs25)"> <img src="logos/brands/circle-k.png" width="36" height="36" alt="Circle K" title="Circle K (circle-k)"> <img src="logos/brands/familymart.png" width="36" height="36" alt="FamilyMart" title="FamilyMart (familymart)"> <img src="logos/brands/7-eleven.png" width="36" height="36" alt="7-Eleven" title="7-Eleven (7-eleven)"> <img src="logos/brands/ministop.png" width="36" height="36" alt="Ministop" title="Ministop (ministop)">

**Supermarkets** · MCC 5411, 5300

<img src="logos/brands/winmart.png" width="36" height="36" alt="WinMart" title="WinMart (winmart)"> <img src="logos/brands/coopmart.png" width="36" height="36" alt="Co.opmart" title="Co.opmart (coopmart)"> <img src="logos/brands/bach-hoa-xanh.png" width="36" height="36" alt="Bách Hoá Xanh" title="Bách Hoá Xanh (bach-hoa-xanh)"> <img src="logos/brands/aeon.png" width="36" height="36" alt="AEON" title="AEON (aeon)"> <img src="logos/brands/lotte-mart.png" width="36" height="36" alt="Lotte Mart" title="Lotte Mart (lotte-mart)"> <img src="logos/brands/go.png" width="36" height="36" alt="GO!" title="GO! (go)"> <img src="logos/brands/mm-mega-market.png" width="36" height="36" alt="MM Mega Market" title="MM Mega Market (mm-mega-market)">

**Coffee & fast food** · MCC 5812, 5814

<img src="logos/brands/highlands.png" width="36" height="36" alt="Highlands Coffee" title="Highlands Coffee (highlands)"> <img src="logos/brands/starbucks.png" width="36" height="36" alt="Starbucks" title="Starbucks (starbucks)"> <img src="logos/brands/phuc-long.png" width="36" height="36" alt="Phúc Long" title="Phúc Long (phuc-long)"> <img src="logos/brands/kfc.png" width="36" height="36" alt="KFC" title="KFC (kfc)"> <img src="logos/brands/lotteria.png" width="36" height="36" alt="Lotteria" title="Lotteria (lotteria)"> <img src="logos/brands/jollibee.png" width="36" height="36" alt="Jollibee" title="Jollibee (jollibee)"> <img src="logos/brands/mcdonalds.png" width="36" height="36" alt="McDonald's" title="McDonald's (mcdonalds)"> <img src="logos/brands/pizza-4ps.png" width="36" height="36" alt="Pizza 4P's" title="Pizza 4P's (pizza-4ps)">

**Coffee & tea** · MCC 5814

<img src="logos/brands/katinat.png" width="36" height="36" alt="Katinat" title="Katinat (katinat)"> <img src="logos/brands/the-coffee-house.png" width="36" height="36" alt="The Coffee House" title="The Coffee House (the-coffee-house)"> <img src="logos/brands/trung-nguyen-legend.png" width="36" height="36" alt="Trung Nguyên Legend" title="Trung Nguyên Legend (trung-nguyen-legend)"> <img src="logos/brands/koi-the.png" width="36" height="36" alt="Koi Thé" title="Koi Thé (koi-the)"> <img src="logos/brands/gong-cha.png" width="36" height="36" alt="Gong Cha" title="Gong Cha (gong-cha)"> <img src="logos/brands/mixue.png" width="36" height="36" alt="Mixue" title="Mixue (mixue)"> <img src="logos/brands/phe-la.png" width="36" height="36" alt="Phê La" title="Phê La (phe-la)"> <img src="logos/brands/cong-ca-phe.png" width="36" height="36" alt="Cộng Cà Phê" title="Cộng Cà Phê (cong-ca-phe)"> <img src="logos/brands/tocotoco.png" width="36" height="36" alt="Tocotoco" title="Tocotoco (tocotoco)"> <img src="logos/brands/ong-bau.png" width="36" height="36" alt="Cà phê Ông Bầu" title="Cà phê Ông Bầu (ong-bau)"> <img src="logos/brands/arabica.png" width="36" height="36" alt="%Arabica" title="%Arabica (arabica)">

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

**Electronics & retail** · MCC 5732, 5651, 5942

<img src="logos/brands/the-gioi-di-dong.png" width="36" height="36" alt="Thế Giới Di Động" title="Thế Giới Di Động (the-gioi-di-dong)"> <img src="logos/brands/fpt-shop.png" width="36" height="36" alt="FPT Shop" title="FPT Shop (fpt-shop)"> <img src="logos/brands/dien-may-xanh.png" width="36" height="36" alt="Điện Máy Xanh" title="Điện Máy Xanh (dien-may-xanh)"> <img src="logos/brands/cellphones.png" width="36" height="36" alt="CellphoneS" title="CellphoneS (cellphones)"> <img src="logos/brands/uniqlo.png" width="36" height="36" alt="Uniqlo" title="Uniqlo (uniqlo)"> <img src="logos/brands/fahasa.png" width="36" height="36" alt="Fahasa" title="Fahasa (fahasa)">

**Pharmacy & beauty** · MCC 5912, 5977

<img src="logos/brands/pharmacity.png" width="36" height="36" alt="Pharmacity" title="Pharmacity (pharmacity)"> <img src="logos/brands/long-chau.png" width="36" height="36" alt="Long Châu" title="Long Châu (long-chau)"> <img src="logos/brands/hasaki.png" width="36" height="36" alt="Hasaki" title="Hasaki (hasaki)"> <img src="logos/brands/guardian.png" width="36" height="36" alt="Guardian" title="Guardian (guardian)">

**Entertainment** · MCC 7832, 5968

<img src="logos/brands/cgv.png" width="36" height="36" alt="CGV" title="CGV (cgv)"> <img src="logos/brands/lotte-cinema.png" width="36" height="36" alt="Lotte Cinema" title="Lotte Cinema (lotte-cinema)"> <img src="logos/brands/galaxy-cinema.png" width="36" height="36" alt="Galaxy Cinema" title="Galaxy Cinema (galaxy-cinema)"> <img src="logos/brands/bhd-star.png" width="36" height="36" alt="BHD Star" title="BHD Star (bhd-star)"> <img src="logos/brands/netflix.png" width="36" height="36" alt="Netflix" title="Netflix (netflix)"> <img src="logos/brands/spotify.png" width="36" height="36" alt="Spotify" title="Spotify (spotify)">

**Fuel & travel** · MCC 5541, 4511, 4722

<img src="logos/brands/petrolimex.png" width="36" height="36" alt="Petrolimex" title="Petrolimex (petrolimex)"> <img src="logos/brands/pvoil.png" width="36" height="36" alt="PVOIL" title="PVOIL (pvoil)"> <img src="logos/brands/vietnam-airlines.png" width="36" height="36" alt="Vietnam Airlines" title="Vietnam Airlines (vietnam-airlines)"> <img src="logos/brands/vietjet.png" width="36" height="36" alt="Vietjet Air" title="Vietjet Air (vietjet)"> <img src="logos/brands/bamboo-airways.png" width="36" height="36" alt="Bamboo Airways" title="Bamboo Airways (bamboo-airways)"> <img src="logos/brands/traveloka.png" width="36" height="36" alt="Traveloka" title="Traveloka (traveloka)">

<!-- GALLERY:END -->

---

<p align="center"><sub>Mascot: Xu. Code and data: MIT. Logos: their owners.</sub></p>
