# Extra logos · Logo bổ sung

61 logos of construction, building-material, architecture, furniture, electronics, computer, electronics-retail and telecom companies in Việt Nam. They are kept here, outside `logos/`, because they are not part of the npm package or the website yet: they have no entry in `data/brands.json` (aliases, statement spellings) and have not been checked against card statements.

61 logo của công ty xây dựng, vật liệu, kiến trúc, nội thất, điện tử, máy tính, chuỗi điện máy và viễn thông. Thư mục này nằm ngoài `logos/` nên chưa vào gói npm và website: các logo chưa có mục trong `data/brands.json` (alias, cách in trên sao kê).

## Files · Tệp

- `logos/<group>/<id>.svg`: the full logo, pure vector, tight viewBox.
- `logos/<group>/<id>-tile.svg`: a 512×512 tile with 30% rounded corners, like the brand tiles.
- `sources.json`: every company (80), its MCCs, where the logo came from, and how it was made.

Every file is plain vector: no scripts, no `<style>`, no embedded images, no live text.

## How they were made · Nguồn

- `source-svg` / `site-inline-svg`: the company's own vector, from Wikimedia Commons, its website or the cover of its official PDF report.
- `redrawn`: the company only publishes PNG, so the logo was redrawn as vector from the official image (Delta, Central, FECON, Licogi, Hưng Thịnh, CC1, An Phong, VTN, MIA, H&P, Điện Máy HC).

19 companies have `"status": "not_found"` and no file: Hòa Bình, Sông Đà, Viglacera, Đồng Tâm, Prime, Nhà Xinh, BAYA, Sunhouse, Kangaroo, Điện Quang, Rạng Đông, MediaMart and 7 architecture studios. They only publish small or complex PNGs, or their sites could not be reached, and no logo was invented for them.

Each logo is a trademark of its owner; see [TRADEMARKS.md](../TRADEMARKS.md).
