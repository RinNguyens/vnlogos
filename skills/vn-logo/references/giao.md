# Bàn giao

## Bộ file (`build.mjs` sinh ra trong `deck/`)

| File | Dùng cho |
|---|---|
| `symbol.svg`, `-dark`, `-mono` | biểu tượng: màu trên nền sáng, màu trên nền tối, một màu theo `currentColor` |
| `wordmark.svg`, `-dark`, `-mono` | chữ đã đổi thành path |
| `lockup-ngang.svg`, `-dark`, `-mono` | biểu tượng bên trái, chữ bên phải: header, biển ngang |
| `lockup-doc.svg`, `-dark`, `-mono` | biểu tượng trên, chữ dưới: biển đứng, ly, túi, bao bì |
| `favicon.svg` | tab trình duyệt; tự đổi theo chế độ sáng tối của máy (file duy nhất có `<style>`) |
| `app-icon.svg`, `app-icon-dark.svg` | icon ứng dụng bo góc |
| `maskable.svg` | icon Android, PWA: tràn nền, hình trong vùng an toàn 80% |
| `favicon-16/32/48.png`, `app-icon-180/512/1024.png`, `maskable-512.png` | khi build với `--png` (cần Chrome) |
| `palette.css` | biến màu sáng, tối cho web |
| `tokens.json` | màu, chất liệu, tương phản đo được, danh sách file |
| `<Id>Logo.tsx` | component React: `variant` (symbol, wordmark, horizontal, vertical), `tone` (color, dark, mono, theme), `size`, `title` |
| `preview.html` | xem cả bộ trên nền sáng, tối và ở cỡ nhỏ |

Chưa có: file `.ico` (dùng `favicon.svg` cộng `favicon-32.png` là đủ cho trình duyệt hiện nay), bản CMYK, bản Pantone. Khách cần in offset thì nói rõ là phải chuyển màu và in thử.

Dùng trong HTML:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/app-icon-180.png">
```

## Trang hướng dẫn ngắn (viết trong câu trả lời hoặc file `HUONG-DAN.md` cạnh deck nếu khách cần)

- **Vùng an toàn**: khoảng trống quanh logo bằng chiều cao của một bộ phận dễ đo (ví dụ chiều cao chữ P của wordmark).
- **Cỡ nhỏ nhất**: symbol 16 px; lockup ngang khi chữ còn cao ít nhất 10 px. Nhỏ hơn thì dùng symbol một mình.
- **Dùng đúng**: bản màu trên `paper`, bản `-dark` trên nền tối, bản `-mono` khi in một màu, khắc, thêu, đóng dấu.
- **Dùng sai** (minh hoạ bằng lời, không cần hình): kéo méo, xoay, đổi màu ngoài bảng, thêm bóng đổ hay viền, đặt trên ảnh rối mà không có nền, tách chữ khỏi hình rồi xếp lại theo kiểu khác.
- **Font và giấy phép**: tên font, giấy phép, nơi tải, lệnh `chu.py` đã chạy.
- **Màu**: mã HEX, RGB của bốn màu ở hai chế độ, và chất liệu của từng màu.

## Giới hạn phải nói rõ

Ghi thẳng, đừng để khách tự hiểu:

- **Không phải kiểm tra nhãn hiệu.** Skill không tra cứu cơ sở dữ liệu nhãn hiệu. Trước khi đăng ký hay in số lượng lớn, khách nên tra cứu tại Cục Sở hữu trí tuệ (ipvietnam.gov.vn) và nhờ luật sư nếu cần.
- **Giấy phép font**: đã kiểm hay chưa. Font OFL dùng trong logo được; font thương mại cần giấy phép của khách.
- **Tên miền, tên mạng xã hội**: chưa kiểm, không đăng ký hộ.
- **Bản in**: màu trên màn hình khác màu in; cần in thử trên đúng chất liệu (giấy kraft, ly nhựa, vải).
- **Văn hoá**: hình dùng vật, công trình, hoa văn địa phương mà chưa có người địa phương xem thì ghi rõ.
- **Bài thử chưa làm**: liệt kê.

## Không làm

- Không đăng, đẩy lên mạng, triển khai, tạo tài khoản, đăng ký tên miền hay nhãn hiệu thay khách.
- Không nói "đã kiểm 16 px" khi chưa nhìn ảnh 16 px; không nói "font được phép dùng" khi chưa đọc giấy phép.
- Không sửa tay file trong `deck/`: sửa master hay manifest rồi build lại.
