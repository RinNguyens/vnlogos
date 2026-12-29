# Dishes, line icons, tech logos, country flags and ecosystems

What is in each collection and how to use it.

## Dishes · Món ăn

<!-- n:dishes -->38<!-- /n --> dishes, 12 or more from each region: phở bò, bún chả, bún bò Huế, mì Quảng, cơm tấm, cà phê sữa đá… Each is an SVG icon in three-quarter view and a round seal with its name and hometown, 200 × 200.

```tsx
<DishLogo dish="pho-bo" size={48} tile />              // on its region's colour
<DishLogo dish="bun-bo-hue" variant="seal" size={96} />
```

`getDish("bun-bo-hue")` gives the name, an English gloss, the region, the hometown, a one-line description and the seal text.

## Line icons · Di sản

<!-- n:lines -->525<!-- /n --> line icons of landmarks, festivals, crafts and food, 16 or more for each of 31 provinces as they stand after the merger of 1 July 2025, plus 16 for Tết Đinh Mùi 2027 and 12 Vietnamese instruments (đàn bầu, đàn tranh, đàn nguyệt, sáo trúc, trống cơm…): Khuê Văn Các, Chùa Một Cột, Cầu Long Biên, Thánh địa Mỹ Sơn, chợ nổi Cái Răng… Stroke 1.75 on the Lucide 24 px grid, drawn in `currentColor`. Browse, filter and copy them on the [icons page](https://vnlogos.com/icons/).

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

### Iconify

`vnlogos/iconify` is all <!-- n:lines -->525<!-- /n --> line icons as one [Iconify](https://iconify.design/) icon set (IconifyJSON), prefix `vnlogos-lines`, grouped by province. The icons stay in `currentColor`, so they take the text colour. Icon names are the line icon ids.

UnoCSS, with `presetIcons`:

```ts
// uno.config.ts
import { defineConfig, presetIcons } from "unocss";

export default defineConfig({
  presets: [
    presetIcons({
      collections: {
        "vnlogos-lines": () => import("vnlogos/iconify", { with: { type: "json" } }).then((m) => m.default),
      },
    }),
  ],
});
```

```html
<span class="i-vnlogos-lines-khue-van-cac text-red-700"></span>
```

Tailwind CSS 4, with `@iconify/tailwind4`:

```css
@import "tailwindcss";
@plugin "@iconify/tailwind4" {
  icon-sets: from-json(vnlogos-lines, "./node_modules/vnlogos/dist/iconify/vnlogos-lines.json");
}
```

Tailwind CSS 3, with `@iconify/tailwind`:

```js
// tailwind.config.js
const { addDynamicIconSelectors } = require("@iconify/tailwind");

module.exports = {
  plugins: [addDynamicIconSelectors({ iconSets: { "vnlogos-lines": require.resolve("vnlogos/iconify") } })],
};
```

Both Tailwind plugins write the class as `icon-[prefix--name]`: `<span class="icon-[vnlogos-lines--khue-van-cac]"></span>`.

Iconify's components (`@iconify/react`, `@iconify/vue`, the `iconify-icon` web component) take the set with `addCollection`, then the icon by name:

```tsx
import { addCollection, Icon } from "@iconify/react";
import lines from "vnlogos/iconify";

addCollection(lines);
<Icon icon="vnlogos-lines:khue-van-cac" width={32} />
```

## Tech logos · Công nghệ

<!-- n:tech -->1,898<!-- /n --> logos of programming languages, frameworks, libraries, databases, cloud, AI, dev tools and Web3, in <!-- n:techGroups -->29<!-- /n --> groups: Python, TypeScript, React, Next.js, PostgreSQL, Docker, AWS, OpenAI, Bitcoin… Every one is an SVG in colour and a round icon (512 × 512, the mark in a circle of the brand's colour, or white when it has several); most also come in one colour (to draw in any tint), and <!-- n:dark -->547<!-- /n --> have a version for dark backgrounds. Browse them under Tech on the [home page](https://vnlogos.com/#logos?cat=Tech); each has its own page at `vnlogos.com/tech/<id>/`.

```bash
npx vnlogos list --tech database          # the database logos
npx vnlogos list --tech web3              # coins, chains, wallets and exchanges
npx vnlogos add python react golang       # writes python.tsx: <PythonLogo />
```

```tsx
<TechLogo tech="python" size={32} />
<TechLogo tech="github" variant="mono" color="#fff" />   // one colour, through a CSS mask
<TechLogo tech="adobe-photoshop" variant="dark" />        // made for dark backgrounds
logoUrl(getTech("bitcoin"), "/logos", "round");           // "/logos/tech/bitcoin-round.svg"

getTech("nextjs")?.categories;                 // ["frameworks"]
tech.filter((l) => l.categories.includes("languages"));
```

Each entry has its groups (`techCategories` names them), aliases, the brand colour when there is one, the homepage and the owner's brand guidelines. Tech ids share the id space of the other logos, so the Go language is `golang`: `go` is the GO! supermarket. These logos are trademarks of their owners, like the bank and brand logos.

### Web3

<!-- n:web3 -->693<!-- /n --> of the tech logos are Web3: coins, chains, wallets, exchanges and developer tools, all at [vnlogos.com/tech/category/web3](https://vnlogos.com/tech/category/web3/). Where each coin's picture comes from, and which ones were redrawn, is in [coins.md](coins.md). The Monad ecosystem has its own list: [monad.md](monad.md).

## Country flags · Quốc kỳ

<!-- n:flags -->263<!-- /n --> flags of countries, territories, a few regions, the European Union and the United Nations, each as SVG in three shapes: 4:3, square (`-square`) and round (`-round`). The drawings come from [thesvg.org](https://thesvg.org/collection/flags), which gathers flag-icons, circle-flags and Wikimedia Commons; their licences travel with the package in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).

```tsx
<FlagIcon flag="vn" height={24} />
<FlagIcon flag="jp" variant="round" height={32} />
```

A flag's id is `flag-` and its code, so `npx vnlogos add flag-vn` writes `FlagVn`; the package takes the code alone. `getFlag("vn")` gives the English name, the names in Vietnamese, Korean, Japanese, Chinese, French and Hindi, the ISO alpha-3 and numeric codes, the emoji, the capital, the group and the main colours. The set, its names and its order follow the source and say nothing about the status of any territory. Swift, Android, Figma and Framer do not have the flags yet.

## Ecosystems · Hệ sinh thái

An ecosystem is a group with the companies and brands it owns: <!-- n:groups -->58<!-- /n --> of them, Vietnamese groups and banks (Vingroup, Masan, Viettel…) and tech companies (Google, Microsoft, xAI…). A blockchain’s ecosystem (`"network": true`) is the independent apps that run on it, not companies it owns: [Monad](https://vnlogos.com/tech/group/monad/) and the 134 apps of its App Hub. Browse them at [vnlogos.com/groups](https://vnlogos.com/groups/); a logo's page links to the ecosystem it belongs to.

In the package they are the `groups` of `vnlogos/meta.json`. A member is a brand or bank id, or `tech:<id>` for a tech logo:

```ts
import meta from "vnlogos/meta.json" with { type: "json" };

const google = meta.groups.find((g) => g.id === "google");
google.sections.flatMap((s) => s.members);     // ["youtube", "tech:chrome", …]
```

To add one, see [CONTRIBUTING.md](../CONTRIBUTING.md#add-an-ecosystem--thêm-hệ-sinh-thái).

Back to the [README](../README.md).
