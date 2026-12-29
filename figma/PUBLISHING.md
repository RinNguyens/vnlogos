# Publishing the Figma plugin

You need the Figma desktop app and two-factor authentication on the account.

## Try it first

1. Plugins → Development → Import plugin from manifest… → `figma/manifest.json`.
2. Run it in a Design, a FigJam and a Slides file. In each, insert `Vietcombank` (an SVG) and `foodpanda` (a brand with only a PNG). If one editor refuses the PNG, take it out of `editorType` in `manifest.json`.

## Publish

Plugins → Manage plugins → vnlogos → Publish. Figma writes the plugin's `id` into `manifest.json`: commit it.

| Field | What to put |
| --- | --- |
| Name | vnlogos |
| Tagline | Logos from Vietnam and the world, on your canvas in one click |
| Category | Design tools |
| Icon | `store/icon.png` (128 × 128) |
| Thumbnail | `store/cover.png` (1920 × 1080) |
| Support contact | hello@vnlogos.com |
| Network access | Restricted, read from the manifest: vnlogos.com and cdn.jsdelivr.net |

Description:

> Search over 3,700 logos and icons and drop them on the canvas as editable vectors.
>
> • Vietnamese banks and e-wallets
> • Vietnamese and international brands
> • Tech and Web3 logos
> • Country flags
> • Vietnamese dishes, and line icons of places and culture in Vietnam
>
> Type a name with or without accents: "pho" finds Phở. Pick a size, click, and the logo lands in the middle of your view, selected. Line icons arrive in black, ready to recolour. A few brand tiles have no vector and come in as an image.
>
> Works in Figma Design, FigJam and Figma Slides, in English and Vietnamese. No account needed.
>
> Bank, brand and tech logos are trademarks of their owners and are here to identify them; vnlogos is not affiliated with them. Follow each owner's brand guidelines. The dishes and line icons are made with AI for vnlogos, under the MIT licence.
>
> Open source: https://github.com/RinNguyens/vnlogos

Data security form (optional), if you fill it in: the plugin does not read the file, has no sign-in and sends nothing typed in it. It downloads the list and the chosen files from vnlogos.com and cdn.jsdelivr.net.

## The cover

`store/cover.html` draws it from the repository's own logos. After a change, from the repository root:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --allow-file-access-from-files --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=8000 --screenshot="$PWD/figma/store/cover.png" "file://$PWD/figma/store/cover.html"
```
