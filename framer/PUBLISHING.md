# Publishing vnlogos to the Framer Marketplace

For the owner. Nothing has been published or submitted, and no Framer account was made for it.
Framer's guides: [Publishing your Plugin](https://www.framer.com/developers/publishing),
[How to publish a plugin](https://www.framer.com/help/articles/how-to-submit-a-plugin-to-the-marketplace),
[Plugin best practices](https://framer.com/plugin-requirements).

Plugins go live on the Marketplace as soon as they are submitted; Framer then runs an automated
security review in the background. So test first, the listing is public the moment you press Submit.

## Once: the account

1. Sign in at https://www.framer.com.
2. Set up your creator profile on the Marketplace (https://www.framer.com/marketplace/).
3. Wait: the account and the creator profile must both be at least **7 days old** before you can
   submit. One new plugin per 24 hours; new versions don't count.

## Test it in Framer

Follow "Try it in Framer" in [README.md](README.md) and go through its checklist in a fresh project,
in both light and dark theme (Framer's checklist asks for both, and for testing in more than one
browser: try the desktop app and Chrome or Safari).

## Listing assets

- **Icon**: `public/icon.svg`, already set in `framer.json`. A 30 × 30 SVG; Framer rounds the corners.
  Check it reads in the Plugins menu in both themes; swap in a 90 × 90 PNG if it looks thin.
- **Images**: screenshots of the panel on a real canvas, taken while `npm run dev` runs: the grid with
  a search (`pho`), a bank and a dish on the canvas, the dark theme. Framer asks that the thumbnail show
  the plugin itself, with little text. The form shows the sizes it wants.
- **Tags**: logos, icons, SVG, brands, Vietnam.

## Pack and submit

```bash
cd framer
npm install
npm run check       # typecheck, lint, build
npm run pack        # npx framer-plugin-tools@latest pack → plugin.zip
```

1. Open https://www.framer.com/marketplace?new=plugin (or Marketplace → top-left menu → Create →
   Plugin; the developer docs also point to https://www.framer.com/marketplace/dashboard/plugins/ →
   New Plugin).
2. Upload `plugin.zip` (it is gitignored; don't commit it).
3. Fill in the form with the text below, add the images and tags, leave pricing at free.
4. Submit.

Keep the `id` in `framer.json` (`075df8`, made by Framer's template): it ties new versions to the same
plugin.

### Name

vnlogos

### Byline

Logos from Vietnam and the world: banks, brands, tech, dishes, places

### Description

> Search 2,000+ logos and icons from vnlogos and add them to your canvas in one click: Vietnamese banks
> and everyday brands, tech logos (languages, frameworks, dev tools), hand-drawn Vietnamese dishes, and
> line icons of places and culture in every province.
>
> - Type with or without accents: "pho bo", "vcb", "khue van cac", "react".
> - Filter by Banks, Brands, Tech, Dishes or Icons, and pick the size.
> - Small SVGs come in as editable SVG layers; larger ones as crisp SVG images. Select an SVG and click a
>   logo to replace it.
> - Each logo shows its brand colour; click the dot to copy the hex.
>
> No account, no sign-in, nothing to pay. The plugin loads the list and files from vnlogos.com and sends
> nothing back.
>
> Trademarks: bank, brand and tech logos are trademarks of their owners, and the MIT license of vnlogos
> grants no rights to them. vnlogos is an independent open-source project, not affiliated with, endorsed
> by or sponsored by any bank or brand it includes. Use a logo only to identify that bank or brand, for
> example next to a payment method or a shop, follow the owner's brand guidelines, and don't use it to
> suggest a partnership or as your own mark. The dish icons and line icons are original artwork under
> MIT. Details: https://vnlogos.com/legal/

The trademark paragraph follows https://vnlogos.com/legal/ (sections "Trademarks and logo use" and
"No affiliation"); if that page changes, change this too. The count is from `meta.json` at 0.8.0
(48 banks, 393 brands, 1,008 tech, 38 dishes, 525 line icons).

## Updates

Change the code here, then `npm run check && npm run pack`, open the plugin's Marketplace page → the
three-dot menu by your profile card → **New Version**, upload the new `plugin.zip`, list the changes
and Publish. "This plugin version already exists" means the zip is stale: pack again.

New logos need no update: the plugin reads `meta.json` from vnlogos.com each time it opens.

## After it is live

- Add the Marketplace link to the "Framer" line in the root README.md.
