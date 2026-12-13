# vnlogos for Framer

A Framer plugin: search every vnlogos logo and icon (banks, brands, tech logos, dishes and line icons of
places and culture), click one, and it lands on the canvas. Each tile shows the brand colour on its
corner; click the dot to copy the hex. It is the Framer twin of the Figma plugin in [`figma/`](../figma/).

- Search ignores accents and needs every word: `pho bo`, `vcb`, `khue van cac`, `react`.
- The chips narrow the grid to Banks, Brands, Tech, Dishes or Icons (line icons).
- Size sets the long side of what goes on the canvas: 64, 128 (default), 256 or 512.
- An SVG under 10 kB comes in as an SVG layer (`framer.addSVG`). Framer takes nothing bigger that way, so
  larger SVGs (most dishes, some banks) come in as an image of the SVG (`framer.addImage` with
  `image/svg+xml` bytes, lossless). Brand tiles without an SVG come in as their PNG.
- With an SVG layer selected, `addSVG` replaces it: select an old logo and click a new one to swap it.
- Line icons arrive black, ready to recolour.

The plugin bundles no logos. It reads `https://vnlogos.com/meta.json` and the files under `/logos`,
`/svg` and `/thumbs`, which `web/public/_headers` opens to every origin. Nothing else is fetched and
nothing is sent anywhere.

## Files

Made with Framer's template (`npm create framer-plugin@latest`), on `@framer/plugin` 5:

| File | What it does |
| --- | --- |
| `framer.json` | The plugin's id, name, mode (`canvas`) and icon |
| `public/icon.svg` | The bronze-drum mark on a 30 × 30 dark tile |
| `src/catalog.ts` | Loads `meta.json` into one list and searches it (the rules of `figma/ui.html`) |
| `src/insert.ts` | Fetches a file, sizes it and puts it on the canvas |
| `src/App.tsx`, `src/App.css` | The panel, in Framer's light and dark theme colours |

It is its own npm project: nothing here is in the `vnlogos` npm package, and the root `npm test` does
not touch it.

## Try it in Framer

```bash
cd framer
npm install
npm run dev
```

The first `npm run dev` makes a local HTTPS certificate with `vite-plugin-mkcert` (part of Framer's
template) and may ask for your macOS password to trust it.

Then, in Framer (the desktop app or framer.com in a browser), in any project:

1. Main menu → Plugins → turn on **Developer Tools**.
2. Plugins menu in the toolbar → **Open Development Plugin**. The vnlogos panel opens top right and
   reloads whenever a file in `framer/` changes.

If it does not load, an ad blocker or a browser such as Brave may be blocking `localhost`; allow-list
framer.com.

Things to check: the grid loads; `pho`, `vcb`, `react` and a chip; a small SVG (a line icon, a tech
logo, Vietcombank) comes in as an SVG layer and a big one (Phở bò) as an image; a brand without an SVG
as a PNG; the Size menu; replacing a selected SVG; the colour dot; light and dark theme.

### Against a local copy of the site

```bash
npm run web:assets && python3 scripts/cors-serve.py web/public 4400   # at the repo root
VITE_VNLOGOS_BASE=http://127.0.0.1:4400/ npm run dev                   # in framer/
```

## Check and build

```bash
npm run typecheck   # tsc
npm run lint        # eslint
npm run build       # vite build into dist/
npm run check       # all three
```

`tsconfig.json` sets `skipLibCheck`: the `index.d.ts` that `@framer/plugin` ships refers to names it
never declares, so a full check of it fails even on Framer's untouched template.

## Publish

See [PUBLISHING.md](PUBLISHING.md). Nothing has been published.

## License

The plugin is MIT. Bank, brand and tech logos are trademarks of their owners; see
[TRADEMARKS.md](../TRADEMARKS.md) and https://vnlogos.com/legal/.
