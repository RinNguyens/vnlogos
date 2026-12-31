# Publishing the Raycast extension

The code is in [`raycast/`](../raycast/). This page is kept out of that folder because everything in it is copied into the public `raycast/extensions` repository.

## Once

1. **Raycast account.** Create one at <https://www.raycast.com> and pick a username. `author` in `raycast/package.json` is `rinnguyens`, which does not exist on Raycast yet: `npm run lint` fails until it does. If you take another name, change `author` to it.
2. **Screenshots**, from `raycast/`:
   ```bash
   npm install
   npm run dev
   ```
   Open Search Logos in Raycast and take at least three with Window Capture (⌘⇧⌥M), ticking Save to Metadata: the whole grid, the search `pho bo`, and the actions (⌘K) of one logo. They are 2000 × 1250 PNG in `raycast/metadata/`, six at most.

## Each release

Add a heading with `{PR_MERGE_DATE}` to `CHANGELOG.md` (not for the first release), then from `raycast/`:

```bash
npm run lint
npm run build
npm run publish
```

`npm run publish` signs in to GitHub and opens a pull request on `raycast/extensions`. The Raycast team reviews it there, and the extension goes to the Store when it is merged. New logos need no release: the list comes from `vnlogos@0` on jsDelivr.
