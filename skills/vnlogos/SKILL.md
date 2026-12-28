---
name: vnlogos
description: Find and add Vietnamese bank logos, merchant brand logos, dish icons, line icons of provinces and heritage, international brand logos, country flags, and tech and Web3 logos (programming languages, frameworks, cloud, dev tools, coins) from vnlogos to an app. Use when the user wants the logo of a Vietnamese bank (Vietcombank, Techcombank, MB…), a shop, café or brand (Highlands, GS25, Phúc Long…), an icon of a Vietnamese dish (phở, bún bò Huế, cơm tấm…) or of a place, landmark, festival or craft in a province (Khuê Văn Các, chợ nổi Cái Răng…); the logo of a language, framework or dev tool (Python, React, PostgreSQL, Docker…) for a tech stack section, or of a coin, chain or wallet (Bitcoin, Ethereum, MetaMask…); the flag of a country (Vietnam, Japan…) for a language or country picker; when they need brand colours or to match a card-statement merchant name to a brand; or when they say "logo ngân hàng", "logo thương hiệu Việt", "icon món ăn", "icon tỉnh", "line icon di sản", "quốc kỳ", "cờ các nước", "vnlogos".
---

# vnlogos

vnlogos is an open library of 78 Vietnamese banks and e-wallets, about 900 brands (about 600 Vietnamese, the rest international), 38 dishes and 525 line icons (16 or more per province, after the merger of 1 July 2025), plus about 1,800 tech logos (languages, frameworks, databases, cloud, AI, dev tools, Web3) and 263 country flags. Everything is reachable through the `vnlogos` CLI, which runs with `npx` and needs no install. Numbers grow with each release: trust what the CLI prints, not this file.

## Find the id first

Ids are lower case with no accents (`phuc-long`, `bun-bo-hue`); banks use their short code (`vcb`, `tcb`, `mbb`). Never guess an id: look it up.

```bash
npx vnlogos list <query> --json          # search names, aliases, categories and provinces
npx vnlogos list --banks --json          # narrow by kind: --banks, --brands, --dishes, --lines, --tech, --flags
npx vnlogos list --lines "ha noi" --json # line icons of one province
npx vnlogos list --tech database --json  # tech logos of a group: languages, databases, cloud, ai, web3…
npx vnlogos list --flags asia --json     # country flags by name, code or continent; ids are flag-vn, flag-jp…
npx vnlogos info <id...> --json          # everything about one or more ids
```

The query ignores accents and case and matches substrings, so `hue` also finds `ho-khue-architects`: read the results before you pick one. `list --json` prints one entry per line (`kind`, `id`, `name`, category, aliases, place, province, `hasFile`, `add`). `info --json` adds colours, website, description and `files`, each with its path in the package and a jsDelivr `url` pinned to the installed version. An empty array means nothing matched; for `info` an unknown id also exits 1 and prints suggestions on stderr.

`hasFile: false` means the brand is in the data but has no logo file yet: say so instead of drawing one.

## Put it in the app

Pick the first that fits the project:

1. **React, Vue or Svelte project**: write standalone components. The logo is embedded, so nothing else needs to be installed or copied.
   ```bash
   npx vnlogos add vcb highlands pho-bo khue-van-cac
   ```
   It picks React, Vue or Svelte from `package.json` (force with `--react`, `--vue`, `--svelte`), TypeScript when there is a `tsconfig.json` (`--js`, `--ts`), and writes to `src/components/logos/` (`src/lib/components/logos/` in SvelteKit; `--dir <path>` to choose). Existing files are kept unless `--overwrite`. It prints the import line to use. Components are named `VcbLogo`, `HighlandsLogo`, `PhoBoLogo`, `PythonLogo`, flags `FlagVn`, and line icons `KhueVanCacIcon`.
2. **Needs the data or many logos at runtime** (lists of banks, statement matching): `npm install vnlogos`, then
   ```ts
   import { getBank, getBrand, getTech, matchBrand, lines, tech } from "vnlogos";
   import { BankLogo, BrandLogo, BrandTile, DishLogo, LineIcon, TechLogo, FlagIcon } from "vnlogos/react"; // also vnlogos/vue, vnlogos/svelte
   import { BankMarquee } from "vnlogos/react"; // sliding strip of bank logos, React only: <BankMarquee mono rows={2} />
   ```
   Components that load files need them served: `npx vnlogos copy public/logos` and `<LogoProvider baseUrl="/logos">` (Vue `app.use(vnlogos, { baseUrl })`, Svelte `setLogoBaseUrl()`). Or import single data URIs from `vnlogos/inline/<kind>/<id>`.
3. **Plain HTML, email, docs, no build step**: use the `url` from `info --json` (jsDelivr, pinned to a version).
4. **Static files only**: `npx vnlogos copy <dir>` with `--banks`, `--brands`, `--dishes`, `--lines`, `--tech` or `--flags`.
5. **Other stacks**: Python `pip install vnlogos` (`match_brand`, `logo_url`, `data_uri`), Swift Package and Android via JitPack from `https://github.com/RinNguyens/vnlogos` (`BankLogo`, `BrandTile`, `LineIcon`, `TechLogo`). Also a shadcn registry: `npx shadcn@latest add RinNguyens/vnlogos/<id>`.

## Things that trip agents up

- **Same id, two things.** `bun-bo-hue` and `mi-quang` are both a dish and a line icon. The CLI takes the dish; add `--lines` for the icon. In JSON, a dish with a twin carries `addLineIcon`.
- **Line icons** are 24 px, stroke 1.75, drawn in `currentColor`. A plain `<img>` draws them black: use the generated component, `<LineIcon>` (CSS mask) or inline the SVG, and set the colour with `color`.
- **Tech logos**: the Go language is `golang` (`go` is GO! the supermarket). `variant="mono"` draws one colour (`color`, or the text colour), `variant="dark"` is for dark backgrounds; a logo without that version falls back to the colour one.
- **Country flags**: the id is `flag-` and the ISO code (`flag-vn`), because `vn` alone means nothing next to brand ids; `<FlagIcon flag="vn" variant="round" height={24} />` takes the code. `variant` is `icon` (4:3), `square` or `round`. A flag stands for a country, not a language: offer the language's name beside it.
- **Bank logos** are wordmarks sized by `height`; `variant="mono"` with `tint` gives one colour. **Brand logos** are square tiles sized by `size`.
- **Statement matching**: `matchBrand("POS GS25 HCM")` returns the brand found as whole words in a merchant name, ignoring accents and case.
- **Missing logo**: point the user to https://vnlogos.com/request/ rather than inventing one.
- **Drawing something new** (an icon of a Vietnamese place or dish that is not in the set, an original logo for a Vietnamese business, an animated line icon): that is the sibling skills `vn-icon`, `vn-logo` and `vn-motion` in the same repository, not this one.

## Rights

Code, data, dish icons and line icons are MIT. Bank, brand and tech logos stay the trademarks of their owners and come with no licence: they are there to identify that bank, merchant or project in an app (next to a card, a payment method, a transaction), used as they are and at a modest size. Use the colour or mono files vnlogos ships; do not redraw them, restyle them or combine them into a new mark, and do not use them to imply endorsement. Details in `TRADEMARKS.md`. The flag drawings come from thesvg.org under the licences in `THIRD_PARTY_NOTICES.md`.

The full-colour illustrated province art (vnlogos Pro) is a paid collection and is not in the CLI, the package or the repository. Do not look for it there or try to recreate it.
