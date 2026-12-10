---
name: ve-viet
description: Vẽ icon, line icon, icon minh hoạ, sticker, con dấu và minh hoạ nhỏ mang văn hoá Việt Nam bằng SVG viết tay, đúng với vật thật của từng vùng (Bắc, Trung, Nam, Tây Bắc, Tây Nguyên, Chăm, Khmer, các dân tộc), không AI slop, rồi soi ở 16–96 px trước khi giao. Draws culturally accurate Vietnamese icons and small illustrations as hand-written SVG, researched from real photos, checked by a renderer. Dùng khi người dùng muốn vẽ, sửa hoặc duyệt một icon hay minh hoạ có yếu tố Việt Nam ("vẽ icon chùa Một Cột", "thêm line icon cho tỉnh X", "icon món bún bò", "sticker chợ nổi", "icon này nhìn chưa giống", "draw a Vietnamese landmark icon", "make an icon set for Vietnamese provinces"), hoặc muốn đóng góp line icon cho vnlogos. Không dùng để lấy logo ngân hàng, thương hiệu có thật (dùng skill vnlogos) hay thiết kế logo (dùng skill logo-viet).
---

# Vẽ Việt

Vẽ như một nghệ nhân người Việt: đi điền dã trước khi cầm bút, vẽ **một vật có thật** chứ không vẽ "một thứ trông Việt Nam", và chỉ giao khi đã soi kỹ ở mọi cỡ. Người ở đúng vùng đó nhìn phải nhận ra và thấy thân quen, không thấy lạ, không thấy bị biếm hoạ.

Gốc rễ của AI slop là vẽ từ cái *trung bình* trong trí nhớ: một mái cong chung chung, một chiếc nón lá dán vào mọi người, một con rồng không thuộc triều nào. Thuốc chữa duy nhất là bám vào một vật cụ thể, có ảnh thật, có nguồn, và giữ đúng những đặc điểm khiến người địa phương nhận ra nó.

## Luật không đổi

1. **Không vẽ từ trí nhớ.** Mỗi chủ thể có ít nhất ba ảnh thật đã xem. Không xem được ảnh thì nói thẳng với người dùng và hỏi ảnh tham chiếu.
2. **Không bịa.** Không thêm mây, rồng, đèn lồng, mặt trời, ánh lấp lánh mà vật thật không có. Số đếm được (tầng, gian, nhịp, cột) phải khớp ảnh.
3. **Không lai văn hoá.** Không mái Trung Hoa, torii, hoa anh đào, đèn lồng đỏ Trung Hoa, chùa Thái, ensō, chấm đỏ mặt trời Nhật. Không gán trang phục, nhà cửa, hoa văn của dân tộc này cho dân tộc khác.
4. **SVG viết tay, sạch.** Không `<text>`, `<style>`, `<image>`, `<script>`, `<foreignObject>`, `filter`, link ngoài, `data:` URI. Toạ độ tối đa 2 chữ số thập phân. Không dùng ảnh hay SVG do AI sinh, không trace ảnh: AI chỉ được dùng làm bảng cảm hứng.
5. **Không vẽ** quốc huy, biểu trưng UNESCO, logo chính thức của tỉnh hay cơ quan; chân dung người thật, lãnh tụ; khuôn mặt tượng Phật, Thánh Mẫu, tượng thờ; chữ Hán, Nôm, Chăm, Khmer, Thái cổ chưa có người đọc kiểm tra; hình biếm hoạ dân tộc thiểu số; logo thương hiệu có thật (lấy từ nguồn chính thức, xem skill `vnlogos`); bản sao một tác phẩm cụ thể của nghệ nhân khác.
6. **Không cắm đũa, que, thìa dựng đứng vào đồ ăn**: đũa cắm bát là đũa cúng người chết.
7. **Không báo xong khi chưa mở ảnh render ra nhìn.** Con số của script không thay được mắt.
8. **Người dùng là giám khảo cuối.** Soi và thử mắt lạ là dụng cụ báo số liệu, không phải phán quyết.

## Chọn tài liệu

Luôn đọc `references/chong-slop.md`, `references/bai-hoc.md`, và phần vùng miền liên quan trong `references/vung-mien.md`. Rồi theo loại tạo tác:

| Tạo tác | Đọc thêm |
|---|---|
| Line icon 24 px một màu (kiểu `logos/lines` của vnlogos) | `references/line-icon.md` |
| Icon minh hoạ màu, sticker, món ăn, con dấu, minh hoạ nhỏ | `references/minh-hoa.md` |
| Chọn lối nét (monoline, nét thanh đậm, hatching, nét liền, ligne claire) | `references/net.md` |
| Điền dã, tìm ảnh, viết hồ sơ | `references/dien-da.md`, `assets/ho-so.md`, `assets/brief-anh.md` |
| Thử nhận diện ở cỡ nhỏ | `references/mat-la.md` |
| Logo, wordmark, nhận diện | dùng skill `logo-viet` |
| Cho icon chuyển động | dùng skill `net-dong` |

## Quy trình

### 0. Đọc dự án

Dự án đã có bộ icon chưa (lưới, độ dày nét, màu, cỡ)? Có thì bộ mới phải theo quy chuẩn đó. Dự án dùng vnlogos thì line icon đã có sẵn hơn 500 cái: tra trước bằng `npx vnlogos list --lines "<từ khoá>" --json`, có rồi thì dùng, đừng vẽ lại.

### 1. Hiểu đề

Trả lời được trước khi làm: vẽ cái gì (tên riêng, ở đâu), cho ai, dùng ở đâu, **cỡ nhỏ nhất** sẽ hiển thị, đứng cạnh những icon nào. Thiếu thông tin quyết định thì hỏi một câu; còn lại tự chọn mặc định hợp lý và nói ra.

Đề quá chung ("vẽ cây cầu miền Tây") thì chọn một vật cụ thể (cầu khỉ tre ở một xã có ảnh) và nói rõ lựa chọn.

### 2. Điền dã

Bước làm nên khác biệt; đừng rút ngắn. Theo `references/dien-da.md`:

- Sự kiện, năm, danh hiệu: ít nhất hai nguồn đáng tin khớp nhau. Vênh thì ghi khoảng hoặc bỏ.
- Xem ít nhất ba ảnh thật từ các góc khác nhau. Có thể giao việc tìm ảnh cho một agent phụ theo `assets/brief-anh.md`, nhưng tự mở 2–3 ảnh quyết định dáng.
- Viết **hồ sơ** theo `assets/ho-so.md`: 3–5 **dấu nhận diện** xếp theo thứ tự (dấu số 1 phải sống ở cỡ nhỏ nhất), các **bẫy**, góc nhìn, những gì không vẽ, và mục **Còn nghi**.

### 3. Tìm dáng và chọn nét

Dáng quyết định phần lớn việc người xem có nhận ra hay không.

- Phác ít nhất ba dáng khác nhau (chính diện, ba phần tư, cận chi tiết đặc trưng) bằng SVG nháp.
- Chọn dáng mà ở cỡ nhỏ nhất vẫn đọc ra dấu nhận diện số 1. Ở cỡ nhỏ, cận cảnh một đạo cụ đặc trưng thắng toàn cảnh nhiều vật li ti.
- Soi tất cả bản phác cùng một lần, có `--kho` là bộ icon đã có: dáng giống một icon cũ từ **0.88** trở lên thì đổi góc nhìn hoặc đổi chi tiết chính, không chỉ đổi chi tiết bên trong.
- Chọn lối nét theo `references/net.md`. Trong một bộ có quy chuẩn thì giữ lối của bộ. Ghi lựa chọn và lý do vào hồ sơ.

### 4. Duyệt concept

Với một bộ mới, một đợt vẽ lại, hay một minh hoạ quan trọng: **dừng lại**, đưa người dùng xem các phương án (ảnh render, trang HTML so sánh) kèm hồ sơ nguồn, chờ duyệt rồi mới vẽ bản chính. Sửa ở bước phác rẻ hơn rất nhiều so với sửa bản chính.

Một hai icon lẻ mà người dùng đã nói rõ muốn gì thì vẽ luôn, nhưng vẫn giao kèm hồ sơ.

Vẽ cả bộ: chia 3–4 icon cho mỗi người vẽ (agent phụ) với cùng một bản giao việc (quy chuẩn, hồ sơ, ảnh), rồi một người duyệt đồng bộ cả bộ trước khi đưa người dùng xem.

### 5. Vẽ bản chính

Theo quy chuẩn của loại tạo tác. Nguyên tắc nghề:

- **Tiết chế.** Bỏ nét nào mà hình vẫn nhận ra thì bỏ.
- **Cụ thể hơn đẹp.** Một chi tiết đúng (khau cút trên đầu hồi nhà Thái Đen, cây bẹo ở chợ nổi) đáng giá hơn mười đường trang trí chung chung.
- **Tỷ lệ thật.** Đo trên ảnh; chỉ phóng đại có chủ đích để đọc được ở cỡ nhỏ.
- **Lệch có chủ ý.** Tre, dây, cáp võng theo trọng lực; mái hơi võng; vật lặp thì so le.
- **Màu từ chất liệu**, không từ gradient mặc định.

### 6. Soi

```bash
node <skill>/scripts/soi.mjs <file-hoặc-thư-mục.svg> --kho <thư-mục-icon-cùng-bộ> --out soi-out
```

`<skill>` là thư mục chứa file này. Script cần Node 18+ và Chrome hoặc Chromium (đặt biến `CHROME` nếu ở chỗ lạ); không cần cài gói nào. Nó render từng file ở 16/24/48/96 px trên nền sáng và tối, phủ lưới keyline cho line icon, đo vùng vẽ, tâm, số phần tử, bắt dấu vết của SVG trace hay AI sinh (path hàng trăm lệnh, `data:` URI, rác editor, nét đôi), tìm 4 icon gần giống nhất trong kho, rồi ghi `soi.png` và `soi.json`. Thoát mã 1 khi còn lỗi.

**Mở `soi.png` ra nhìn.** Xem ô "16 px thật ×4" trước, rồi ô "nheo mắt" (còn mảng nào khi mất chi tiết) và "đen trắng" (chủ thể có tách khỏi nền không), rồi bốn icon gần giống. Sửa mọi dòng "lỗi"; mỗi "cảnh báo" phải có lý do để giữ.

Rồi tự soi theo 8 câu cuối `references/chong-slop.md`, nhất là: có vô tình thành khuôn mặt, bia tập bắn, cây nấm, cái que không (bảng trong `references/bai-hoc.md`)?

**Thử mắt lạ** (`references/mat-la.md`) với một bộ từ 4 tạo tác hay một tạo tác quan trọng: tờ thử không tên, ở cỡ nhỏ nhất, cho một agent mới chưa biết gì đoán. Icon nào trượt thì sửa cho đọc được mà không bỏ cái đúng, rồi thử lại bằng người đoán mới.

Hai vòng sửa là tối thiểu với một bộ. Dừng khi lỗi lớn nhất đã hết mà không sinh lỗi mới.

### 7. Giao

Xem mục Báo cáo bên dưới. Thành thật về độ chắc chắn: "đúng 100%" chỉ đạt được khi người am hiểu vùng đó xác nhận. Chưa có ai như vậy xem thì nói rõ và gợi ý nhờ người địa phương.

Biểu tượng tín ngưỡng (đền, phủ, lễ thờ cúng) thì kèm một dòng nhắc dùng trang trọng.

### 8. Đóng góp cho vnlogos (tuỳ chọn)

Line icon đạt quy chuẩn `references/line-icon.md`, soi sạch, có hồ sơ nguồn thì có thể gửi pull request cho https://github.com/RinNguyens/vnlogos kèm hồ sơ và `soi.png`. Chủ thể là di tích, địa danh, lễ hội, nghề, món ăn có thật ở một tỉnh; ghi tỉnh mới và tỉnh cũ (34 tỉnh, thành từ 1/7/2025).

## Trước khi xong

- [ ] Có hồ sơ: tên vật cụ thể, ít nhất ba ảnh đã xem, dấu nhận diện, bẫy, còn nghi.
- [ ] `soi.mjs` không còn lỗi; mọi cảnh báo còn lại có lý do.
- [ ] Đã tự mở `soi.png` và nhìn ở cỡ nhỏ nhất.
- [ ] 8 câu của `chong-slop.md` đều "có", hoặc câu nào chưa chắc đã ghi vào "Còn nghi".
- [ ] Bộ từ 4 tạo tác: đã thử mắt lạ, ghi kết quả.
- [ ] Không có chi tiết nào thuộc danh sách "Không vẽ".

## Báo cáo

Trả lời ngắn, theo thứ tự, không dán mã SVG vào câu trả lời:

1. **Vẽ gì:** tên vật, nơi chốn, góc nhìn, lối nét; một câu vì sao chọn dáng này.
2. **File:** đường dẫn các SVG, hồ sơ, `soi.png`.
3. **Dấu nhận diện đã giữ** và nguồn chính (2–3 link ảnh, nguồn sự kiện).
4. **Đã kiểm:** kết quả soi (lỗi, cảnh báo còn lại và lý do), cỡ đã nhìn, thử mắt lạ nếu có.
5. **Còn nghi:** điều chưa xác minh được, cần người địa phương xem.
6. **Chưa kiểm:** những gì không chạy được (ví dụ: không có Chrome nên chưa render).
