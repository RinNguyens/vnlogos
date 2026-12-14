# vnlogos on Zalo

A Zalo Mini App with the two vnlogos tools people use on their phones:

- **Bảng QR** (the shop QR stand, as on [vnlogos.com/qr/](https://vnlogos.com/qr/)): pick a bank, type the account number and the shop name, get an A6 stand with the bank's logo, a VietQR code and a plain, province or Tết frame. Save it to the photo library and print it.
- **Lì xì** (the lì xì card, as on [vnlogos.com/lucky-money/](https://vnlogos.com/lucky-money/)): bank, account, a Tết wish and an optional amount on a red and gold 9:16 card framed with the 16 free Tết line icons. Send it into a Zalo chat, or save it.

The UI is Vietnamese. Any Vietnamese banking app scans the codes.

## Privacy

As on the website, the account number never leaves the phone. The app calls no server and has no analytics. The card is drawn on the phone. What was typed is kept on the device with Zalo's `nativeStorage`, so the card is still there next time. A picture leaves the app only when the person taps save (to their own photo library) or send (Zalo's share sheet, to a chat they choose).

## What it reuses

Nothing is redrawn for Zalo:

| Piece | Comes from |
| --- | --- |
| Stand layout (`standSvg`, `tintIcon`) | `web/src/lib/stand.ts`, imported as is |
| Lì xì layout (`lixiSvg`, wishes, amounts) | `web/src/lib/lixi.ts`, imported as is |
| VietQR text (`vietqr`, `accountOk`, `NOTE_MAX`) | `dist/vietqr.js`, the package's `vnlogos/vietqr` build of `src/vietqr.js` (tested by `scripts/test-vietqr.mjs`) |
| Banks, BINs, colours | `dist/meta.json` (from `data/banks.json`) |
| Bank logos | `logos/banks/` |
| Frame icons | `logos/lines/` (province sets and the Tết set, MIT) |
| PNG export | `svgPng` copied from `web/src/lib/cutout.ts` |

`scripts/assets.mjs` copies the logos and icons into `src/generated/` (not in git) and runs the package build (`node ../scripts/build.mjs`) first if `../dist/` is missing. Everything is bundled, so the app fetches nothing at run time. The script refuses any path under `premium/`, which holds the paid art and never ships.

Because of these imports, the app builds from inside this repo, not from a copy of `zalo/` on its own.

## Run it locally

Node 18 or later.

```bash
cd zalo
npm install          # also writes src/generated/
npm run dev          # Vite in the browser at http://localhost:5173
```

With the Zalo Mini App CLI, the way the official template does it:

```bash
npm install -g zmp-cli
cd zalo
npm run assets       # once, or after the logos change
zmp start            # the app in a browser, as the ZMP template runs it
zmp start -D         # on a real phone: scan the QR with Zalo (needs APP_ID, see PUBLISHING.md)
```

In a desktop browser the Zalo APIs (share, save to photo library) do nothing or fail quietly. Try those on a phone.

Other scripts:

```bash
npm run build        # production build into www/ (what zmp deploy uploads)
npm run typecheck    # tsc over the app and the web files it imports
```

## Layout

The official ZMP React template (`zmp-blank-templates`) structure: `app-config.json`, `zmp-cli.json`, `index.html`, `vite.config.mts` with `zmp-vite-plugin`, `src/app.ts`, `src/components/layout.tsx` with ZaUI's router, and `src/pages/`. No Tailwind or Sass; `src/css/app.css` sits on top of `zmp-ui/zaui.css`.

```
zalo/
  app-config.json        Zalo app settings (title, header)
  scripts/assets.mjs     builds src/generated/ from the repo
  src/pages/qr.tsx       the QR stand
  src/pages/lucky-money.tsx    the lì xì card
  src/lib/banks.ts       bundled banks, logos and frames
  src/lib/card.ts        SVG to PNG; save and share through zmp-sdk
  src/lib/store.ts       nativeStorage, on the phone only
```

Publishing (Official Account, Mini App ID, deploy, review) is in [PUBLISHING.md](PUBLISHING.md).
