# Development

How the repository is laid out and the commands that build it.

## Development

```
data/      brands.json, banks.json, dishes.json, lines.json, tech.json, flags.json, groups.json (ecosystems)
logos/     brands/, banks/, dishes/, lines/, tech/, flags/
src/       core.js (lookups, matchBrand), react.js (components)
bin/       the CLI, the MCP server (mcp.js) and the component writer
skills/    Agent Skills: vnlogos (find and add logos), vn-icon, vn-logo, vn-motion (draw); .claude-plugin/ makes them Claude Code plugins
scripts/   build, test, readme, native, registry, iconify, stickers, web-assets, redirect
registry/  the shadcn registry items, one React component each (registry.json lists them)
web/       the website: TanStack Start, React and shadcn/ui, prerendered to static HTML
worker/    the Cloudflare Worker: static files, counting, the private stats page
extra/     SVG sources for brand tiles and bank wordmarks, Pro previews
native/    the Swift package (swift/) and Android library (android/), and the files they share (assets/)
python/    the Python SDK and its tests
action/    the GitHub Action that runs `vnlogos check` on pull requests
raycast/   the Raycast extension (how to publish it: docs/raycast-publishing.md)
figma/     the Figma plugin
framer/    the Framer plugin
vscode/    the VS Code and Cursor extension
```

| | |
| --- | --- |
| `npm run build` | Checks `data/` and `logos/` and writes `dist/`. Fails on a missing file, a bad colour, a duplicate id or a script in an SVG. |
| `npm test` | Builds, then checks ESM and CommonJS agree, every file exists, matching works and the CLI writes components. |
| `pnpm --dir scripts/svg iconify` | After `npm run build`: checks the Iconify set with `@iconify/utils` and draws every icon from it to compare with its SVG (`npm test` runs it too once `pnpm --dir scripts/svg install` is done). |
| `pnpm --dir scripts/svg png` | Packs the PNGs in `logos/` smaller without changing a pixel; `--check` (run in CI) fails if one is left to pack. |
| `npm run stickers` | Draws the Telegram stickers (the Tết line icons and a few more, in red on a white halo with a gold edge) into `dist/stickers/telegram/`, with a contact sheet. Needs `pnpm --dir scripts/svg install` once. |
| `npm run readme` | Rebuilds [the gallery](gallery.md) and the counts in the README, its translations, [collections.md](collections.md) and [native/README.md](../native/README.md): the numbers between `<!-- n:… -->` and `<!-- /n -->`. |
| `node web/scripts/i18n.mjs` | Counts the website texts each language still lacks; `missing ko` lists them, `check ko` finds stale keys and broken placeholders. |
| `npm run changes` | Writes `data/changes.json`, what each release added, redrew, renamed or removed, from the git history between `v*` tags. Run it after bumping the version for a release and commit it: it feeds the [changes page](https://vnlogos.com/changes/), its feed and `vnlogos check`. Needs the tags (`git fetch --tags`). |
| `npm run native` | Writes `native/assets/` for Swift and Android (on a Mac: SVGs are drawn to PNG with AppKit). Commit it after changing a logo. |
| `npm run registry` | Writes `registry.json` and `registry/`, the shadcn GitHub registry. Commit it after changing a logo. |
| `npm run web:assets` | Writes the website's files (logos, thumbnails, hosted copies of the shadcn registry, sitemap) and data into `web/`. |
| `npm run web:dev` | Runs the website with hot reload at http://localhost:3000. Needs `pnpm --dir web install` once. |
| `npm run site` | Builds every page in every language into `web/dist/client/` (about 16,000 pages), then packs the Korean, Japanese, Chinese, French and Hindi ones 64 packs a language (`scripts/page-packs.mjs`), which keeps the site under the 20,000 files Workers Free serves. Tech logos are not copied: the site loads them from jsDelivr. |
| `npx wrangler@4 deploy` | Publishes `web/dist/client/` and the Worker to vnlogos.com (Cloudflare), after `npm run site`. |

GitHub Actions test on Node 18, 20 and 22, run `swift test` on macOS and the Android tests, check `native/assets` and the shadcn registry are up to date, deploy the website from `main` to [vnlogos.com](https://vnlogos.com/) (the old rinnguyens.github.io/vnlogos address redirects there, and keeps the shadcn registry files), and publish to npm on a `v*` tag. The private stats page (name and password) and the counting are set up as described in [worker/README.md](../worker/README.md).

Back to the [README](../README.md).
