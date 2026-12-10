---
name: vn-motion
description: Cho line icon và icon Việt chuyển động bằng SVG + CSS thuần, không script, không thư viện, chuyển động như vật thật — nét được vẽ dần, icon hiện ra, đèn lồng đung đưa quanh móc, chuông chùa rung khi bị đánh, khói nhang mọc từ đầu nén rồi tan — tự theo màu chữ, sáng tối, và đứng yên đầy đủ khi người dùng bật giảm chuyển động. Animates Vietnamese line icons with pure SVG + CSS (draw-on, appear, swing, strike tremor, smoke), physically plausible, reduced-motion safe, no runtime. Dùng khi người dùng nói "cho icon này động", "icon vẽ dần", "đèn lồng đung đưa", "khói bay lên", "chuông rung khi có thông báo", "animated icon", "loading icon kiểu Việt", hay muốn line icon vnlogos có chuyển động. Không dùng cho chuyển cảnh giao diện (modal, drawer, trang), video, hay Lottie trừ khi người dùng yêu cầu.
---

# Nét động

Một icon động tốt là icon tĩnh tốt cộng một chuyển động **đúng với vật**: đèn lồng đung đưa quanh móc rồi dừng, chuông chùa rung tại chỗ chứ không lắc, khói nhang mọc thẳng từ đầu nén rồi mới uốn và tan. Chuyển động sai vật lý đọc ra ngay, như một con vật bước sai chân.

Đầu ra là một file SVG có `<style>` bên trong: không script, không SMIL, không thư viện, không bước build, theo `currentColor`, và **tư thế gốc là tư thế cuối**, nên khi tắt chuyển động người xem vẫn thấy đủ hình.

## Luật không đổi

1. **Không runtime.** Không `<script>`, SMIL (`<animate>`), Lottie player, thư viện animation, font, ảnh, link ngoài, `@import`, `data:` URI.
2. **Tư thế gốc là tư thế cuối.** Khung đầu không được trống vì lỗi; không có CSS animation hay bật giảm chuyển động thì icon vẫn đầy đủ.
3. **Luôn có khối `prefers-reduced-motion`.** Không bao giờ xoá.
4. **Chỉ động thuộc tính rẻ**: `transform`, `opacity`, `stroke-dashoffset`, `stroke-dasharray`. Không động hình dạng, kích thước, màu, độ dày nét.
5. **Không màu cứng.** Line icon theo `currentColor`.
6. **Chuyển động đúng vật.** Điểm xoay ở móc hay gốc, không ở tâm hình; tắt dần; nhiều vật thì lệch nhịp (`references/chuyen-dong-that.md`).
7. **Chuyển động không là tín hiệu duy nhất.** Thông báo, thành công, lỗi phải có chữ hay trạng thái đi kèm; chuyển động chỉ làm rõ thêm.
8. **Không sửa icon gốc trong bộ.** Cần tách phần tử hay đảo chiều path thì làm trên bản sao.
9. **Không động** khuôn mặt tượng, bàn thờ, quốc kỳ, quốc huy, logo thương hiệu có thật.

## Quy trình

### 0. Đọc dự án

Framework, cách đang đưa icon vào (inline, `<img>`, component, mask), biến màu, cỡ ô icon, có công tắc giảm chuyển động riêng không. Dự án dùng vnlogos thì lấy line icon bằng `npx vnlogos list --lines "<từ khoá>" --json` rồi `npx vnlogos info <id> --json` để có đường dẫn file.

### 1. Chọn công thức và tư thế cuối

Năm công thức (`references/cong-thuc.md`): `ve` (vẽ dần), `hien` (hiện ra), `dua` (đung đưa), `rung` (rung khi bị đánh), `khoi` (khói, hơi). Chọn theo vật và theo **tần suất** người dùng thấy nó: icon trên thanh điều hướng thấy trăm lần một ngày thì gần như không động.

Tư thế cuối là icon tĩnh. Icon tĩnh chưa đẹp thì sửa nó trước (skill `vn-icon`); chuyển động không cứu được hình xấu.

### 2. Xem vật thật động thế nào

Với `dua`, `rung`, `khoi`: xem video thật của vật, ghi điểm tựa, cái gì động, nhịp nhanh hay chậm (`references/chuyen-dong-that.md`).

### 3. Chuẩn bị phần tử

Đếm phần tử theo thứ tự trong file (1, 2, 3…). Phần nào động riêng thì phải là phần tử riêng: hai đèn lồng chung một path thì tách path trong bản sao (ví dụ `assets/vi-du/den-long-hoi-an.svg`). Path khói phải bắt đầu ở nguồn. Muốn `ve` theo thứ tự tay vẽ thì sắp lại phần tử.

### 4. Sinh file

```bash
node <skill>/scripts/dong.mjs icon.svg --cong-thuc ve --out ra/icon-ve.svg --khung ra/khung
node <skill>/scripts/dong.mjs den.svg --cong-thuc dua --phan 2,3,4,5 --truc 7,4.6 --phan 6,7,8,9 --truc 17,4.6 --out ra/den-dua.svg --khung ra/khung-den
node <skill>/scripts/dong.mjs chuong.svg --cong-thuc rung --phan 2,3,4,5,6 --truc 12,3.6 --out ra/chuong-rung.svg
node <skill>/scripts/dong.mjs tram-huong.svg --cong-thuc khoi --phan 3 --out ra/tram-huong-khoi.svg
```

`<skill>` là thư mục chứa file này. Cần Node 18+; `--khung` cần Chrome hay Chromium (đặt biến `CHROME` nếu ở chỗ lạ). Tuỳ chọn: `--ms` (bị kẹp trong khoảng của công thức), `--lap`, `--id`. Xem `--help`.

### 5. Nhìn từng khung

Mở `khung.png`: khung 0%, 25%, 50%, 75%, 100% trên nền sáng và tối, cộng bản tĩnh khi giảm chuyển động. Kiểm:

- Khung 0% không lộ chấm thừa (đầu nét tròn của nét chưa vẽ), không có gì nhảy.
- Khung giữa: điểm xoay đúng chỗ (móc không bay ra khỏi dây), khói dính vào nguồn, không phần nào rời khỏi khung 24.
- Khung cuối khớp bản tĩnh.
- Bản giảm chuyển động đầy đủ.

Rồi xem ở cỡ thật và tốc độ thật trong trình duyệt ít nhất một lần.

### 6. Kiểm hợp đồng

```bash
node <skill>/scripts/dong.mjs --kiem ra/*.svg
```

Phải sạch lỗi: không script, không SMIL, có khối giảm chuyển động, chỉ động thuộc tính rẻ, trong ngân sách 8 KB (icon) hay 24 KB (minh hoạ).

### 7. Đưa vào ứng dụng

Theo `references/tich-hop.md`: line icon nên inline để theo `currentColor`; phát lại bằng cách đổi `key` hay gắn lại phần tử.

## Chọn tài liệu

| Việc | Đọc |
|---|---|
| Năm công thức, thời gian, dùng khi, tránh khi, ngân sách, tần suất | `references/cong-thuc.md` |
| Điểm tựa, lực, tắt dần, lệch nhịp; bảng vật Việt và cách chúng động | `references/chuyen-dong-that.md` |
| Inline, `<img>`, React, HTML, phát lại, giảm chuyển động | `references/tich-hop.md` |
| Vẽ hay sửa icon tĩnh trước khi cho động | skill `vn-icon` |
| Lấy line icon có sẵn | skill `vnlogos` |

Ví dụ trong `assets/vi-du/`: `khue-van-cac-ve.svg`, `den-long-dua.svg` (từ bản đèn lồng đã tách path), `chuong-rung.svg`, `tram-huong-khoi.svg`, làm từ line icon vnlogos (MIT).

## Trước khi xong

- [ ] Công thức hợp vật và tần suất; tư thế cuối là icon tĩnh đầy đủ.
- [ ] Điểm xoay đúng (móc, gốc), nhiều vật thì lệch nhịp.
- [ ] Đã nhìn `khung.png` ở mọi khung, sáng và tối, và bản giảm chuyển động.
- [ ] `--kiem` sạch lỗi.
- [ ] Đã xem ở cỡ thật, tốc độ thật.

## Báo cáo

1. **File** đã tạo hay sửa.
2. **Công thức và tư thế cuối**, một câu vì sao chọn (vật gì, động thế nào ngoài đời).
3. **Thông số**: thời gian, lặp hay không, phần tử động, điểm xoay.
4. **Đã kiểm**: kết quả `--kiem`, khung đã nhìn, sáng tối, giảm chuyển động, cỡ thật.
5. **Giới hạn**: điều chưa kiểm (trình duyệt nào, cách nhúng nào), phần đã phải tách hay đảo trong bản sao.
