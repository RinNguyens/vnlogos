# vnlogos for VS Code and Cursor

Ids for [vnlogos](https://vnlogos.com) where you write them: logos of Vietnamese banks, Vietnamese and international brands and famous dishes, line icons of places and culture in every province, tech and Web3 logos, and country flags.

![Completing a bank id in a React file, with the Vietcombank logo beside the list](https://raw.githubusercontent.com/RinNguyens/vnlogos/main/.github/readme/vscode-completion.png)

## Completion

Inside the id of a vnlogos component or lookup, the list offers that kind's ids, each with its name, and a preview of the logo in the details pane. Type the id or the name, with or without accents: `vietcom`, `pho bo`, `khue van`.

| Where | Ids |
| --- | --- |
| `<BankLogo bank="…">`, `<BankMarquee banks={["…"]}>`, `getBank("…")` | Banks |
| `<BrandTile brand="…">`, `getBrand("…")` | Brands |
| `<DishLogo dish="…">`, `getDish("…")` | Dishes |
| `<LineIcon icon="…">`, `getLine("…")` | Line icons |
| `<TechLogo tech="…">`, `getTech("…")` | Tech |
| `<FlagIcon flag="…">`, `getFlag("…")` | Country flags, by ISO code (`vn`) |

React and Svelte (`bank="…"`, `bank={"…"}`) and Vue (`bank="…"`, `:bank="'…'"`, `<bank-logo>`) all work, and so do tags over several lines. The list opens when you type the opening quote; inside an existing string press Ctrl+Space.

## Hover

Over an id in those places, or over a file path of the package (`https://cdn.jsdelivr.net/npm/vnlogos@0.15.0/logos/banks/vcb.svg`, `vnlogos/brands/gs25.png`), a hover shows the logo, its name and kind, the brand colour when there is one, and links to its page on vnlogos.com and to the file on jsDelivr. Line icons are drawn in your theme's text colour. A few very large SVGs have no preview.

![Hovering a line icon id shows Khuê Văn Các, its province and its links](https://raw.githubusercontent.com/RinNguyens/vnlogos/main/.github/readme/vscode-hover.png)

## vnlogos: Insert Logo…

From the Command Palette. Every logo and icon, grouped by kind, searched by name, id, alias or province, accents optional. What it inserts depends on the file:

![Searching pho bo in Insert Logo finds Phở bò first](https://raw.githubusercontent.com/RinNguyens/vnlogos/main/.github/readme/vscode-insert.png)

| File | Inserts |
| --- | --- |
| `.tsx`, `.jsx` | `<BankLogo bank="vcb" height={24} />`, and `import { BankLogo } from "vnlogos/react"` if it is missing |
| `.vue` | `<BankLogo bank="vcb" :height="24" />`, and the import in `<script setup>` |
| `.svelte` | `<BankLogo bank="vcb" height={24} />`, and the import in `<script>` |
| `.html` | `<img src="https://cdn.jsdelivr.net/npm/vnlogos@0.15.0/logos/banks/vcb.svg" alt="Vietcombank" height="24">` |
| anything else | the id: `vcb` |

With the cursor already in an id (`bank="…"`), the list shows only that kind and replaces the id.

**vnlogos: Refresh Logo Catalogue** checks for a new release right away.

## Data

The extension bundles no logos and no catalogue. On first use it downloads `dist/meta.json` from the `vnlogos` npm package on jsDelivr (about 300 KB compressed) and keeps it in the extension's storage. Once a day at most it asks jsDelivr which version `vnlogos@0` is and downloads the catalogue again only when a new release is out. Offline, it works from the cached copy. Previews and links are pinned to the release the catalogue came from.

Works in VS Code 1.95 and later, and in Cursor, VSCodium and other editors that install from [Open VSX](https://open-vsx.org).

## License

The extension is MIT. Bank, brand and tech logos are trademarks of their owners; see [TRADEMARKS.md](https://github.com/RinNguyens/vnlogos/blob/main/TRADEMARKS.md).
