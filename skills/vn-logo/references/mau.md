# Màu

Màu đúng là màu kể được nó lấy từ đâu. "Đỏ son của cửa đình", "nâu cà phê rang bơ", "chàm của vải Tày" thì đứng vững; "xanh tím công nghệ" thì là slop.

## Bốn màu trong manifest

| Tên | Vai | Ghi chú |
|---|---|---|
| `paper` | nền chính | màu giấy, gỗ, vải nền; không phải lúc nào cũng trắng |
| `ink` | nét, chữ, khối chính | thường là nâu đen hay chàm đậm, ít khi đen tuyền |
| `brand` | màu nhận diện | màu người ta nhớ; một màu |
| `accent` | màu nhấn | tuỳ chọn; dùng ít |

Mỗi chế độ (`light`, `dark`) có đủ bốn màu. Bản tối không phải đảo màu: `ink` thành màu giấy, `brand` sáng lên một bậc để giữ tương phản trên nền tối, `paper` là nâu đen ấm hay chàm đêm thay vì `#000`.

Ghi chất liệu cho từng màu trong `materials`. Màu nào không kể được chất liệu thì xem lại.

## Bảng chất liệu Việt (điểm xuất phát, đối chiếu ảnh thật trước khi chốt mã màu)

| Chất liệu | Sắc | Gợi ý dùng |
|---|---|---|
| Đỏ son (cửa đình, sơn mài, tranh Đông Hồ) | đỏ cam trầm | đình làng, sơn mài, quà Tết |
| Then (sơn mài đen) | đen nâu bóng | nền sang, sơn mài |
| Điệp (vỏ sò nghiền trên giấy dó) | trắng ngà có ánh | nền tranh Đông Hồ, giấy |
| Vàng hoa hoè | vàng đất ấm | tranh dân gian, trà |
| Chàm (vải nhuộm chàm Tày, H'Mông, Dao) | xanh tím than | thủ công, vải, Tây Bắc |
| Men lam (gốm Chu Đậu, Bát Tràng) | xanh cobalt trên men trắng ngà | gốm, quán ăn Bắc |
| Ngói lưu ly (cung đình Huế) | vàng hoàng lưu ly, xanh lục | Huế, cung đình (vàng dành cho vua, xanh cho nơi khác) |
| Gạch Chăm | đỏ cam gạch nung | miền Trung, Chăm |
| Than tre | đen ấm | nét mực |
| Lá dừa nước, lục bình | xanh lục ngả vàng | miền Tây |
| Đất đỏ bazan | đỏ nâu | Tây Nguyên, cà phê |
| Cà phê rang bơ | nâu đỏ sậm | cà phê |
| Lúa chín, rơm | vàng rơm | nông sản, làng quê |
| Nhôm, gang cũ | xám than ấm | phin, nồi, quán bình dân |

Không có trong bảng thì lấy mẫu từ ảnh thật dưới ánh sáng thường (không ảnh chỉnh màu), lấy vùng giữa sáng và tối của vật, rồi làm tròn thành màu dễ in.

## Sàn tương phản

`build.mjs` đo tỷ lệ tương phản WCAG giữa từng màu và `paper` ở cả hai chế độ; `kiem.mjs` chặn khi dưới sàn:

| Màu trên `paper` | Sàn | Vì sao |
|---|---|---|
| `ink` | 4.5:1 | chữ, nét nhỏ |
| `brand` | 3:1 | hình đồ hoạ lớn |
| `accent` | 3:1 | chỉ tính khi master vẽ bằng accent; nếu không, chỉ là cảnh báo đừng dùng nó cho chữ trên nền này |

Dưới sàn thì sửa màu (đậm hơn ở bản sáng, sáng hơn ở bản tối), không sửa sàn.

## Luật

- 1–2 màu chính, 1 màu nhấn. `symbol.svg` cộng `wordmark.svg` tối đa 4 màu, tốt nhất 3.
- Không gradient trang trí, không bóng đổ, không ánh kim, không glow trong logo chính.
- Logo phải đứng được ở **một màu** (`-mono`): không hình nào chỉ phân biệt nhờ màu. Hai mảng khác màu nằm sát nhau thì ở bản một màu dính thành một: cần khe thở 1,5–3 đơn vị trên lưới 64, hoặc khoét bằng `fill-rule="evenodd"`.
- Khoét lỗ bằng evenodd, không tô màu nền lên trên: tô màu nền thì logo đặt trên ảnh hay nền khác màu sẽ lộ mảng.
- Đỏ, vàng là màu của quốc kỳ: đỏ trên vàng hay sao vàng trên đỏ dễ đọc thành biểu tượng quốc gia. Dùng có chủ ý, không làm chất độn.
- Màu tín ngưỡng (vàng hoàng lưu ly, đỏ ở đền phủ) dùng cho logo thương mại thì cân nhắc và nói với khách.

## Theme

Đổi màu sau này: sửa `palette` trong manifest rồi build lại; mọi file tự theo. Không sửa tay file trong `deck/`. Trong app, `palette.css` cho biến `--<id>-paper`, `--<id>-ink`, `--<id>-brand`, `--<id>-accent`, tự đổi theo `prefers-color-scheme` hoặc `data-theme="dark"`; component React có `tone="theme"` để đọc theo các biến đó.
