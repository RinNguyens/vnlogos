# The website

What [vnlogos.com](https://vnlogos.com/) has, and the paid Heritage packs.

## Website

**[vnlogos.com](https://vnlogos.com/)** is the home of the library, in English, [Vietnamese](https://vnlogos.com/vi/), [Korean](https://vnlogos.com/ko/), [Japanese](https://vnlogos.com/ja/), [Chinese](https://vnlogos.com/zh/), [French](https://vnlogos.com/fr/) and [Hindi](https://vnlogos.com/hi/) (the tech logos in English and Vietnamese):

- a home page that opens on the Ngọc Lũ drum with the install command for npm, pnpm, yarn or bun, one click to copy, then the library, the collections, the line icons by province, the ecosystems, the MCP setup, and who uses vnlogos: a world map and what people said;
- a search over every bank, brand, dish and tech logo, accents optional (press <kbd>⌘K</kbd> or <kbd>/</kbd>). The home page shows the first rows and opens the whole list, split into pages, on "Show all"; the biggest groups have a chip, and "+n" brings out the rest;
- the full lists on pages of their own: [Vietnamese brands](https://vnlogos.com/logos/), [international brands](https://vnlogos.com/logos/global/) [tech logos](https://vnlogos.com/logos/tech/) and [country flags](https://vnlogos.com/flags/);
- the [ecosystems](https://vnlogos.com/groups/): a group and every company and brand under it, or a blockchain and the apps on it ([Monad](https://vnlogos.com/tech/group/monad/)), and the [Web3](https://vnlogos.com/tech/category/web3/) logos;
- a page per logo with its colours, files, SVG source and code to copy for npx, shadcn, the package, Vue, Svelte, Swift, Kotlin or plain HTML, and one per tech logo with its versions;
- the [line icons](https://vnlogos.com/icons/) by province, each with a Customise panel for stroke colour and shadow;
- the industries of the library drawn in dots, one card per group;
- [Heritage](https://vnlogos.com/heritage/), every province's illustrated icons and seals to browse and buy (see [vnlogos Pro](#vnlogos-pro)), and the [Tết Đinh Mùi 2027](https://vnlogos.com/tet/) page;
- free tools that run in the page: a [payment logo strip](https://vnlogos.com/payments/) for a checkout, a printable [VietQR stand](https://vnlogos.com/qr/) for a shop and a [lì xì card](https://vnlogos.com/lucky-money/) with a transfer QR;
- [Building for Vietnam](https://vnlogos.com/vietnam/), a short guide to payment logos, VietQR, the đồng, names and addresses;
- the [guides](https://vnlogos.com/guides/), articles in English and Vietnamese with numbers from the library: bank logo colours, logos in dark mode, repeated ward names, finding an official logo file;
- the [changes](https://vnlogos.com/changes/) of each release and the [open numbers](https://vnlogos.com/open/): views, downloads and stars, updated daily;
- the [docs](https://vnlogos.com/docs/), a [request page](https://vnlogos.com/request/) for the logo your app is missing, a [sponsor page](https://vnlogos.com/sponsor/), and the [about](https://vnlogos.com/about/) and [contact](https://vnlogos.com/contact/) pages.

Copy buttons still copy where the browser or an embedded view denies the Clipboard API.

Every logo, line icon, tech logo and flag is also a shadcn registry item. The registry is this repository ([`registry.json`](../registry.json)), so the shadcn CLI reads it from GitHub:

```bash
npx shadcn@latest add RinNguyens/vnlogos/vcb
```

Pin a release with `#v0.15.0` after the name. `npx shadcn@latest list RinNguyens/vnlogos` lists every item. One item is not a logo: [`address-picker`](address.md), a province → ward field for forms.

No build step? Link a file from jsDelivr, pinned to a version: `https://cdn.jsdelivr.net/npm/vnlogos@0.15.0/logos/brands/gs25.png`, and all the data at `…/dist/meta.json`.

Raycast (coming to the Raycast Store): the extension in [`raycast/`](../raycast/) searches every logo and icon from the launcher, accents optional, and copies or pastes the SVG, the CDN URL, a React snippet or the brand colour.

Figma (not yet on the Figma Community): the plugin in [`figma/`](../figma/) searches the same list, flags included, and drops the logo you click in the middle of the canvas as editable vectors, in Figma Design, FigJam and Slides.

Framer (not yet on the Framer Marketplace): the plugin in [`framer/`](../framer/) searches every logo and icon the same way and adds the one you click to the canvas, as an SVG layer when Framer takes it, with the brand colour beside each tile.

VS Code and Cursor (not yet on the Marketplace or Open VSX): the extension in [`vscode/`](../vscode/) completes ids in `<BankLogo bank="…">`, `getBank("…")` and the other components and lookups with a logo preview, shows the logo on hover, and inserts any logo as a React, Vue or Svelte component, an HTML `<img>` or the id.

Browsing, copying and downloading need no account. The site carries sponsor cards and, at times, a banner ad; Google AdSense loads only after a visitor agrees to it, and vnlogos sets no cookie to count. It counts page views, copies and downloads per logo, without knowing who made them; the [privacy page](https://vnlogos.com/privacy/) lists every field.

## vnlogos Pro

The full-colour illustrated icons and seals behind the line icons, one pack per province, are a paid collection. They are not in this repository or the npm package. The [Heritage page](https://vnlogos.com/heritage/) shows all 31 provinces, 16 icons and 4 seals each, filtered by area or by what is drawn; open a province to see every drawing with its place, then buy it alone or take the whole set. Payment is a VietQR bank transfer, confirmed by hand. `extra/pro/` keeps the catalogue; the watermarked previews are served from a private bucket at `vnlogos.com/art/pro/`.

Back to the [README](../README.md).
