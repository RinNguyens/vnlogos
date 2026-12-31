# vnlogos.com

The website: TanStack Start, React and shadcn/ui on the "sơn mài" theme, prerendered to static
HTML for every page in English (`/…/`), Vietnamese (`/vi/…/`), Korean, Japanese, Chinese, French and
Hindi, and served by the Cloudflare Worker in `../worker/`.

From the repository root:

```bash
pnpm --dir web install   # once
npm run web:assets       # logo files, thumbnails, shadcn registry, sitemap and src/generated/
npm run web:dev          # http://localhost:3000 with hot reload
npm run site             # everything above, then prerenders all pages into web/dist/client/
                         # and packs the ko, ja, zh, fr and hi ones into _pages/ (scripts/page-packs.mjs)
```

- `src/routes/{-$lang}/`: every public page; the optional `{-$lang}` segment is a language or nothing
  (English). Tech pages are in English and Vietnamese only.
- `src/components/home/`: the home page, one file per section. `section.tsx` is their frame: a section
  comes in once as it is scrolled to, and its loops rest while it is off screen. The motion is in
  `src/styles/home.css`, and all of it stands still under reduced motion.
- `src/i18n/`: the dictionaries of the languages other than English and Vietnamese, which are written
  side by side in the code. `node scripts/i18n.mjs` says what they lack.
- `src/routes/stats.tsx`: the private stats page (Chart.js), only served behind Cloudflare Access.
- `src/lib/`: data, language, copy and counting, SEO helpers. `src/components/ui/`: shadcn/ui.
- `src/generated/`, `public/_redirects` and the logo folders in `public/` are written by `scripts/web-assets.mjs`.
- Tech logos, brand tiles and line icons load from jsDelivr, at the released version (`siteFile` in
  `src/lib/tech-file.ts`); the site holds only the ones changed since. Their old addresses under `/logos/` are
  kept by `public/_redirects`. Redirects written by hand go in `redirects.txt`.
