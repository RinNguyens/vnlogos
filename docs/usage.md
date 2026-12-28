# Using vnlogos

The CLI, the npm package and the other platforms. The website has the same in its [docs](https://vnlogos.com/docs/).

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
npx vnlogos add python react golang        # tech logos: <PythonLogo />, <ReactLogo />, <GolangLogo />
```

Or install the package for data, files and components:

```bash
npm install vnlogos
```

```tsx
import { getBrand, matchBrand } from "vnlogos";
import { BankLogo, LineIcon, TechLogo } from "vnlogos/react";

matchBrand("POS GS25 HCM")?.id;     // "gs25"
getBrand("phuc-long").background;   // "#FFFFFF"

<BankLogo bank="vcb" height={24} />
<LineIcon icon="khue-van-cac" />    // takes the text colour
<TechLogo tech="python" size={32} />
```

Ids are lower case without accents (`phuc-long`, `bun-bo-hue`); banks use their short code (`vcb`, `tcb`, `mbb`). Find any id on the [website](https://vnlogos.com/) or with `npx vnlogos list`.

## CLI

Works with `npx`, `pnpm dlx`, `yarn dlx` and `bunx`.

| Command | |
| --- | --- |
| `vnlogos add <id...>` | One React, Vue or Svelte component per logo, line icon, tech logo or flag, picked from `package.json` or by `--react`, `--vue`, `--svelte`. `--dir <path>`, `--js` or `--ts`, `--overwrite`. |
| `vnlogos list [query]` | Ids and names; the query also matches provinces. `--banks`, `--brands`, `--dishes`, `--lines`, `--tech` or `--flags` narrows it. `--json` prints one entry per line. |
| `vnlogos info <id...>` | Colours, statement spellings, provinces, tech groups and files. `--json` adds each file's jsDelivr URL. |
| `vnlogos copy <dir>` | Copies the files into a folder such as `public/logos`. `--banks`, `--brands`, `--dishes`, `--lines`, `--tech` or `--flags` picks one kind. Existing files are kept unless `--overwrite`. |
| `vnlogos skill` | Writes the vnlogos skill for coding agents to `.claude/skills/vnlogos/`. `--global` for `~/.claude/skills`, `--dir <path>` for another agent's folder, `--overwrite` to update it. |
| `vnlogos check [dir]` | Finds the components `add` wrote and the files `copy` wrote that a newer release changed, and prints the `add` or `copy` command to update them. Exits with 1 when something is out of date, so `npx vnlogos@latest check` works in CI. `--json` for scripts. What changed is on [vnlogos.com/changes](https://vnlogos.com/changes/) ([Atom feed](https://vnlogos.com/changes.xml)). |
| `vnlogos mcp` | Runs the [MCP server](agents.md#mcp-server) over stdio for Claude Code, Cursor, Copilot and other AI tools. |

On GitHub, the [vnlogos check action](../action/README.md) runs `check` on every pull request and comments when it ships an outdated bank or brand logo: `uses: RinNguyens/vnlogos/action@main`.

Brand components draw a square tile (`size`, `radius`), and with `variant="wordmark"` the full logo with the name, `size` high, for the brands that have one; bank components draw the wordmark at a fixed `height`, in colour or, with `variant="mono"`, in one `tint`. `variant="round"` draws a bank's or a tech logo's round icon, and tech logos also take `variant="mono"` and `variant="dark"`; a version that is missing falls back to the colour one. Other props go to the `<img>`.

## Package

| Import | Gives you |
| --- | --- |
| `vnlogos` | `brands`, `banks`, `dishes`, `lines`, `tech`, `techCategories`, `flags`, `getBrand`, `getBank`, `getDish`, `getLine`, `getTech`, `getFlag`, `matchBrand`, `logoUrl`, `tokens` |
| `vnlogos/react` | `<BrandTile>`, `<BrandLogo>` (the full logo with the name, or the tile when a brand has none), `<BankLogo>`, `<DishLogo>`, `<LineIcon>`, `<TechLogo>`, `<FlagIcon>`, `<LogoProvider>`, and `<BankMarquee>`, a strip of bank logos that slides sideways (React only for now) |
| `vnlogos/vue` | The same components for Vue 3, plus `app.use(vnlogos, { baseUrl })` |
| `vnlogos/svelte` | The same components for Svelte 5, plus `setLogoBaseUrl()` |
| `vnlogos/{brands,banks,dishes,lines,tech,flags}/<file>` | The file itself, for Vite, Next.js or webpack to turn into a URL |
| `vnlogos/inline` · `vnlogos/inline/<kind>/<id>` | Each file as a `data:` URI (SVGs URL-encoded, PNGs in base64), one module per file: `brandGs25`, `bankVcb`, `dishPhoBoSeal`, `lineKhueVanCac`, `techPython`, `techPythonMono`, `flagVn`, `flagVnRound` |
| `vnlogos/vietqr` | VietQR transfer codes: `vietqr`, `parseVietqr`, `bankForVietqr`, `BIN`, `crc16`; see [VietQR](vietqr.md) |
| `vnlogos/meta.json` | All the data as JSON, with the [ecosystems](collections.md#ecosystems--hệ-sinh-thái) in `groups` |
| `vnlogos/iconify` | The line icons as an Iconify icon set, prefix `vnlogos-lines` (also at `vnlogos/iconify/vnlogos-lines.json`) |

ESM, CommonJS and TypeScript types, Node 18+. React, Vue and Svelte are optional peers; the Svelte components ship as `.svelte` files your app compiles. Import single modules from `vnlogos/inline`: all of it together is about 49 MB.

**Statement matching.** `matchBrand()` finds the brand in a merchant name as banks print it, ignoring accents and case. Names and aliases must appear as whole words, the earliest match wins, then the longest.

```ts
matchBrand("MINISTOP Q.3")?.id;        // "ministop"
matchBrand("Bách hoá xanh Q7")?.name;  // "Bách Hoá Xanh"
matchBrand("Corner shop");             // undefined
```

Not in JavaScript? The same matcher answers over HTTP, CORS open, no key, up to 50 `q` at once: `curl "https://vnlogos.com/api/match?q=POS%20GS25%20HCM"` returns the brand, its colours, the logo URL and its page.

**Components that load files.** `npx vnlogos copy public/logos`, then wrap the app in `<LogoProvider baseUrl="/logos">` (Vue: `app.use(vnlogos, { baseUrl: "/logos" })`; Svelte: `setLogoBaseUrl("/logos")` in your root layout). `BrandTile` falls back to the brand's letters on its colour, `BankLogo` to the bank's name, and every component also takes `src` for an imported URL or data URI.

Every field is described in the [docs](https://vnlogos.com/docs/#data).

## Swift and Android

The same logos for SwiftUI and Jetpack Compose. Bank and brand logos, dishes and tech logos come as PNG; line icons are vector paths that take any colour and stroke width.

```swift
// Xcode: File › Add Package Dependencies… https://github.com/RinNguyens/vnlogos
import VNLogos

BrandTile("gs25")
BankLogo("hsbc", variant: .mono, tint: .white)
DishLogo("pho-bo", tile: true)
LineIcon("khue-van-cac", size: 32, color: .orange)
TechLogo("github", variant: .mono, color: .white)
VNLogos.matchBrand("POS GS25 HCM")?.id   // "gs25"
```

```kotlin
// settings.gradle.kts: maven("https://jitpack.io")
// implementation("com.github.RinNguyens:vnlogos:v0.15.0")
import com.vnlogos.*

BrandTile("gs25")
BankLogo("hsbc", variant = BankLogoVariant.Mono, tint = Color.White)
LineIcon("khue-van-cac", size = 32.dp, color = Color(0xFFA8541F))
TechLogo("python", size = 32.dp)
VNLogos.catalog(context).matchBrand("POS GS25 HCM")?.id   // "gs25"
```

iOS 15, macOS 12, tvOS 15, watchOS 8 and visionOS 1; Android minSdk 21. Details in [native/README.md](../native/README.md).

## Python

`python -m pip install vnlogos` on Python 3.10+. The package includes the catalog and every logo
file, works offline and has no dependencies.

```python
from vnlogos import get_bank, get_tech, logo_url, match_brand

brand = match_brand("POS GS25 HCM")
if brand:
    print(brand["id"])  # gs25

print(logo_url(get_bank("hsbc"), variant="mono"))  # /logos/banks/hsbc-mono.svg
print(logo_url(get_tech("python")))  # /logos/tech/python.svg
```

`data_uri()` gives a `data:` URI for HTML email, PDF reports and notebooks, and `inline_svg()` gives SVG markup. Types come with it. See the [Python SDK documentation](../python/README.md) for the full API and building from source.

Back to the [README](../README.md).
