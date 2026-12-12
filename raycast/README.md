# vnlogos for Raycast

Search the [vnlogos](https://vnlogos.com) catalog from Raycast: logos of Vietnamese banks, everyday brands and famous dishes, line icons of places and culture in every province, and logos of programming languages, frameworks and dev tools.

## Search Logos

A grid of every logo and icon. Type a name or an id, with or without Vietnamese accents (`pho bo`, `vcb`, `khue van cac`), and narrow it with the dropdown: Banks, Brands, Dishes, Line Icons or Tech.

On any item:

| Action | Shortcut |
| --- | --- |
| Copy SVG (brand tiles are PNG: Copy Image) | ↵ |
| Paste SVG into the frontmost app | ⌘ ↵ |
| Copy CDN URL | ⌘ ⇧ , |
| Copy React snippet (`BankLogo`, `BrandTile`, `DishLogo`, `LineIcon`, `TechLogo` from `vnlogos/react`) | ⌘ ⇧ R |
| Copy brand color, when the data has one | ⌘ ⇧ B |
| Open its page on vnlogos.com | ⌘ O |
| Copy ID | ⌘ ⇧ . |

Dishes, banks and tech logos with a seal, one-color or dark version list it under Other Versions.

## Data

The extension bundles no logos. It loads `dist/meta.json` from the `vnlogos` npm package on jsDelivr (`https://cdn.jsdelivr.net/npm/vnlogos@0/dist/meta.json`) and caches it, so new logos show up as soon as a release is out. Files and copied URLs are pinned to the release the data came from.

## License

The extension is MIT. Bank, brand and tech logos are trademarks of their owners; see [TRADEMARKS.md](https://github.com/RinNguyens/vnlogos/blob/main/TRADEMARKS.md).
