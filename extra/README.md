# Extra logos · Logo bổ sung

Vector sources of the brand tiles in `logos/brands/`, of some bank wordmarks and of the tech logos added with them. The library itself uses the 512 px PNG tiles rendered from these files (`logos/brands/<id>.png`, listed in `data/brands.json`); this folder keeps the full logo and the tile as SVG. The sections below follow the order the logos were added in.

Bản vector gốc của các ô thương hiệu trong `logos/brands/`, một số logo chữ của ngân hàng và các logo công nghệ thêm cùng đợt. Thư viện dùng ô PNG 512 px render từ các file này (`logos/brands/<id>.png`, có trong `data/brands.json`); thư mục này giữ logo đầy đủ và ô vuông dạng SVG. Các phần bên dưới xếp theo thứ tự logo được thêm vào.

## Files · Tệp

- `logos/<group>/<id>.svg`: the full logo, pure vector, tight viewBox.
- `wordmarks.json`: the full logos that do not ship as a brand's wordmark (`logos/brands/<id>-wordmark.svg`), and why. The others are copied there by `scripts/brand-wordmarks.mjs`. · Các logo đầy đủ không phát hành thành logo chữ, kèm lý do; số còn lại do `scripts/brand-wordmarks.mjs` chép sang.
- `logos/<group>/<id>-tile.svg`: a 512×512 tile with 30% rounded corners, like the brand tiles.
- `sources.json`: each logo that was drawn or collected for this folder, its MCCs, where the logo came from, and how it was made.

Every file is plain vector: no scripts, no `<style>`, no embedded images, no live text.

## How they were made · Nguồn

- `source-svg` / `site-inline-svg`: the company's own vector, from Wikimedia Commons, its website or the cover of its official PDF report.
- `redrawn`: the company only publishes PNG, so the logo was redrawn as vector from the official image (in the first batch: Delta, Central, FECON, Licogi, Hưng Thịnh, CC1, An Phong, VTN, MIA, H&P, Điện Máy HC, Điện Quang).
- `logos/ngan-hang/ncb.svg` (`source-svg`): NCB's emblem and white wordmark from the back cover of its 2025 annual report, for a dark ground. The library's `logos/banks/ncb.svg` is the same drawing with the wordmark in NCB's dark blue (#2A3A8E).

Entries with `"status": "not_found"` have no official vector. Most keep a PNG tile from the App Store icon or the brand's site, as their notes say. Six show only a letter tile: Sông Đà, Viglacera, Prime and the architecture studios 1+1>2, Hồ Khuê and Sanuki Daisuke. They only publish small or complex PNGs, or their sites could not be reached, and no logo was invented for them.

Each logo is a trademark of its owner; see [TRADEMARKS.md](../TRADEMARKS.md).

## Traced from the library PNGs · Vector hoá từ PNG của thư viện

The other 101 brand tiles and 19 bank wordmarks in the library only existed as PNG. Their SVGs were vectorised from those PNGs with [vtracer](https://github.com/visioncortex/vtracer) (colour, stacked, spline; the PNG upscaled first), then minified (relative path commands, whole-number coordinates, same-colour neighbours merged: about half the size, at most 0.5% of pixels differ), and are listed in `traced.json`, not `sources.json`, because they follow the PNG rather than an official vector.

101 ô thương hiệu và 19 logo ngân hàng còn lại trong thư viện trước chỉ có PNG. Bản SVG của chúng được vector hoá từ chính các PNG đó bằng vtracer (màu, xếp lớp, đường cong; phóng to PNG trước khi trace), rồi nén path (lệnh tương đối, toạ độ số nguyên, gộp path liền nhau cùng màu: nhẹ khoảng một nửa, lệch tối đa 0,5% điểm ảnh) và được liệt kê trong `traced.json`, không phải `sources.json`, vì chúng bám theo PNG chứ không phải file vector chính thức.

- `logos/<group>/<id>-tile.svg`: brand tiles (shops, food, ride-hailing, e-commerce, entertainment, fuel and travel); only the tile, since the library has no full logo for them.
- 8 of them were added in 12/2026, traced the same way from tiles that had no SVG yet: Metfone, Mộc Châu Milk, CONINCO, NET, Got It, VinBus, VinWonders and Vietfuel API.
- `logos/ngan-hang/<id>.svg` and `<id>-mono.svg`: bank wordmarks with a clear ground, the same size as the PNG.
- The 6 `not_found` companies above have `logos/<group>/<id>-tile.svg` too, listed under `monograms` in `traced.json`: it is the library's letter tile (e.g. "HB"), a placeholder, not the company's logo. Their entries in `sources.json` stay `not_found`.

## Universities, fashion labels and shop chains · Đại học, thời trang, chuỗi cửa hàng (12/2026)

174 more logos, listed in `sources.json` with `"method": "redrawn"`: 111 universities and academies (`logos/dai-hoc/`), 41 Vietnamese fashion and shoe labels (`logos/thoi-trang/`) and 22 shop chains, malls and jewellers (in their shop groups). Each was redrawn by hand as vector from the logo image on the school's or brand's own website or its Wikipedia infobox, checked side by side with that image, with lettering turned into paths. Only exact redraws are here: logos that had to be simplified, seasonal or anniversary versions, logos whose colours had to be guessed from a white-only source, and emblems built on the national emblem or army or police insignia were left out.

Thêm 174 logo vẽ lại (`"method": "redrawn"`): 111 trường đại học, học viện, 41 nhãn thời trang và giày Việt, 22 chuỗi cửa hàng, trung tâm thương mại, trang sức. Mỗi logo được vẽ tay thành vector từ ảnh logo trên website chính thức hoặc infobox Wikipedia, so cạnh nhau với ảnh gốc, chữ đổi thành path. Chỉ những bản vẽ đúng nguyên mẫu được đưa vào; bản phải giản lược, logo kỷ niệm, logo phải đoán màu vì nguồn chỉ có bản trắng, và huy hiệu có quốc huy, quân hiệu, công an hiệu thì không đưa vào.

For 16 universities whose logo is a seal beside a long name (FTU, VNU-UET, VNU-UMP, PTIT, HCMUE, VKU…), the tile shows the seal alone since 12/2026: the name was unreadable at tile size. The full logo file keeps the whole lockup.

16 trường có logo là con dấu đứng cạnh tên dài (FTU, VNU-UET, VNU-UMP, PTIT, HCMUE, VKU…) thì ô vuông chỉ còn con dấu từ 12/2026, vì dòng tên quá nhỏ ở cỡ ô; file logo đầy đủ vẫn giữ nguyên cả tên.

## Vietnamese companies · Doanh nghiệp Việt Nam (12/2026)

139 more logos, `"method": "redrawn"`: airlines, conglomerates, real estate, energy and industry, food and drink makers, health, insurance, securities and consumer finance, e-wallets, telecom, software, media, delivery, transport, cars and motorbikes, travel and education (in their groups, new ones `tap-doan/`, `bat-dong-san/`, `nang-luong-cong-nghiep/`, `thuc-pham-do-uong/`, `hang-tieu-dung/`, `y-te/`, `bao-chi/`, `giao-duc/`, `di-lai/`). Each was redrawn by hand as vector from the logo on the company's own website (its header, press page or App Store icon) or Wikimedia Commons, checked side by side with that image, with lettering turned into paths. As before, simplified drawings, anniversary or seasonal versions, white-only logos whose colours would have to be guessed, sub-brands shown under the parent's logo, and emblems built on state insignia were left out.

Thêm 139 logo doanh nghiệp vẽ lại (`"method": "redrawn"`): hàng không, tập đoàn, bất động sản, năng lượng và công nghiệp, thực phẩm và đồ uống, y tế, bảo hiểm, chứng khoán và tài chính tiêu dùng, ví điện tử, viễn thông, phần mềm, báo chí, giao hàng, xe khách và đường sắt, ô tô xe máy, du lịch, giáo dục. Mỗi logo được vẽ tay thành vector từ logo trên website chính thức của công ty hoặc Wikimedia Commons, so cạnh nhau với ảnh gốc, chữ đổi thành path. Bản giản lược, logo kỷ niệm hay theo mùa, logo chỉ có bản trắng, nhãn con mang logo công ty mẹ và huy hiệu nhà nước không đưa vào.

## International brands · Thương hiệu quốc tế, đợt 1 (12/2026)

59 more logos of brands people in Việt Nam buy every day: 17 sports and fashion labels (Nike, Adidas, Zara, H&M…, in `thoi-trang/`, Pandora in `trang-suc/`), 7 drinks and snacks (`thuc-pham-do-uong/`), 17 car, motorbike and tyre makers (`o-to-xe-may/`), 17 phone, audio and camera brands (`dien-tu/`) and FPT Play (`giai-tri/`). The list came from comparing the library with thesvg.org's registry; no file was taken from there. 58 are `"method": "source-svg"`: the logo file on Wikimedia Commons named by the brand's Wikidata entry (BMW's flat 2020 roundel, Subaru's flat wordmark), cleaned with SVGO, ids prefixed, viewBox fitted, shapes and colours unchanged. FPT Play is `"redrawn"`: traced from the 2048 px Commons PNG. Bảo Việt and Novaland stay out: only small images of them exist, and their shaded emblems can't be redrawn exactly. The tiles are white, except Razer's (its green wordmark on black).

Thêm 59 logo thương hiệu quốc tế người Việt dùng hằng ngày: 17 nhãn thời trang và thể thao, 7 đồ uống và bánh kẹo, 17 hãng ô tô, xe máy, lốp xe, 17 hãng điện thoại, âm thanh, máy ảnh, và FPT Play. Danh sách lấy từ việc so thư viện với registry của thesvg.org, không lấy file nào từ đó. 58 logo là `source-svg`: file logo trên Wikimedia Commons mà mục Wikidata của hãng trỏ tới, làm sạch bằng SVGO, giữ nguyên hình và màu. FPT Play là `redrawn`, dò từ PNG 2048 px trên Commons. Bảo Việt và Novaland chưa đưa vào vì chỉ có ảnh nhỏ, biểu tượng có đổ bóng không vẽ lại chính xác được.

## International brands · Thương hiệu quốc tế, đợt 2 (12/2026)

46 more: 19 airlines, travel sites and hotel groups (`di-lai/`), 12 streaming, music and game brands (`giai-tri/`), 10 shops and marketplaces (Amazon, Temu, IKEA, Walmart, Sephora…, in their shop groups) and 5 chat and dating apps (`mang-xa-hoi/`). All are `"method": "source-svg"`, cleaned as in đợt 1. Most are the Commons file the brand's Wikidata entry names. Where that file is only part of the logo or only a bitmap, the full logo was taken from the brand's own site (Japan Airlines' Tsurumaru crane from jal.com, Garena from garena.vn, Minecraft from minecraft.net) or from the English Wikipedia infobox (Singapore Airlines with its bird, Accor). Walmart is the wordmark with the spark, as walmart.com shows it.

Thêm 46 logo: 19 hãng bay, trang du lịch và tập đoàn khách sạn, 12 thương hiệu phim, nhạc và game, 10 cửa hàng và sàn thương mại, 5 ứng dụng nhắn tin và hẹn hò. Tất cả là `source-svg`, làm sạch như đợt 1. Phần lớn là file Commons mà mục Wikidata của hãng trỏ tới; khi file đó chỉ là một phần logo hoặc chỉ là ảnh bitmap, logo đầy đủ lấy từ website của chính hãng (Japan Airlines, Garena, Minecraft) hoặc infobox Wikipedia tiếng Anh (Singapore Airlines, Accor).

## Consumer, insurance and securities, round 2 · Hàng tiêu dùng, bảo hiểm, chứng khoán, vòng 2 (12/2026)

7 more of the logos the first round had no source for. Unilever, Generali, Sun Life and VSDC are `"method": "source-svg"`: the SVG on the brand's own site, cleaned with SVGO. Manulife is `source-svg` too: manulife.com.vn draws its logo from its icon font, so the logo is the wordmark glyph and the tile the M glyph on Manulife green, as the site's navigation shows it. KIDO and Kinh Đô are `"redrawn"`: traced with potrace from the large PNGs on kdc.vn and mondelezinternational.com, under 1% of pixels off. Still waiting: MIC and KBSV (shapes traced, but the colours on a light ground come from an app icon), and Bảo Việt, Suntory PepsiCo, Vinacafé Biên Hòa and Vissan, which have nothing larger than 120–300 px, not even in their annual reports.

Thêm 7 logo mà vòng đầu chưa có nguồn. Unilever, Generali, Sun Life, VSDC và Manulife là `source-svg` lấy từ website chính hãng (Manulife lấy đúng glyph trong icon font của manulife.com.vn). KIDO và Kinh Đô là `redrawn`, dò từ PNG lớn trên kdc.vn và mondelezinternational.com, lệch dưới 1% điểm ảnh. Còn chờ: MIC, KBSV (màu trên nền sáng lấy từ icon app) và Bảo Việt, Suntory PepsiCo, Vinacafé Biên Hòa, Vissan (chỉ có ảnh 120–300 px, cả trong báo cáo thường niên).

## Ecosystems and better drawings · Hệ sinh thái và logo vẽ lại cho nét (12/2026)

40 more logos, the companies missing from the ecosystems at vnlogos.com/groups/: the Vingroup, FPT, Viettel (with its networks abroad), VNPT, Thế Giới Di Động and VNG families, CHIN-SU, Mộc Châu Milk, and the parents or siblings of international brands already here (Lotte, Central Retail, Sea, Alibaba, ByteDance, Tencent, Disney, Booking Holdings). Marvel is `marvel-entertainment`, since `marvel` is the design tool.

31 tiles the library already had were redone from an official source. 12 of them were letter tiles, now the real logo: Hòa Bình, Đồng Tâm, a21studĩo, KIENTRUC O, T3, Tropical Space, Nhà Xinh, BAYA, Sunhouse, Kangaroo, Rạng Đông and MediaMart. The others were blurred or small. Vectors are `"source-svg"` (Commons or the brand's own site) or `"redrawn"` (traced with potrace from a large official image, one flat layer per colour). Metfone, Mộc Châu Milk, VinWonders, VinBus, VinFast, Al Fresco's and FPT Shop have shading or detail that flat colours can't match, so they stay PNG, from the App Store icon or the brand's site.

Thêm 40 logo còn thiếu của các hệ sinh thái và làm lại 31 ô cũ từ nguồn chính thức, trong đó 12 ô trước chỉ là chữ cái nay có logo thật. File vector là `source-svg` hoặc `redrawn` (dò bằng potrace từ ảnh chính thức cỡ lớn). Bảy logo có đổ bóng hoặc chi tiết mà màu phẳng không vẽ đúng được thì giữ PNG.

## Everyday apps · Ứng dụng quen thuộc (12/2026)

7 more brands and 31 tech logos, picked by comparing the library with thesvg.org's list; no file was taken from there. The brands are travel, delivery and shopping apps: Tripadvisor, trivago, Uber Eats, Gojek, Tokopedia and Bukalapak are `"source-svg"` from Commons, and foodpanda is the App Store icon, since its site refuses automated visits. Of the tech logos (`logos/tech/`), most are the Commons file the brand's Wikidata entry names; Canva, Google TV, Gemini Notebook (NotebookLM until 2026), Indeed, MediaFire, WeTransfer and µTorrent come from the brand's own site, and Microsoft 365 (Office until 2022) from Microsoft's icon CDN. AnyDesk, Grammarly, MediaFire, MEGA and TeamViewer are the symbol of the logo without the name beside it, which can't be read at icon size. iMessage stays out: only a bitmap of Apple's current icon was found.

Thêm 7 thương hiệu và 31 logo công nghệ, chọn từ việc so thư viện với danh sách của thesvg.org, không lấy file nào từ đó. Tripadvisor, trivago, Uber Eats, Gojek, Tokopedia, Bukalapak là `source-svg` từ Commons; foodpanda lấy icon App Store. Logo công nghệ phần lớn là file Commons mà mục Wikidata của hãng trỏ tới; Canva, Google TV, Gemini Notebook (tên cũ NotebookLM), Indeed, MediaFire, WeTransfer, µTorrent lấy từ website chính hãng, Microsoft 365 (tên cũ Office) từ CDN biểu tượng của Microsoft. AnyDesk, Grammarly, MediaFire, MEGA, TeamViewer chỉ giữ biểu tượng, bỏ dòng tên vì không đọc được ở cỡ icon. iMessage chưa đưa vào vì chỉ tìm được ảnh bitmap của icon hiện tại.

## World brands and tools · Thương hiệu và công cụ thế giới (12/2026)

174 more brands and 127 tech logos, the rest of the list picked by comparing the library with thesvg.org's; again no file was taken from there. 160 brands have their vector: 130 are `"source-svg"` from the brand's Commons file, and 30 are `"source-svg"` or `"site-inline-svg"` from the brand's own site. Five stay PNG tiles (`not_found`, with the Commons page in the notes): Škoda, Carlsberg and Kingston are only PNG on Commons, Payoneer's SVG holds a bitmap, and Commons answers 404 for Premier League's original. Nine are App Store icons (Bentley, bilibili, Xiaohongshu, QQ, Sina Weibo, PUBG Mobile, Lion Air, China Eastern, Carrefour). The tech logos come from the product's own site or its official GitHub repository. Honeywell is Honeywell Technologies and Freepik is Magnific since 2026.

Left out, with no vector fit to use from an official place: Open WebUI and dbdiagram (a bitmap inside the SVG), Micron and MQTT (white versions only), and Giphy, Bybit, OKX, MEXC, Upbit, Bitstamp, Blockchain.com, Runway, RunPod, Krea, Trae, Doubao, Baidu, Character.AI, PaddlePaddle, LLVM, XGBoost, Plotly, SQLAlchemy, Celery, SQL Server, DBeaver, pgAdmin, Auth.js, PuTTY, FileZilla, ServiceNow, Autodesk, AutoCAD, Krita, CorelDRAW, DaVinci Resolve, Icons8, ArtStation, Picsart, Filmora, Sketchfab, Internet Explorer, Tumblr, Quora, Imgur, IMDb, Shazam, Snapdragon, Broadcom, SK hynix, LINE Pay and Samsung Pay. Many of these have an SVG on Commons that can be downloaded by hand.

Thêm 174 thương hiệu và 127 logo công nghệ, phần còn lại của danh sách chọn từ việc so thư viện với thesvg.org, vẫn không lấy file nào từ đó. 160 thương hiệu có bản vector: 130 lấy từ file Commons, 30 lấy từ website chính hãng. Năm thương hiệu chỉ có ô PNG (ghi `not_found` kèm trang Commons): Škoda, Carlsberg, Kingston chỉ có PNG trên Commons, SVG của Payoneer chứa ảnh bitmap bên trong, còn file gốc của Premier League thì Commons báo 404. 9 thương hiệu dùng icon App Store. Logo công nghệ lấy từ website sản phẩm hoặc repo GitHub chính thức. Honeywell nay là Honeywell Technologies, Freepik nay là Magnific (từ 2026). Các logo chưa đưa vào nằm trong danh sách tiếng Anh ở trên.

Still waiting: Sông Đà (only a 64 px image), Viglacera (its site only shows the 50th-anniversary logo), Prime, 1+1>2, Hồ Khuê and Sanuki Daisuke (no site to take it from).

## Bộ Công Thương and its e-commerce badges · Bộ Công Thương và hai huy hiệu thương mại điện tử (12/2026)

3 more, `"method": "redrawn"`, in `co-quan-nha-nuoc/`: the ministry's logo from moit.gov.vn (the emblem is the public-domain vector on Wikimedia Commons), and the current "Đã thông báo" and "Đã đăng ký" badges from online.gov.vn, which only publishes them as 230 px PNGs. The badges confirm a filing: see [TRADEMARKS.md](../TRADEMARKS.md) before showing one.

Thêm 3 logo vẽ lại trong `co-quan-nha-nuoc/`: logo của Bộ trên moit.gov.vn (Quốc huy lấy bản vector phạm vi công cộng trên Wikimedia Commons), và hai huy hiệu "Đã thông báo", "Đã đăng ký" bản hiện hành của online.gov.vn, nơi chỉ công bố PNG 230 px. Huy hiệu là dấu xác nhận hồ sơ: đọc [TRADEMARKS.md](../TRADEMARKS.md) trước khi gắn.
