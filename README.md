<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="site/assets/drum-512-light.png">
    <img src="site/assets/drum-512.png" width="112" height="112" alt="vnlogos: a Đông Sơn bronze drum">
  </picture>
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

vnlogos is an open library of **39 Vietnamese bank logos** and **179 merchant brand logos**: the names people actually see on their card statements, from Vietcombank and Techcombank to GS25, Highlands Coffee, Grab, Phúc Long and the bánh mì shop down the road, plus contractors, building materials, architects, furniture, electronics and telecom companies. It also draws **36 famous Vietnamese dishes**, phở to cà phê sữa đá, each as an icon and a round seal logo, and **496 line icons** of landmarks, festivals, crafts and food from 31 provinces.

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
- [Dishes · Món ăn](#dishes--món-ăn)
- [Line icons · Di sản](#line-icons--di-sản)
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
| `vnlogos` | `brands`, `banks`, `dishes`, `lines`, `getBrand`, `getBank`, `getDish`, `getLine`, `matchBrand`, `logoUrl`, `tokens` |
| `vnlogos/brands/<id>.png` | The brand tile file, for your bundler |
| `vnlogos/banks/<id>.(svg\|png)` | The bank logo file; `<id>-mono` is its one-colour mask |
| `vnlogos/dishes/<id>.svg` | The dish icon; `<id>-seal.svg` is its round seal logo |
| `vnlogos/lines/<id>.svg` | A 24 × 24 line icon in `currentColor` |
| `vnlogos/inline` | Every logo as a `data:` URI, one module each: `brandGs25`, `bankVcb`, `dishPhoBo`, `dishPhoBoSeal`, `lineKhueVanCac` |
| `vnlogos/inline/<kind>/<id>` | One logo as a `data:` URI (default export) |
| `vnlogos/react` | `<BrandTile>`, `<BankLogo>`, `<DishLogo>`, `<LineIcon>`, `<LogoProvider>` |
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

## Dishes · Món ăn

36 dishes from the three regions, drawn for vnlogos: 12 from Miền Bắc (phở bò, bún chả, chả cá Lã Vọng, bánh cuốn…), 12 from Miền Trung (bún bò Huế, mì Quảng, cao lầu, bánh bèo…) and 12 from Miền Nam (cơm tấm, bánh xèo, hủ tiếu Nam Vang, cà phê sữa đá…). Each dish has two SVG files, 200 × 200:

- **Icon** (`logos/dishes/<id>.svg`): the dish in three-quarter view on a clear ground: the bowl, the broth, the toppings, the herbs and dipping sauce on the side.
- **Seal** (`logos/dishes/<id>-seal.svg`): a round stamp in the region's colour, with the dish's name on top, its hometown below and the icon in the middle.

```bash
npx vnlogos add pho-bo bun-bo-hue com-tam
```

```tsx
import { PhoBoLogo } from "@/components/logos/pho-bo";

<PhoBoLogo size={48} />            // the icon
<PhoBoLogo size={48} tile />       // on its region's tile colour
<PhoBoLogo size={96} variant="seal" />
```

From the package:

```ts
import { dishes, getDish, logoUrl } from "vnlogos";
import { DishLogo } from "vnlogos/react";

getDish("bun-bo-hue");
// { id: "bun-bo-hue", name: "Bún bò Huế", english: "Spicy lemongrass beef noodle soup",
//   region: "trung", place: "Huế", description: "Nước dùng ninh xương với sả…",
//   background: "#F4E6CB", color: "#5B2C6F", seal: ["BÚN BÒ HUẾ", "CỐ ĐÔ"],
//   logos: { icon: { file: "dishes/bun-bo-hue.svg", … }, seal: { file: "dishes/bun-bo-hue-seal.svg", … } } }

logoUrl(getDish("com-tam"), "/logos", "seal"); // "/logos/dishes/com-tam-seal.svg"
dishes.filter((d) => d.region === "nam");     // the 12 southern dishes

<DishLogo dish="pho-bo" size={48} tile />
<DishLogo dish="bun-bo-hue" variant="seal" size={96} />
```

| Field | Meaning |
| --- | --- |
| `name`<br>`english` | Vietnamese name with accents, and a short English gloss. |
| `region`<br>`place` | `bac`, `trung` or `nam`, and the town the dish is famous from. |
| `description` | One sentence in Vietnamese on what goes into it. |
| `background`<br>`color` | The region's tile colour and seal colour: blue-and-white Bát Tràng glaze for the north, imperial yellow and Huế purple for the centre, coconut green for the south. |
| `seal` | The two lines of text on the seal's ring. |
| `logos.icon`<br>`logos.seal` | The two SVG files. |

The seal text is live SVG text in Bricolage Grotesque, with Be Vietnam Pro, Arial Black and Arial as fallbacks, so it renders in whichever of those the viewer has. The drawings are original artwork made for vnlogos and are MIT licensed with the code.

## Line icons · Di sản

496 line icons of places and culture, 16 for each of 31 provinces and cities as they stand after the merger of 1 July 2025: Khuê Văn Các, Chùa Một Cột, Cầu Long Biên, chợ nổi Cái Răng, Thánh địa Mỹ Sơn and more. Each is a 24 × 24 stroke drawing in `currentColor` (stroke 1.75, the Lucide grid), so it takes the text colour. Browse and copy them at [rinnguyens.github.io/vnlogos/icons](https://rinnguyens.github.io/vnlogos/icons/).

```tsx
import { lines, getLine } from "vnlogos";
import { LineIcon } from "vnlogos/react";

getLine("khue-van-cac");
// { id: "khue-van-cac", name: "Khuê Văn Các", province: "ha-noi", provinceName: "Hà Nội",
//   region: "bac", oldProvince: "Hà Nội", place: "Văn Miếu – Quốc Tử Giám", logo: { file: "lines/khue-van-cac.svg", … } }
lines.filter((l) => l.province === "hue");   // the 16 icons of Huế

<LineIcon icon="khue-van-cac" />                         // 24 px, text colour
<LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
```

`LineIcon` draws the file through a CSS mask. An `<img>` would draw it black, because an image can't inherit `currentColor`; inline the SVG or use a mask instead. Line icon ids have their own namespace, so `bun-bo-hue` is both a dish and a line icon. The line icons are original artwork and MIT licensed. The full-colour illustrated versions and seals of each province are sold separately as [vnlogos Pro](https://rinnguyens.github.io/vnlogos/pro/).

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
- **179 merchant brands** in 23 categories: convenience stores, supermarkets, coffee and tea, fast food, restaurants, hotpot and BBQ, bakeries, bars and karaoke, ride-hailing, e-commerce, electronics, pharmacy and beauty, entertainment, fuel and travel, plus construction, building materials, architecture, furniture, electronics and appliances, computers, electronics chains and telecom. Each is a 512 px square tile. The vector sources of the 80 newer companies are in [extra/](extra/README.md); 19 of them are still letter tiles.
- **31 MCCs** across the brands.
- **36 Vietnamese dishes**, 12 per region, each as an SVG icon and an SVG seal logo.
- **496 line icons** of places and culture from 31 provinces, 24 × 24, `currentColor`.

See them all on the [website](https://rinnguyens.github.io/vnlogos/) or in the [gallery](#gallery) below.

## Development

```
data/            brands.json, banks.json, dishes.json, lines.json: names, colours, aliases, MCCs, regions, provinces
logos/           brands/<id>.png, banks/<id>.(svg|png), banks/<id>-mono.*, dishes/<id>.svg, dishes/<id>-seal.svg, lines/<id>.svg
src/             core.js (lookups, matchBrand), react.js (components)
bin/             vnlogos.js (the CLI), component.js (component writer)
scripts/         build.mjs, test.mjs, readme.mjs, site.mjs
site/            the website: styles, scripts, docs page, bronze-drum favicon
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

Every bank and brand logo is a trademark of its owner. vnlogos is not affiliated with or endorsed by any bank or brand in it, and the MIT license covers only the code, the data and the dish drawings, not the bank and brand logos. Use a logo to identify a bank or merchant, for example next to a card or a transaction, not to suggest a partnership. See [TRADEMARKS.md](TRADEMARKS.md).

Own a brand and want its logo changed or removed? [Open a removal request](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

---

## Tiếng Việt

**vnlogos** là thư viện mở gồm logo của **39 ngân hàng** và **179 thương hiệu** quen thuộc trên sao kê thẻ ở Việt Nam, kèm màu thương hiệu, các cách viết tên trên sao kê và mã **MCC** thường gặp. Không có dependency.

Thư viện còn có **36 món ăn Việt** nổi tiếng khắp ba miền (12 món mỗi miền), mỗi món gồm một icon vẽ theo món thật và một logo con dấu, đều là SVG: `npx vnlogos add pho-bo`, hoặc `<DishLogo dish="bun-bo-hue" variant="seal" />`. Hình món ăn do vnlogos tự vẽ, dùng giấy phép MIT.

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

**Nhãn hiệu:** mọi logo ngân hàng và thương hiệu thuộc về chủ sở hữu. vnlogos không liên kết với hay được bảo trợ bởi bất kỳ thương hiệu nào; giấy phép MIT chỉ áp dụng cho code, dữ liệu và hình món ăn. Chủ thương hiệu có thể [yêu cầu sửa hoặc gỡ logo](https://github.com/RinNguyens/vnlogos/issues/new?template=removal.yml).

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

### Brands · Thương hiệu (179)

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

**Construction** · MCC 1520, 1771

<img src="logos/brands/coteccons.png" width="36" height="36" alt="Coteccons" title="Coteccons (coteccons)"> <img src="logos/brands/hoa-binh.png" width="36" height="36" alt="Hòa Bình" title="Hòa Bình (hoa-binh)"> <img src="logos/brands/ricons.png" width="36" height="36" alt="Ricons" title="Ricons (ricons)"> <img src="logos/brands/newtecons.png" width="36" height="36" alt="Newtecons" title="Newtecons (newtecons)"> <img src="logos/brands/delta-group.png" width="36" height="36" alt="Delta Group" title="Delta Group (delta-group)"> <img src="logos/brands/central-cons.png" width="36" height="36" alt="Central Cons" title="Central Cons (central-cons)"> <img src="logos/brands/vinaconex.png" width="36" height="36" alt="Vinaconex" title="Vinaconex (vinaconex)"> <img src="logos/brands/fecon.png" width="36" height="36" alt="FECON" title="FECON (fecon)"> <img src="logos/brands/licogi.png" width="36" height="36" alt="Licogi" title="Licogi (licogi)"> <img src="logos/brands/hung-thinh-incons.png" width="36" height="36" alt="Hưng Thịnh Incons" title="Hưng Thịnh Incons (hung-thinh-incons)"> <img src="logos/brands/unicons.png" width="36" height="36" alt="Unicons" title="Unicons (unicons)"> <img src="logos/brands/phuc-hung-holdings.png" width="36" height="36" alt="Phục Hưng Holdings" title="Phục Hưng Holdings (phuc-hung-holdings)"> <img src="logos/brands/cc1.png" width="36" height="36" alt="CC1" title="CC1 (cc1)"> <img src="logos/brands/song-da.png" width="36" height="36" alt="Sông Đà" title="Sông Đà (song-da)"> <img src="logos/brands/an-phong.png" width="36" height="36" alt="An Phong" title="An Phong (an-phong)"> <img src="logos/brands/searefico.png" width="36" height="36" alt="Searefico" title="Searefico (searefico)">

**Building materials** · MCC 5211, 5039

<img src="logos/brands/hoa-phat.png" width="36" height="36" alt="Hòa Phát" title="Hòa Phát (hoa-phat)"> <img src="logos/brands/hoa-sen.png" width="36" height="36" alt="Hoa Sen" title="Hoa Sen (hoa-sen)"> <img src="logos/brands/vicem.png" width="36" height="36" alt="Vicem" title="Vicem (vicem)"> <img src="logos/brands/viglacera.png" width="36" height="36" alt="Viglacera" title="Viglacera (viglacera)"> <img src="logos/brands/dong-tam.png" width="36" height="36" alt="Đồng Tâm" title="Đồng Tâm (dong-tam)"> <img src="logos/brands/prime.png" width="36" height="36" alt="Prime" title="Prime (prime)"> <img src="logos/brands/insee.png" width="36" height="36" alt="INSEE" title="INSEE (insee)"> <img src="logos/brands/toto.png" width="36" height="36" alt="TOTO" title="TOTO (toto)">

**Architecture** · MCC 8911

<img src="logos/brands/vtn-architects.png" width="36" height="36" alt="VTN Architects" title="VTN Architects (vtn-architects)"> <img src="logos/brands/mia-design-studio.png" width="36" height="36" alt="MIA Design Studio" title="MIA Design Studio (mia-design-studio)"> <img src="logos/brands/a21studio.png" width="36" height="36" alt="a21studio" title="a21studio (a21studio)"> <img src="logos/brands/kientruc-o.png" width="36" height="36" alt="Kientruc O" title="Kientruc O (kientruc-o)"> <img src="logos/brands/t3-architecture.png" width="36" height="36" alt="T3 Architecture" title="T3 Architecture (t3-architecture)"> <img src="logos/brands/1-1-2-architects.png" width="36" height="36" alt="1+1&gt;2 Architects" title="1+1&gt;2 Architects (1-1-2-architects)"> <img src="logos/brands/h-p-architects.png" width="36" height="36" alt="H&P Architects" title="H&P Architects (h-p-architects)"> <img src="logos/brands/tropical-space.png" width="36" height="36" alt="Tropical Space" title="Tropical Space (tropical-space)"> <img src="logos/brands/g8a-architecture.png" width="36" height="36" alt="G8A Architecture" title="G8A Architecture (g8a-architecture)"> <img src="logos/brands/ho-khue-architects.png" width="36" height="36" alt="Ho Khue Architects" title="Ho Khue Architects (ho-khue-architects)"> <img src="logos/brands/sanuki-daisuke.png" width="36" height="36" alt="Sanuki Daisuke" title="Sanuki Daisuke (sanuki-daisuke)"> <img src="logos/brands/archetype-vietnam.png" width="36" height="36" alt="Archetype Vietnam" title="Archetype Vietnam (archetype-vietnam)">

**Furniture** · MCC 5712, 5719

<img src="logos/brands/nha-xinh.png" width="36" height="36" alt="Nhà Xinh" title="Nhà Xinh (nha-xinh)"> <img src="logos/brands/jysk.png" width="36" height="36" alt="JYSK" title="JYSK (jysk)"> <img src="logos/brands/an-cuong.png" width="36" height="36" alt="An Cường" title="An Cường (an-cuong)"> <img src="logos/brands/index-living-mall.png" width="36" height="36" alt="Index Living Mall" title="Index Living Mall (index-living-mall)"> <img src="logos/brands/baya.png" width="36" height="36" alt="BAYA" title="BAYA (baya)"> <img src="logos/brands/kohler.png" width="36" height="36" alt="Kohler" title="Kohler (kohler)"> <img src="logos/brands/hafele.png" width="36" height="36" alt="Hafele" title="Hafele (hafele)"> <img src="logos/brands/malloca.png" width="36" height="36" alt="Malloca" title="Malloca (malloca)">

**Electronics & appliances** · MCC 5722, 5732

<img src="logos/brands/samsung.png" width="36" height="36" alt="Samsung" title="Samsung (samsung)"> <img src="logos/brands/lg.png" width="36" height="36" alt="LG" title="LG (lg)"> <img src="logos/brands/sony.png" width="36" height="36" alt="Sony" title="Sony (sony)"> <img src="logos/brands/panasonic.png" width="36" height="36" alt="Panasonic" title="Panasonic (panasonic)"> <img src="logos/brands/toshiba.png" width="36" height="36" alt="Toshiba" title="Toshiba (toshiba)"> <img src="logos/brands/sharp.png" width="36" height="36" alt="Sharp" title="Sharp (sharp)"> <img src="logos/brands/hitachi.png" width="36" height="36" alt="Hitachi" title="Hitachi (hitachi)"> <img src="logos/brands/daikin.png" width="36" height="36" alt="Daikin" title="Daikin (daikin)"> <img src="logos/brands/electrolux.png" width="36" height="36" alt="Electrolux" title="Electrolux (electrolux)"> <img src="logos/brands/philips.png" width="36" height="36" alt="Philips" title="Philips (philips)"> <img src="logos/brands/xiaomi.png" width="36" height="36" alt="Xiaomi" title="Xiaomi (xiaomi)"> <img src="logos/brands/apple.png" width="36" height="36" alt="Apple" title="Apple (apple)"> <img src="logos/brands/sunhouse.png" width="36" height="36" alt="Sunhouse" title="Sunhouse (sunhouse)"> <img src="logos/brands/kangaroo.png" width="36" height="36" alt="Kangaroo" title="Kangaroo (kangaroo)"> <img src="logos/brands/dien-quang.png" width="36" height="36" alt="Điện Quang" title="Điện Quang (dien-quang)"> <img src="logos/brands/rang-dong.png" width="36" height="36" alt="Rạng Đông" title="Rạng Đông (rang-dong)">

**Computers** · MCC 5732, 5045

<img src="logos/brands/dell.png" width="36" height="36" alt="Dell" title="Dell (dell)"> <img src="logos/brands/hp.png" width="36" height="36" alt="HP" title="HP (hp)"> <img src="logos/brands/lenovo.png" width="36" height="36" alt="Lenovo" title="Lenovo (lenovo)"> <img src="logos/brands/asus.png" width="36" height="36" alt="ASUS" title="ASUS (asus)"> <img src="logos/brands/acer.png" width="36" height="36" alt="Acer" title="Acer (acer)"> <img src="logos/brands/bkav.png" width="36" height="36" alt="BKAV" title="BKAV (bkav)"> <img src="logos/brands/canon.png" width="36" height="36" alt="Canon" title="Canon (canon)"> <img src="logos/brands/logitech.png" width="36" height="36" alt="Logitech" title="Logitech (logitech)">

**Electronics chains** · MCC 5732

<img src="logos/brands/nguyen-kim.png" width="36" height="36" alt="Nguyễn Kim" title="Nguyễn Kim (nguyen-kim)"> <img src="logos/brands/mediamart.png" width="36" height="36" alt="MediaMart" title="MediaMart (mediamart)"> <img src="logos/brands/pico.png" width="36" height="36" alt="Pico" title="Pico (pico)"> <img src="logos/brands/dien-may-hc.png" width="36" height="36" alt="Điện Máy HC" title="Điện Máy HC (dien-may-hc)"> <img src="logos/brands/hoang-ha-mobile.png" width="36" height="36" alt="Hoàng Hà Mobile" title="Hoàng Hà Mobile (hoang-ha-mobile)"> <img src="logos/brands/di-dong-viet.png" width="36" height="36" alt="Di Động Việt" title="Di Động Việt (di-dong-viet)"> <img src="logos/brands/phong-vu.png" width="36" height="36" alt="Phong Vũ" title="Phong Vũ (phong-vu)"> <img src="logos/brands/gearvn.png" width="36" height="36" alt="GearVN" title="GearVN (gearvn)">

**Telecom** · MCC 4814, 4899

<img src="logos/brands/viettel.png" width="36" height="36" alt="Viettel" title="Viettel (viettel)"> <img src="logos/brands/vnpt.png" width="36" height="36" alt="VNPT" title="VNPT (vnpt)"> <img src="logos/brands/mobifone.png" width="36" height="36" alt="MobiFone" title="MobiFone (mobifone)"> <img src="logos/brands/fpt-telecom.png" width="36" height="36" alt="FPT Telecom" title="FPT Telecom (fpt-telecom)">


### Dishes · Món ăn (36)

Icon and seal for each dish. Original artwork, MIT.

**Miền Bắc**

<img src="logos/dishes/pho-bo.svg" width="56" height="56" alt="Phở bò" title="Phở bò (pho-bo)"> <img src="logos/dishes/bun-cha.svg" width="56" height="56" alt="Bún chả" title="Bún chả (bun-cha)"> <img src="logos/dishes/bun-thang.svg" width="56" height="56" alt="Bún thang" title="Bún thang (bun-thang)"> <img src="logos/dishes/cha-ca-la-vong.svg" width="56" height="56" alt="Chả cá Lã Vọng" title="Chả cá Lã Vọng (cha-ca-la-vong)"> <img src="logos/dishes/banh-cuon.svg" width="56" height="56" alt="Bánh cuốn" title="Bánh cuốn (banh-cuon)"> <img src="logos/dishes/bun-dau-mam-tom.svg" width="56" height="56" alt="Bún đậu mắm tôm" title="Bún đậu mắm tôm (bun-dau-mam-tom)"> <img src="logos/dishes/banh-chung.svg" width="56" height="56" alt="Bánh chưng" title="Bánh chưng (banh-chung)"> <img src="logos/dishes/nem-ran.svg" width="56" height="56" alt="Nem rán" title="Nem rán (nem-ran)"> <img src="logos/dishes/xoi-xeo.svg" width="56" height="56" alt="Xôi xéo" title="Xôi xéo (xoi-xeo)"> <img src="logos/dishes/ca-phe-trung.svg" width="56" height="56" alt="Cà phê trứng" title="Cà phê trứng (ca-phe-trung)"> <img src="logos/dishes/banh-da-cua.svg" width="56" height="56" alt="Bánh đa cua" title="Bánh đa cua (banh-da-cua)"> <img src="logos/dishes/cha-muc.svg" width="56" height="56" alt="Chả mực" title="Chả mực (cha-muc)">

<img src="logos/dishes/pho-bo-seal.svg" width="56" height="56" alt="Phở bò seal" title="Phở bò · Hà Nội"> <img src="logos/dishes/bun-cha-seal.svg" width="56" height="56" alt="Bún chả seal" title="Bún chả · Hà Nội"> <img src="logos/dishes/bun-thang-seal.svg" width="56" height="56" alt="Bún thang seal" title="Bún thang · Hà Nội"> <img src="logos/dishes/cha-ca-la-vong-seal.svg" width="56" height="56" alt="Chả cá Lã Vọng seal" title="Chả cá Lã Vọng · Phố Chả Cá, Hà Nội"> <img src="logos/dishes/banh-cuon-seal.svg" width="56" height="56" alt="Bánh cuốn seal" title="Bánh cuốn · Thanh Trì, Hà Nội"> <img src="logos/dishes/bun-dau-mam-tom-seal.svg" width="56" height="56" alt="Bún đậu mắm tôm seal" title="Bún đậu mắm tôm · Hà Nội"> <img src="logos/dishes/banh-chung-seal.svg" width="56" height="56" alt="Bánh chưng seal" title="Bánh chưng · Đồng bằng Bắc Bộ"> <img src="logos/dishes/nem-ran-seal.svg" width="56" height="56" alt="Nem rán seal" title="Nem rán · Hà Nội"> <img src="logos/dishes/xoi-xeo-seal.svg" width="56" height="56" alt="Xôi xéo seal" title="Xôi xéo · Hà Nội"> <img src="logos/dishes/ca-phe-trung-seal.svg" width="56" height="56" alt="Cà phê trứng seal" title="Cà phê trứng · Phố cổ Hà Nội"> <img src="logos/dishes/banh-da-cua-seal.svg" width="56" height="56" alt="Bánh đa cua seal" title="Bánh đa cua · Hải Phòng"> <img src="logos/dishes/cha-muc-seal.svg" width="56" height="56" alt="Chả mực seal" title="Chả mực · Hạ Long, Quảng Ninh">

**Miền Trung**

<img src="logos/dishes/bun-bo-hue.svg" width="56" height="56" alt="Bún bò Huế" title="Bún bò Huế (bun-bo-hue)"> <img src="logos/dishes/mi-quang.svg" width="56" height="56" alt="Mì Quảng" title="Mì Quảng (mi-quang)"> <img src="logos/dishes/cao-lau.svg" width="56" height="56" alt="Cao lầu" title="Cao lầu (cao-lau)"> <img src="logos/dishes/banh-beo.svg" width="56" height="56" alt="Bánh bèo chén" title="Bánh bèo chén (banh-beo)"> <img src="logos/dishes/banh-bot-loc.svg" width="56" height="56" alt="Bánh bột lọc" title="Bánh bột lọc (banh-bot-loc)"> <img src="logos/dishes/com-hen.svg" width="56" height="56" alt="Cơm hến" title="Cơm hến (com-hen)"> <img src="logos/dishes/nem-lui.svg" width="56" height="56" alt="Nem lụi" title="Nem lụi (nem-lui)"> <img src="logos/dishes/banh-mi-hoi-an.svg" width="56" height="56" alt="Bánh mì Hội An" title="Bánh mì Hội An (banh-mi-hoi-an)"> <img src="logos/dishes/banh-can.svg" width="56" height="56" alt="Bánh căn" title="Bánh căn (banh-can)"> <img src="logos/dishes/bun-cha-ca.svg" width="56" height="56" alt="Bún chả cá" title="Bún chả cá (bun-cha-ca)"> <img src="logos/dishes/com-ga.svg" width="56" height="56" alt="Cơm gà" title="Cơm gà (com-ga)"> <img src="logos/dishes/banh-trang-cuon-thit-heo.svg" width="56" height="56" alt="Bánh tráng cuốn thịt heo" title="Bánh tráng cuốn thịt heo (banh-trang-cuon-thit-heo)">

<img src="logos/dishes/bun-bo-hue-seal.svg" width="56" height="56" alt="Bún bò Huế seal" title="Bún bò Huế · Huế"> <img src="logos/dishes/mi-quang-seal.svg" width="56" height="56" alt="Mì Quảng seal" title="Mì Quảng · Quảng Nam"> <img src="logos/dishes/cao-lau-seal.svg" width="56" height="56" alt="Cao lầu seal" title="Cao lầu · Hội An"> <img src="logos/dishes/banh-beo-seal.svg" width="56" height="56" alt="Bánh bèo chén seal" title="Bánh bèo chén · Huế"> <img src="logos/dishes/banh-bot-loc-seal.svg" width="56" height="56" alt="Bánh bột lọc seal" title="Bánh bột lọc · Huế"> <img src="logos/dishes/com-hen-seal.svg" width="56" height="56" alt="Cơm hến seal" title="Cơm hến · Cồn Hến, Huế"> <img src="logos/dishes/nem-lui-seal.svg" width="56" height="56" alt="Nem lụi seal" title="Nem lụi · Huế"> <img src="logos/dishes/banh-mi-hoi-an-seal.svg" width="56" height="56" alt="Bánh mì Hội An seal" title="Bánh mì Hội An · Hội An"> <img src="logos/dishes/banh-can-seal.svg" width="56" height="56" alt="Bánh căn seal" title="Bánh căn · Phan Rang, Ninh Thuận"> <img src="logos/dishes/bun-cha-ca-seal.svg" width="56" height="56" alt="Bún chả cá seal" title="Bún chả cá · Đà Nẵng"> <img src="logos/dishes/com-ga-seal.svg" width="56" height="56" alt="Cơm gà seal" title="Cơm gà · Hội An · Tam Kỳ"> <img src="logos/dishes/banh-trang-cuon-thit-heo-seal.svg" width="56" height="56" alt="Bánh tráng cuốn thịt heo seal" title="Bánh tráng cuốn thịt heo · Đà Nẵng">

**Miền Nam**

<img src="logos/dishes/com-tam.svg" width="56" height="56" alt="Cơm tấm" title="Cơm tấm (com-tam)"> <img src="logos/dishes/banh-xeo.svg" width="56" height="56" alt="Bánh xèo" title="Bánh xèo (banh-xeo)"> <img src="logos/dishes/goi-cuon.svg" width="56" height="56" alt="Gỏi cuốn" title="Gỏi cuốn (goi-cuon)"> <img src="logos/dishes/hu-tieu-nam-vang.svg" width="56" height="56" alt="Hủ tiếu Nam Vang" title="Hủ tiếu Nam Vang (hu-tieu-nam-vang)"> <img src="logos/dishes/banh-khot.svg" width="56" height="56" alt="Bánh khọt" title="Bánh khọt (banh-khot)"> <img src="logos/dishes/lau-mam.svg" width="56" height="56" alt="Lẩu mắm" title="Lẩu mắm (lau-mam)"> <img src="logos/dishes/ca-loc-nuong-trui.svg" width="56" height="56" alt="Cá lóc nướng trui" title="Cá lóc nướng trui (ca-loc-nuong-trui)"> <img src="logos/dishes/ca-kho-to.svg" width="56" height="56" alt="Cá kho tộ" title="Cá kho tộ (ca-kho-to)"> <img src="logos/dishes/banh-canh-cua.svg" width="56" height="56" alt="Bánh canh cua" title="Bánh canh cua (banh-canh-cua)"> <img src="logos/dishes/che-ba-mau.svg" width="56" height="56" alt="Chè ba màu" title="Chè ba màu (che-ba-mau)"> <img src="logos/dishes/banh-tet.svg" width="56" height="56" alt="Bánh tét" title="Bánh tét (banh-tet)"> <img src="logos/dishes/ca-phe-sua-da.svg" width="56" height="56" alt="Cà phê sữa đá" title="Cà phê sữa đá (ca-phe-sua-da)">

<img src="logos/dishes/com-tam-seal.svg" width="56" height="56" alt="Cơm tấm seal" title="Cơm tấm · Sài Gòn"> <img src="logos/dishes/banh-xeo-seal.svg" width="56" height="56" alt="Bánh xèo seal" title="Bánh xèo · Miền Tây"> <img src="logos/dishes/goi-cuon-seal.svg" width="56" height="56" alt="Gỏi cuốn seal" title="Gỏi cuốn · Sài Gòn"> <img src="logos/dishes/hu-tieu-nam-vang-seal.svg" width="56" height="56" alt="Hủ tiếu Nam Vang seal" title="Hủ tiếu Nam Vang · Sài Gòn"> <img src="logos/dishes/banh-khot-seal.svg" width="56" height="56" alt="Bánh khọt seal" title="Bánh khọt · Vũng Tàu"> <img src="logos/dishes/lau-mam-seal.svg" width="56" height="56" alt="Lẩu mắm seal" title="Lẩu mắm · Cần Thơ · miền Tây"> <img src="logos/dishes/ca-loc-nuong-trui-seal.svg" width="56" height="56" alt="Cá lóc nướng trui seal" title="Cá lóc nướng trui · Đồng bằng sông Cửu Long"> <img src="logos/dishes/ca-kho-to-seal.svg" width="56" height="56" alt="Cá kho tộ seal" title="Cá kho tộ · Miền Tây"> <img src="logos/dishes/banh-canh-cua-seal.svg" width="56" height="56" alt="Bánh canh cua seal" title="Bánh canh cua · Sài Gòn"> <img src="logos/dishes/che-ba-mau-seal.svg" width="56" height="56" alt="Chè ba màu seal" title="Chè ba màu · Sài Gòn"> <img src="logos/dishes/banh-tet-seal.svg" width="56" height="56" alt="Bánh tét seal" title="Bánh tét · Nam Bộ"> <img src="logos/dishes/ca-phe-sua-da-seal.svg" width="56" height="56" alt="Cà phê sữa đá seal" title="Cà phê sữa đá · Sài Gòn">

<!-- GALLERY:END -->

---

<p align="center"><sub>Code and data: MIT. Logos: their owners.</sub></p>
