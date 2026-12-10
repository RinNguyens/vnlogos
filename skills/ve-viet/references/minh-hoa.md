# Icon minh hoạ màu, sticker, minh hoạ nhỏ

Tạo tác có màu, dùng từ 48 px trở lên: icon minh hoạ cho thẻ địa điểm, sticker, ảnh trống (empty state), minh hoạ món ăn, con dấu. Khác line icon ở chỗ có màu và có bố cục; giống ở chỗ dáng lớn vẫn quyết định.

## Khuôn mặc định

Dùng khi dự án chưa có quy chuẩn. Có quy chuẩn rồi thì theo quy chuẩn của dự án.

- `viewBox="0 0 160 160"` cho icon minh hoạ, `0 0 200 200` cho món ăn. Không `width`/`height` cố định nếu dự án tự đặt cỡ.
- **Ligne claire**: viền mực đều (khoảng 2–2.5 trên khung 160), góc tròn; màu phẳng bên trong. Khối bằng một mảng đậm hơn cùng sắc, không blur, không glow.
- Tối đa khoảng 5 màu. Mỗi màu trả lời được câu "lấy từ vật liệu nào" (`chong-slop.md`): đỏ son, chàm, nghệ, than tre, điệp, ngói lưu ly, gạch Chăm, lá dừa nước, men lam Chu Đậu. Màu mực nên là nâu đen ấm (khoảng `#2A1E16`) thay vì đen tuyền.
- Gradient: không, trừ một bóng đổ mềm dưới vật đựng nếu bộ cần.
- Cảnh có mặt đất hay mặt nước: chân trời cố định cho cả bộ (ví dụ y = 110 trên khung 160), để các icon đặt cạnh nhau liền mạch.
- Chi tiết nhỏ (vạch ngói, hoa văn, gân lá) gắn `data-detail="1"`. Bản nhỏ (≤ 64 px) bỏ chúng đi và làm dày nét lên khoảng 1.3 lần. Vì vậy hình phải đọc được cả khi mất hết `data-detail`.
- Id trong file có tiền tố là id tạo tác (`cho-noi-cai-rang-nuoc`), để nhiều SVG inline trên một trang không đè id của nhau.
- Không `<text>`: chữ đổi thành path (xem skill `logo-viet`, `scripts/chu.py`), dấu tiếng Việt mới không lệch theo font máy người xem.

## Bố cục

- **Một chủ thể, một điểm nhấn.** Chủ thể chiếm khoảng 60–75% khung; phần còn lại là bối cảnh có thật (nước, đất, cây đặc trưng của nơi đó), không phải trang trí.
- **Lệch có chủ ý.** Đặt chủ thể lệch khỏi tâm một chút, chừa khoảng thở về phía chủ thể đang hướng tới. Đối xứng hoàn hảo chỉ dành cho vật vốn đối xứng (cổng, tháp, mặt trống).
- **Ba lớp sâu là đủ**: tiền cảnh (đậm, rõ), chủ thể, hậu cảnh (nhạt, ít chi tiết). Hậu cảnh không được có nét đậm hơn chủ thể.
- **Sáng tối trước màu.** Nhìn bản đen trắng (ô "đen trắng" trong bảng soi): chủ thể phải tách khỏi nền.
- Không chất độn: mặt trời sau mọi ngọn tháp, chim chữ V, mây trang trí, lá cờ lấp chỗ trống.

## Người trong hình

- Người được nhận ra bằng **động tác nghề và đạo cụ thật**, không bằng khuôn mặt cười một mẫu.
- Dựng theo thứ tự: dáng (một đường cong hành động) → khối (đầu, ngực, hông) → nét → mảng tối. Đầu khoảng 1/7 chiều cao người lớn; ở icon có thể phóng đầu và tay cầm dụng cụ cho đọc được.
- Trang phục đúng dân tộc, đúng nhóm, đúng dịp (`vung-mien.md`). Nón lá chỉ đội khi người đó thật sự đội nón lá trong cảnh ấy.
- Không vẽ khuôn mặt người thật, mặt tượng Phật, tượng thờ.

## Món ăn

- Mỗi món một vật đựng đúng như ngoài đời: tô nông mì Quảng, tộ đất cá kho, khuôn bánh căn, mẹt bún đậu, ly chè, phin cà phê.
- Nhìn ba phần tư, đủ cao để mặt món chiếm chỗ (miệng tô ry/rx khoảng 0.4).
- Topping theo ảnh của một quán hay một nhà ở đúng quê món, không theo ảnh "món Việt" quốc tế. Phở Hà Nội và phở Nam khác rau ăn kèm; bún bò Huế có sả, chả cua, giò heo; mì Quảng ít nước, có bánh tráng mè.
- Món nước: màu nước không đủ để phân biệt ở 48 px. Dấu số 1 phải là một vật chìa khỏi mặt nước hoặc một vật ăn kèm đặt cạnh (quẩy, chén sa tế, càng cua).
- **Không cắm đũa, que, thìa, ống hút dựng đứng vào đồ ăn.** Mặc định không vẽ đũa; nếu cần thì nằm ngoài bát.
- Đồ ăn không tối bằng màu đen: chỗ chuyển sáng tối của đồ hữu cơ ấm và đậm lên; điểm bóng gắt đặt sát chỗ tối nhất.

## Con dấu

- Khung khép kín (tròn, vuông viền dày kiểu ấn), tên trên cung trên, địa danh trên cung dưới, cảnh ở giữa. Chữ là path.
- Phải đọc được ở bản một màu: làm bản `-mono` và nhìn nó trước.
- Không chữ Hán, Nôm khi chưa có người đọc kiểm tra. Dùng hồi văn, vạch đứt thay chữ.
- Con dấu chỉ dùng từ 40 px; dưới đó khung ăn hết hình.

## Soi

```bash
node <skill>/scripts/soi.mjs icons/*.svg --out soi-out
```

Với tạo tác màu, nhìn ở 96 và 48 px trong `soi.png`; xem ô "nheo mắt" và "đen trắng". Khi soi từ 4 tạo tác cùng loại trở lên, cuối báo cáo in phân bố độ dày nét mực chính: tác phẩm lệch quá gấp đôi trung vị là chỗ nên nhìn lại.
