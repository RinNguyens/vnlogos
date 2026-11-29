# vnlogos.com

The website: TanStack Start, React and shadcn/ui on the "sơn mài" theme, prerendered to static
HTML for every page in English (`/…/`) and Vietnamese (`/vi/…/`), and served by the Cloudflare
Worker in `../worker/`.

From the repository root:

```bash
pnpm --dir web install   # once
npm run web:assets       # logo files, thumbnails, shadcn registry, sitemap and src/generated/
npm run web:dev          # http://localhost:3000 with hot reload
npm run site             # everything above, then prerenders all pages into web/dist/client/
```

- `src/routes/{-$lang}/`: every public page; the optional `{-$lang}` segment is `vi` or nothing.
- `src/routes/stats.tsx`: the private stats page (Chart.js), only served behind Cloudflare Access.
- `src/lib/`: data, language, copy and counting, SEO helpers. `src/components/ui/`: shadcn/ui.
- `src/generated/` and the logo folders in `public/` are written by `scripts/web-assets.mjs`.
