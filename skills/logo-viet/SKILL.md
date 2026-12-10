---
name: logo-viet
description: Thiết kế logo gốc cho một quán, thương hiệu, làng nghề, homestay, sự kiện hay sản phẩm Việt Nam từ câu chuyện thật của họ, với chữ tiếng Việt có dấu đổi thành path đúng font, rồi dựng cả bộ nhận diện từ một manifest — symbol, wordmark, lockup ngang và dọc, bản tối, bản một màu, favicon, app icon, maskable, palette.css, tokens.json, component React và trang xem trước — kèm script kiểm. Designs an original logo for a Vietnamese business from its real story, with correct Vietnamese diacritics, and builds the full identity deck. Dùng khi người dùng nói "làm logo cho quán phở", "thiết kế logo", "logo cho homestay ở Hội An", "wordmark tiếng Việt", "favicon", "app icon", "bộ nhận diện", "đổi màu logo", "logo này nhìn có ổn không", "design a logo for my Vietnamese café". Không vẽ lại, chép hay "làm giống" logo của thương hiệu có thật (lấy logo thật bằng skill vnlogos).
---

# Logo Việt

Một logo tốt kể một câu chuyện cụ thể bằng một hình đơn giản, và vẫn sống khi chỉ còn 16 px, một màu, khắc trên gỗ hay in trên túi giấy kraft. Logo Việt hay hỏng ở hai chỗ: hình là "dấu Việt" dán lên (nón lá, hoa sen, rồng, tre) mà không có câu chuyện, và chữ có dấu bị lệch kiểu hay sai chính tả. Skill này chữa cả hai, rồi dựng bộ file từ hai bản vẽ gốc để không ai phải sửa tay hai mươi file.

## Hợp đồng

- **Hai bản gốc, một manifest.** Người vẽ chỉ vẽ `symbol.svg` và `wordmark.svg` (wordmark sinh từ font bằng `scripts/chu.py`), và viết `logo.json`. Mọi thứ khác do `scripts/build.mjs` sinh ra.
- **Không sửa tay file sinh ra.** Muốn đổi thì sửa bản gốc hay manifest rồi build lại.
- **Kiểm bằng máy rồi bằng mắt.** `scripts/kiem.mjs` phải sạch lỗi; rồi các bài thử trong `references/kiem-thu.md`.
- Script chỉ cần Node 18+ (và Python 3 có fontTools cho `chu.py`, Chrome cho `--png`). Không cài gói npm.

## Chọn chế độ

Câu đầu của câu trả lời nói chế độ đang dùng.

| Chế độ | Khi nào | Làm gì |
|---|---|---|
| **Thiết kế** (mặc định) | "làm logo cho…" | toàn bộ quy trình, chọn hướng tốt nhất rồi dựng bộ |
| **Duyệt** | khách muốn chọn, logo quan trọng, hay người dùng nói "cho xem vài hướng" | dừng sau bước 3 với ba hướng, chờ chọn |
| **Phê bình** | "logo này ổn không" | không vẽ; chấm theo bảng điểm trong `kiem-thu.md`, nêu ba lỗi nặng nhất và cách sửa |
| **Vẽ lại** | logo cũ của chính khách cần làm mới | giữ cái đáng giữ (màu, câu chuyện), nói rõ bỏ gì và vì sao |
| **Bộ file** | đã có symbol và wordmark sạch | viết manifest, build, kiểm |
| **Đổi màu** | "đổi màu logo", thêm bản tối | sửa `palette` trong manifest, build lại, kiểm tương phản |

## Quy trình

### 0. Lấy dữ kiện

Tên (đúng dấu), ngành, nơi, khách, câu chuyện, chỗ logo sẽ sống, cỡ nhỏ nhất, tài sản sẵn có, ràng buộc. Hỏi tối đa năm câu theo `references/phong-van.md`; không có câu trả lời thì tự giả định, nói rõ, và đi tiếp.

### 1. Brief

Viết brief theo khuôn trong `references/phong-van.md`. Đây là ghi chú làm việc, không phải sản phẩm giao.

### 2. Ngành và sáo mòn

Tìm logo cùng ngành (nếu có công cụ tìm kiếm) và liệt kê sáo mòn cần tránh; không tìm được thì nói thế và dùng bảng trong `phong-van.md`. Hình dùng vật, công trình, hoa văn địa phương thì điền dã như vẽ icon: ít nhất ba ảnh thật, dấu nhận diện, bẫy (skill `ve-viet`).

### 3. Ý tưởng → ba hướng → một

Viết 8–12 ý một câu, gạch sáo mòn, gom thành **ba hướng thật sự khác nhau** (biểu tượng hình, chữ lồng hình hay không gian âm, wordmark thuần hay huy hiệu), chọn một kèm một câu lý do. Chọn lối tinh giản theo `references/phong-cach.md` và **cỡ nhỏ nhất**: không gian âm, ấn triện, nét cọ chết dưới 48 px, nên cần thêm một bản đơn giản cho favicon.

Ở chế độ Duyệt: dừng ở đây, đưa ba hướng (SVG nháp đen trắng, mỗi hướng một câu chuyện và một mockup nhỏ như favicon, biển hiệu), chờ chọn.

### 4. Vẽ hai bản gốc

**Symbol** (`symbol.svg`), vẽ tay:

- `viewBox="0 0 64 64"` (hay lưới vuông khác), dựng trên lưới và hình học đơn giản; một bán kính bo, một độ dày, khoảng hở lặp lại.
- Chỉ các hình phẳng có fill: `path`, `rect`, `circle`, `ellipse`, `polygon`. Không `<g>`, `<use>`, `transform`, `stroke` (đổi nét thành mảng), `<text>`, `<image>`, `filter`, gradient.
- Mỗi hình gắn `data-tone="ink"`, `"brand"` hay `"accent"`. Không có tone `paper`: khoét lỗ bằng `fill-rule="evenodd"`, không tô màu nền lên trên.
- Hai mảng khác màu nằm sát nhau cần khe 1,5–3 đơn vị, để bản một màu không dính thành cục.
- Toạ độ tối đa 2 chữ số thập phân; path dài hàng trăm lệnh là dấu hiệu trace hay AI sinh: vẽ lại.

**Wordmark** (`wordmark.svg`): chọn font và kiểm đủ chữ Việt, rồi đổi chữ thành path, theo `references/chu-viet.md`:

```bash
python3 <skill>/scripts/chu.py --font Font.ttf --check
python3 <skill>/scripts/chu.py --font Font.ttf --text "Phin Sớm" --tracking 0 --kern "Ph:-10" --out wordmark.svg
```

`<skill>` là thư mục chứa file này.

### 5. Manifest và build

```json
{
  "id": "phin-som",
  "name": "Phin Sớm",
  "story": "một câu, có thật",
  "symbol": "symbol.svg",
  "wordmark": "wordmark.svg",
  "palette": {
    "light": { "paper": "#F4ECDF", "ink": "#2B211B", "brand": "#8A4521", "accent": "#C98A2E" },
    "dark":  { "paper": "#1B1511", "ink": "#EFE4D2", "brand": "#D98B55", "accent": "#E2A94B" }
  },
  "materials": { "paper": "…", "ink": "…", "brand": "…", "accent": "…" },
  "lockup": { "gap": 0.28, "wordHeight": 0.4 },
  "app": { "bg": "paper", "padding": 0.16, "radius": 0.225 },
  "out": "deck"
}
```

Màu lấy từ chất liệu thật và phải qua sàn tương phản (`references/mau.md`). `lockup.gap` và `lockup.wordHeight` tính theo chiều cao symbol.

```bash
node <skill>/scripts/build.mjs logo.json --png
node <skill>/scripts/kiem.mjs logo.json
```

Ví dụ chạy được: `assets/vi-du/` (một quán cà phê phin bịa ra để minh hoạ: phin nhôm nhìn ngang trên ly cà phê sữa đá, lớp sữa đặc là khoảng khoét).

### 6. Thử và sửa

Mở `deck/preview.html` trong trình duyệt và **nhìn**. Làm các bài trong `references/kiem-thu.md`, ít nhất hai vòng: ghi ba lỗi nặng nhất, sửa bản gốc, build lại, kiểm lại. `kiem.mjs` phải 0 lỗi; mỗi cảnh báo còn lại phải có lý do.

### 7. Giao

Theo `references/giao.md`: bộ file, cách dùng, và **giới hạn** (nhãn hiệu, giấy phép font, bản in, văn hoá, bài thử chưa làm).

## Luật cứng

- Không chép, trace, lật, hay "làm giống" logo của thương hiệu có thật, và không ngụ ý liên kết với họ. Logo thật lấy từ nguồn chính thức (skill `vnlogos`).
- Không sinh logo bằng mô hình tạo ảnh hay công cụ vector AI. Ảnh AI chỉ được làm bảng cảm hứng; bản gốc vẽ tay.
- Không `<text>`, raster, `foreignObject`, `filter`, gradient trang trí, bóng đổ, glow trong file logo.
- Không chữ Hán, Nôm, Chăm, Khmer khi chưa có người đọc kiểm tra. Không quốc huy, biểu trưng cơ quan nhà nước, biểu trưng UNESCO. Cờ đỏ sao vàng không làm chất độn.
- Không dùng nón lá, hoa sen, rồng, tre, trống đồng làm "dấu Việt" khi chúng không thuộc câu chuyện của khách. Rồng, phượng phải theo một triều cụ thể; hoạ tiết dân tộc phải đúng dân tộc.
- Không nói đã kiểm nhãn hiệu, giấy phép font hay một bài thử chưa làm.
- Không đăng, đẩy lên mạng, triển khai, tạo tài khoản, đăng ký tên miền hay nhãn hiệu thay khách.
- Không sửa tay file trong `deck/`.

## Chọn tài liệu

| Việc | Đọc |
|---|---|
| Hỏi khách, brief, sáo mòn theo ngành, từ câu chuyện tới hình | `references/phong-van.md` |
| Sáu lối tinh giản (nét đơn, hình học, không gian âm, mảng đặc phân lớp, huy hiệu ấn triện, nét cọ khắc gỗ), bẫy Nhật và Trung | `references/phong-cach.md` |
| Font, dấu, đổi chữ thành path, chính tả tên riêng | `references/chu-viet.md` |
| Bảng màu chất liệu Việt, sàn tương phản, bản tối, theme | `references/mau.md` |
| Mười lăm bài thử, bảng điểm, cách ghi kết quả | `references/kiem-thu.md` |
| Bộ file, trang hướng dẫn, giới hạn | `references/giao.md` |
| Điền dã, ảnh thật, hình dễ đọc nhầm | skill `ve-viet` |
| Cho logo chuyển động (vẽ dần, hiện ra) | skill `net-dong` |

## Trước khi xong

- [ ] Brief có câu chuyện thật; ba hướng thật sự khác nhau đã được cân nhắc.
- [ ] Wordmark: font đủ 178 chữ Việt, tên đúng dấu, đúng hoa thường, đã nhìn ở cỡ nhỏ.
- [ ] `kiem.mjs`: 0 lỗi; cảnh báo còn lại có lý do.
- [ ] Đã mở `preview.html` và nhìn symbol ở 16 px, bản tối, bản một màu.
- [ ] Ít nhất hai vòng bài thử; đã tìm ảnh ngược.
- [ ] Mỗi màu có chất liệu; tương phản đạt sàn ở cả hai chế độ.
- [ ] Giới hạn đã ghi.

## Báo cáo

Theo thứ tự, không dán mã SVG vào câu trả lời:

1. **Chế độ và ý tưởng**: một câu nói logo kể chuyện gì.
2. **File**: thư mục deck, các file đáng chú ý (symbol, lockup, favicon, component).
3. **Màu**: tên bảng màu, chất liệu, tỷ lệ tương phản thấp nhất, ghi chú bản tối.
4. **Chữ**: font, giấy phép, lệnh `chu.py` đã chạy.
5. **Đã thử**: bài nào, cỡ nào, ảnh nào đã nhìn, kết quả `kiem.mjs`; bài nào chưa làm.
6. **Giới hạn** và **bước tiếp theo** (ví dụ: tra nhãn hiệu, in thử trên ly giấy).
