# Contributing · Đóng góp

Cảm ơn bạn đã muốn đóng góp. Thank you for helping.

## Add or update a logo · Thêm hoặc sửa logo

1. **Pick an id.** Lower-case kebab-case, no diacritics: `phuc-long`, `bach-hoa-xanh`. Banks use their short code: `vcb`, `tcb`.
2. **Add the file.**
   - Merchant brand: `logos/brands/<id>.png`, a 512 px square. Use the brand's official app icon or its logo on a square in its own colour. Every tile has the same corners, rounded by 30% of the side and clear outside, like the tile SVGs in `extra/logos/`: draw the square whole and run `node scripts/brand-tile.mjs`, which rounds it. A logo that is a seal or emblem beside a long name goes in as the emblem alone: the name can't be read at tile size.
   - Bank: `logos/banks/<id>.svg` (preferred) or `.png` at most 240 px high. If a one-colour fill would paint over a detail (HSBC's white square), add a mask version without it as `logos/banks/<id>-mono.svg`. If the logo sits on a solid box and can't be drawn in one colour, set `"oneColour": false`.
   - SVGs must not contain scripts or event handlers.
   - Optimise SVGs before you commit. SVGO runs with the repository's settings (it keeps `viewBox`, `width`, `height`, `<title>`, `role` and `aria-*`), rounds each file to 1, 2 or 3 decimals, the fewest that keep its picture, and resvg draws every file before and after at 256 and 2048 px: a file is only rewritten if the picture is identical. `scripts/svg/digits.json` remembers each file's rounding, so commit it with the SVGs.

     ```bash
     pnpm --dir scripts/svg install
     ```

     ```bash
     pnpm --dir scripts/svg optimize
     ```

     `pnpm --dir scripts/svg check` (run in CI) fails if a file still has something to optimise, or if a line icon's strokes run into the edge of its 24 × 24 frame.
   - A logo traced from a picture and over about 20 KB: `node scripts/svg/simplify.mjs logos/tech/<id>.svg` redraws it with fewer curves, or leaves it alone when that would show. Compare it with the old one at a large size, then optimise. Don't run it on a brand's own vector.
   - Pack PNGs before you commit, as the last step after `brand-tile.mjs`. Not a pixel changes: every file is read back and compared. Commit `scripts/svg/packed.json` with them; CI runs `pnpm --dir scripts/svg png --check`.

     ```bash
     pnpm --dir scripts/svg png
     ```
3. **Add the data.**
   - A brand's wordmark, `logos/brands/<id>-wordmark.svg`, is its full logo from `extra/logos/<group>/<id>.svg`, when that is at least 1.6 times wider than high. Run `node scripts/brand-wordmarks.mjs` after adding or changing one, and look at it on white: a logo with white lettering, or with no name in it, goes into `skip` in `extra/wordmarks.json`. `npm test` checks that the two files are the same.
   - After adding or changing a brand tile, run `node scripts/brand-round.mjs`: it seats every mark in the circle of the Round version, large and centred. When a small emblem stands beside a long name, add the id to `EMBLEM` there so the circle shows the emblem alone. Look at the Round tab on the logo's page.
   - Brand, in `data/brands.json`: `id`, `name`, `mark` (1-4 characters shown when the logo fails), `background` and `foreground` (`#RRGGBB`, upper-case; `background` is the tile's own ground: a page that rounds the tile less than its 30% corners fills the gap with it, and `node scripts/brand-tile.mjs --check`, run by `npm test`, fails when the two differ), `aliases` (other spellings seen on receipts and statements), `category`.
   - Bank, in `data/banks.json`: `id`, `name`, `bin` (the six-digit NAPAS id VietQR codes use, from the bank list at api.vietqr.io/v2/banks), `color`, `accent`, `cardsUrl`.
4. **Run the checks.**

   ```bash
   npm test
   ```

   ```bash
   npm run readme
   ```

   The build fails on a missing file, a bad colour, a duplicate id, a non-square tile, editor leftovers in an SVG (`<?xml>`, comments, `<metadata>`, `data-name`) or a `width` × `height` that stretches the `viewBox`. `npm run readme` refreshes the logo gallery in [docs/gallery.md](docs/gallery.md) and the counts in the README.
5. **Open a pull request** with a link to where the logo came from.

Never add back a logo listed in `data/removed.json`: its owner asked for it to be removed, and `npm test` fails if it returns. Read [TRADEMARKS.md](TRADEMARKS.md) for what the logos may and may not be used for.

Only use official sources: the brand's website or press kit, its App Store / Google Play icon, or Wikimedia Commons. Don't submit AI-generated, restyled or promotional (seasonal) versions. Redraw a logo only when the owner publishes no vector: trace the official image exactly, without changing shapes or colours, mark it `"method": "redrawn"` with the source link, and say so in the pull request.

## Add an ecosystem · Thêm hệ sinh thái

An ecosystem is a group and the companies and brands it owns, shown together at vnlogos.com/group/&lt;id&gt;/ (list at /groups/). They live in `data/groups.json`:

- `id`: the parent company's brand or bank id (`masan`, `mbb`), so its page shows the parent's logo.
- `name`, `description` (Vietnamese) and `english`: what the group does, one or two sentences.
- `asOf` (`YYYY-MM-DD`) and `sources` (https links): when and where the list was checked, such as the group's website or its latest annual report.
- `sections`: `{ "name", "english", "members" }`, one per business (consumer goods, retail…). Members are brand or bank ids already in the library, each once; add a member's logo first, as above. A stake that is not control (an associate) goes in its own section.
- `tech` and `network`: `"tech": true` for a tech company, with `"parent": "tech:<id>"`; add `"network": true` for a blockchain, whose members are the apps its own directory lists, in that directory’s categories.

`npm test` fails on an unknown member, a repeated one or a missing field. Every logo page of a member links to its ecosystem.

Một hệ sinh thái là tập đoàn và các công ty, thương hiệu nó sở hữu, hiện chung ở vnlogos.com/group/&lt;id&gt;/ (danh sách ở /groups/), khai trong `data/groups.json`: `id` là id thương hiệu hoặc ngân hàng của công ty mẹ (`masan`, `mbb`), `name`, `description`, `english`, `asOf` và `sources` (ngày và nguồn đối chiếu), `sections` theo từng mảng với `members` là id logo đã có trong thư viện.

## Add a tech logo · Thêm logo công nghệ

1. Put the official SVG in `logos/tech/<id>.svg`, from the project's own site, press kit or repository. Add `<id>-mono.svg` (one colour, drawn in `currentColor`) and `<id>-dark.svg` (for dark backgrounds) when the owner publishes them. The round icon `<id>-round.svg`, in the style of the banks' (the brand's colour fills the circle, the mark is white and large; a mark in several colours sits on white), is made by `node scripts/tech-round.mjs <id>`: look at it, and add the id to `FORCE` there if it reads the logo wrong.
2. Add the entry to `logos` in `data/tech.json`: `id`, `name`, `aliases`, `categories` (slugs from `categories` at the top, the main one first), `hex` (`#RRGGBB` upper-case, or `null`), `website` and `guidelines` (https, or `null`) and `files` (`{ "icon": "tech/<id>.svg", "mono": …, "dark": … }`).
3. The id must not be taken by a bank, brand or dish: the Go language is `golang` because `go` is GO! the supermarket. `npm test` checks the ids, the files and the groups.

## Add a dish · Thêm món ăn

Dishes are drawn for vnlogos, not taken from anyone's brand, so the rules differ:

1. Draw `logos/dishes/<id>.svg`: `viewBox="0 0 200 200"`, the dish in three-quarter view on a clear ground, in the style of the others (white bowl with a cobalt band, soft shadow, real toppings).
2. Draw `logos/dishes/<id>-seal.svg`: the same icon inside the round stamp, ring in the region's colour, name on the top arc and hometown on the bottom.
3. Prefix every `id` in each file with `<id>-` so several drawings can sit inline on one page; `npm test` checks this and that every `#ref` resolves.
4. Add the entry to `data/dishes.json`: `id`, `name`, `english`, `region` (`bac`, `trung` or `nam`), `place`, `description`, the region's `background` and `color`, and the two `seal` lines.

## Code · Mã nguồn

The website lives in `web/` (TanStack Start, React and shadcn/ui). Run `pnpm --dir web install` once, then `npm run web:assets` and `npm run web:dev` for a live preview at http://localhost:3000; `npm run site` builds every page into `web/dist/client/`.

Trang web nằm trong `web/` (TanStack Start, React, shadcn/ui). Chạy `pnpm --dir web install` một lần, rồi `npm run web:assets` và `npm run web:dev` để xem trực tiếp ở http://localhost:3000; `npm run site` build mọi trang ra `web/dist/client/`.

The package has no runtime dependencies. `scripts/build.mjs` turns `data/` and `logos/` into `dist/`; `src/` holds the hand-written parts. Keep it dependency-free.

Gói không có dependency nào. `scripts/build.mjs` tạo `dist/` từ `data/` và `logos/`; `src/` là phần viết tay. Hãy giữ gói không cần dependency.
