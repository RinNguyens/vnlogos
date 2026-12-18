# Dishes, line icons and tech logos

What is in each collection and how to use it.

## Dishes · Món ăn

38 dishes, 12 or more from each region: phở bò, bún chả, bún bò Huế, mì Quảng, cơm tấm, cà phê sữa đá… Each is an SVG icon in three-quarter view and a round seal with its name and hometown, 200 × 200.

```tsx
<DishLogo dish="pho-bo" size={48} tile />              // on its region's colour
<DishLogo dish="bun-bo-hue" variant="seal" size={96} />
```

`getDish("bun-bo-hue")` gives the name, an English gloss, the region, the hometown, a one-line description and the seal text.

## Line icons · Di sản

525 line icons of landmarks, festivals, crafts and food, 16 or more for each of 31 provinces as they stand after the merger of 1 July 2025, plus 16 for Tết Đinh Mùi 2027 and 12 Vietnamese instruments (đàn bầu, đàn tranh, đàn nguyệt, sáo trúc, trống cơm…): Khuê Văn Các, Chùa Một Cột, Cầu Long Biên, Thánh địa Mỹ Sơn, chợ nổi Cái Răng… Stroke 1.75 on the Lucide 24 px grid, drawn in `currentColor`. Browse, filter and copy them on the [icons page](https://vnlogos.com/icons/).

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

`vnlogos/iconify` is all 525 line icons as one [Iconify](https://iconify.design/) icon set (IconifyJSON), prefix `vnlogos-lines`, grouped by province. The icons stay in `currentColor`, so they take the text colour. Icon names are the line icon ids.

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

1,008 logos of programming languages, frameworks, libraries, databases, cloud, AI and dev tools, in 29 groups: Python, TypeScript, React, Next.js, PostgreSQL, Docker, AWS, OpenAI… Every one is an SVG in colour; most also come in one colour (to draw in any tint), and some have a version for dark backgrounds. Browse them under Tech on the [home page](https://vnlogos.com/#logos?cat=Tech); each has its own page at `vnlogos.com/tech/<id>/`.

```bash
npx vnlogos list --tech database          # the database logos
npx vnlogos add python react golang       # writes python.tsx: <PythonLogo />
```

```tsx
<TechLogo tech="python" size={32} />
<TechLogo tech="github" variant="mono" color="#fff" />   // one colour, through a CSS mask
<TechLogo tech="adobe-photoshop" variant="dark" />        // made for dark backgrounds

getTech("nextjs")?.categories;                 // ["frameworks"]
tech.filter((l) => l.categories.includes("languages"));
```

Each entry has its groups (`techCategories` names them), aliases, the brand colour when there is one, the homepage and the owner's brand guidelines. Tech ids share the id space of the other logos, so the Go language is `golang`: `go` is the GO! supermarket. These logos are trademarks of their owners, like the bank and brand logos.

Back to the [README](../README.md).
