# Line icon 24 px

Bộ line icon là một gia đình: mỗi icon phải nhận ra được khi đứng một mình, và trông cùng một tay vẽ khi đứng cạnh 500 icon khác. Quy chuẩn dưới đây giữ đúng hệ thống đang có (hơn 500 line icon của vnlogos) và thêm các luật mà bản đo tháng 11/2026 cho thấy còn thiếu.

## Khuôn file

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Tên có dấu">
<title>Tên có dấu</title>
<path d="..."/>
</svg>
```

- Một màu `currentColor`, không `fill` màu, không id, không `<g transform>`, không `<style>`.
- Nét 1.75, đầu và góc tròn, cho mọi icon. Không đổi độ dày nét giữa các phần.
- Chấm nhỏ (hạt, mắt cá, nụ hoa): `<circle r=".4"/>` đến `r=".8"` có viền, không dùng fill.
- Toạ độ làm tròn tới 0.1. Đường ngang, dọc đặt ở số nguyên hoặc .5 cho đều trong cả bộ.

## Vùng vẽ và keyline

Lưới 24. Mọi số đo dưới đây tính trên **tâm nét** (toạ độ trong `d`); mép ngoài của nét xa thêm 0.875.

- Vùng vẽ: tâm nét nằm trong **2–22**, nên mép nét cách mép khung ít nhất ~1.1 px. Đây là thói quen của bộ hiện có (đường đất `M2 20h20`).
- Lỗi: tâm nét ra ngoài 1.9–22.1, tức mép nét cách mép khung dưới 1 px (đụng mép, bị cắt trong nút bấm). Bản đo tháng 11/2026 thấy 59 icon cũ mắc lỗi này.

Bốn khung keyline (tâm nét), chọn theo dáng chủ thể để các icon trông to bằng nhau:

| Dáng | Khung | Ví dụ |
|---|---|---|
| Tròn | đường tròn đường kính 20, tâm 12,12 | trống đồng, mặt cồng, bánh tròn |
| Vuông | 18 × 18 (3–21) | nhà, cổng, đình nhìn thẳng |
| Ngang | 20 × 16 (2–22 × 4–20) | cầu, thuyền, dãy nhà, cá |
| Đứng | 16 × 20 (4–20 × 2–22) | tháp, cột cờ, chai, người đứng |

Icon dẹt (cầu, thuyền) phải kéo hết chiều ngang 20 và có đủ phần đứng (vòm, mái, người chèo) để cao ít nhất 10; nếu không nó sẽ trông nhỏ hơn hẳn các icon khác (cầu Trường Tiền cao 8.2, Trường Luỹ cao 8).

Cạnh dài nhất của khung bao (tâm nét) phải ≥ 14; bộ hiện có thường 17–20. Dưới mức đó icon trông lọt thỏm.

## Đường đất và tâm

- Vật đứng trên mặt đất (nhà, tháp, cây): đường đất ở **y = 20**, kéo rộng hơn chân vật một chút. Nếu có thêm nước dưới đất: đất y = 18, nước y = 21. Vật đứng trong nước (cầu khỉ, nhà sàn ven sông, cọc): đường nước y = 20–21. Những icon này tâm thấp là đúng; `soi.mjs` không cảnh báo tâm dọc khi đáy hình chạm y ≥ 19.5.
- Vật không có đất (đồ vật, món ăn nhìn từ trên, nhạc cụ): canh giữa khung, tâm khung bao lệch không quá 1 px.
- Tâm ngang lệch không quá 0.75 px, trừ khi lệch có chủ đích (một người cầm cờ về một bên) và vẫn cân về thị giác.

## Mật độ: đọc được ở 16 px

- Tối đa khoảng 7 phần tử (path, circle…). Mỗi phần tử thêm vào phải gánh một dấu nhận diện.
- Hai nét song song: khoảng cách giữa hai tâm nét ≥ 3.5 (hở ≥ 1.75). Gần hơn thì ở 16 px dính thành một mảng.
- Bán kính cong nhỏ nhất ≈ 1; nhỏ hơn thì thành nút.
- Chi tiết bên trong một khung (cửa sổ, hoa văn) chỉ giữ cái nào là dấu nhận diện.

## Phân biệt trong bộ

Bộ hiện có nhiều nhóm đông: nhà (23), bánh (18), tháp (13), hồ (13), chùa (12), đình (11), cầu (10). Icon mới trong nhóm đông phải khác **ở dáng ngoài**, không chỉ ở chi tiết bên trong:

- Đổi góc nhìn (chính diện / ba phần tư / chỉ một đầu hồi).
- Lấy dấu nhận diện duy nhất làm hình chính (khau cút, mái lưỡi rìu, cầu thang có trăng).
- Thêm bối cảnh đặc trưng (nước, núi đá, cây thốt nốt) nếu nó là một phần của dấu nhận diện.

`soi.mjs --kho <thư mục bộ icon>` chấm độ giống dáng (tương quan của hai ảnh đã làm mờ, 0–1) giữa icon mới và mọi icon trong kho, rồi hiện 4 icon gần nhất cạnh icon mới. Trong bộ vnlogos, điểm của cặp gần nhất thường là 0.73–0.85; **từ 0.88 trở lên** (10% icon) là cặp thật sự dễ nhầm, ví dụ tháp Bút ↔ tháp Phổ Minh (0.99), cổng đền Hùng ↔ cố đô Hoa Lư (0.98), nhà cổ Cái Cường ↔ nhà trăm cột Cần Đước (0.92). Gặp mức đó, đổi dáng chứ không chỉ đổi chi tiết bên trong.

## Những lỗi đã gặp

Xem `bai-hoc.md`. Riêng với line icon: vòm cầu thành cây nấm, ngựa thành cái que, lá sen nhìn từ trên thành quả bóng, hai ô cửa phía trên đường cong thành khuôn mặt, hình tròn lồng nhau thành bia tập bắn.

## Soi

```bash
node <skill>/scripts/soi.mjs moi/*.svg --kho <thư mục line icon vnlogos> --out soi-out
```

Truyền mọi bản phác cùng một lần (`phac-*.svg`) để có một bảng so sánh duy nhất.

Mở `soi.png`: xem ô "16 px thật ×4" trước (đó là đúng những điểm ảnh người dùng sẽ thấy), rồi khung keyline 96 px, rồi bốn icon gần giống. Sửa mọi dòng "lỗi"; mỗi "cảnh báo" phải có lý do để giữ.
