# Extra logos · Logo bổ sung

Vector sources for 63 logos of construction, building-material, architecture, furniture, electronics, computer, electronics-retail and telecom companies in Việt Nam, and of the VNPAY e-wallet. The library itself uses the 512 px PNG tiles rendered from these files (`logos/brands/<id>.png`, listed in `data/brands.json`); this folder keeps the full logo and the tile as SVG.

Bản vector gốc của 63 logo công ty xây dựng, vật liệu, kiến trúc, nội thất, điện tử, máy tính, chuỗi điện máy, viễn thông và ví điện tử VNPAY. Thư viện dùng ô PNG 512 px render từ các file này (`logos/brands/<id>.png`, có trong `data/brands.json`); thư mục này giữ logo đầy đủ và ô vuông dạng SVG.

## Files · Tệp

- `logos/<group>/<id>.svg`: the full logo, pure vector, tight viewBox.
- `logos/<group>/<id>-tile.svg`: a 512×512 tile with 30% rounded corners, like the brand tiles.
- `sources.json`: every company (81), its MCCs, where the logo came from, and how it was made.

Every file is plain vector: no scripts, no `<style>`, no embedded images, no live text.

## How they were made · Nguồn

- `source-svg` / `site-inline-svg`: the company's own vector, from Wikimedia Commons, its website or the cover of its official PDF report.
- `redrawn`: the company only publishes PNG, so the logo was redrawn as vector from the official image (Delta, Central, FECON, Licogi, Hưng Thịnh, CC1, An Phong, VTN, MIA, H&P, Điện Máy HC, Điện Quang).
- `logos/ngan-hang/ncb.svg` (`source-svg`): NCB's emblem and white wordmark from the back cover of its 2025 annual report, for a dark ground. The library's `logos/banks/ncb.svg` is the same drawing with the wordmark in NCB's dark blue (#2A3A8E).

18 companies have `"status": "not_found"` and no file: Hòa Bình, Sông Đà, Viglacera, Đồng Tâm, Prime, Nhà Xinh, BAYA, Sunhouse, Kangaroo, Rạng Đông, MediaMart and 7 architecture studios. They only publish small or complex PNGs, or their sites could not be reached, and no logo was invented for them.

Each logo is a trademark of its owner; see [TRADEMARKS.md](../TRADEMARKS.md).

## Traced from the library PNGs · Vector hoá từ PNG của thư viện

The other 102 brand tiles and 19 bank wordmarks in the library only existed as PNG. Their SVGs were vectorised from those PNGs with [vtracer](https://github.com/visioncortex/vtracer) (colour, stacked, spline; the PNG upscaled first), then minified (relative path commands, whole-number coordinates, same-colour neighbours merged: about half the size, at most 0.5% of pixels differ), and are listed in `traced.json`, not `sources.json`, because they follow the PNG rather than an official vector.

102 ô thương hiệu và 19 logo ngân hàng còn lại trong thư viện trước chỉ có PNG. Bản SVG của chúng được vector hoá từ chính các PNG đó bằng vtracer (màu, xếp lớp, đường cong; phóng to PNG trước khi trace), rồi nén path (lệnh tương đối, toạ độ số nguyên, gộp path liền nhau cùng màu: nhẹ khoảng một nửa, lệch tối đa 0,5% điểm ảnh) và được liệt kê trong `traced.json`, không phải `sources.json`, vì chúng bám theo PNG chứ không phải file vector chính thức.

- `logos/<group>/<id>-tile.svg`: brand tiles (shops, food, ride-hailing, e-commerce, entertainment, fuel and travel); only the tile, since the library has no full logo for them.
- `logos/ngan-hang/<id>.svg` and `<id>-mono.svg`: bank wordmarks with a clear ground, the same size as the PNG.
- The 18 `not_found` companies above now have `logos/<group>/<id>-tile.svg` too, listed under `monograms` in `traced.json`: it is the library's letter tile (e.g. "HB"), a placeholder, not the company's logo. Their entries in `sources.json` stay `not_found`.

## Universities, fashion labels and shop chains · Đại học, thời trang, chuỗi cửa hàng (12/2026)

174 more logos, listed in `sources.json` with `"method": "redrawn"`: 111 universities and academies (`logos/dai-hoc/`), 41 Vietnamese fashion and shoe labels (`logos/thoi-trang/`) and 22 shop chains, malls and jewellers (in their shop groups). Each was redrawn by hand as vector from the logo image on the school's or brand's own website or its Wikipedia infobox, checked side by side with that image, with lettering turned into paths. Only exact redraws are here: logos that had to be simplified, seasonal or anniversary versions, logos whose colours had to be guessed from a white-only source, and emblems built on the national emblem or army or police insignia were left out.

Thêm 174 logo vẽ lại (`"method": "redrawn"`): 111 trường đại học, học viện, 41 nhãn thời trang và giày Việt, 22 chuỗi cửa hàng, trung tâm thương mại, trang sức. Mỗi logo được vẽ tay thành vector từ ảnh logo trên website chính thức hoặc infobox Wikipedia, so cạnh nhau với ảnh gốc, chữ đổi thành path. Chỉ những bản vẽ đúng nguyên mẫu được đưa vào; bản phải giản lược, logo kỷ niệm, logo phải đoán màu vì nguồn chỉ có bản trắng, và huy hiệu có quốc huy, quân hiệu, công an hiệu thì không đưa vào.
