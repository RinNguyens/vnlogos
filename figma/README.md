# vnlogos for Figma

A Figma plugin (also FigJam and Slides): search every vnlogos logo and icon, click one, and it lands
in the middle of the canvas, selected. SVGs come in as editable vectors; the few brand tiles without an
SVG come in as an image. Line icons arrive black, ready to recolour. A size menu sets the long side.
The panel is in English, or in Vietnamese when the system is.

Nothing to build: `manifest.json`, `code.js` (the canvas side) and `ui.html` (the panel) are the plugin.
The panel reads `https://vnlogos.com/meta.json` and the files under `/logos`, `/svg` and `/thumbs`,
which `web/public/_headers` opens to every origin (Figma's panel runs without one). Tech logos, line icons and
most brand PNGs are redirected to jsDelivr, so its address is allowed in `manifest.json` too.

## Try it

1. Figma desktop app → Plugins → Development → Import plugin from manifest… → `figma/manifest.json`.
2. Run it from Plugins → Development → vnlogos.

The panel alone also opens in a browser, against a local copy of the site files:

```bash
npm run web:assets && python3 scripts/cors-serve.py web/public 4400
```

then open `figma/ui.html?base=http://127.0.0.1:4400/` (clicks post to the parent window, so nothing
is inserted there).

## Publish

The steps and every text of the listing: [PUBLISHING.md](PUBLISHING.md).
