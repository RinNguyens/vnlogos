# Bài thử

`kiem.mjs` kiểm phần máy kiểm được: file, màu, tương phản, độ sạch của SVG. Nó không chấm được ý tưởng, độ đọc ở cỡ nhỏ, hay độ giống logo khác. Đó là mười hai bài dưới đây, làm bằng mắt trên `preview.html` và ảnh render.

Làm ít nhất **hai vòng**: mỗi vòng ghi ba lỗi nặng nhất, sửa master, build lại, thử lại. Dừng khi lỗi nặng nhất đã hết mà không sinh lỗi mới; quá vòng thứ ba mà chưa được thì báo người dùng.

## Mười hai bài

1. **16 px.** Xem symbol ở 16, 24, 32, 64 px (hàng "Cỡ nhỏ" trong preview, và `favicon-16.png` khi build với `--png`). Dấu chính còn nhận ra; khoảng âm không bít lại; không có mảng nào nhỏ hơn một điểm ảnh ở 16 px.
2. **Một màu.** Bản `-mono` đen trên trắng và trắng trên đen. Không hình nào chỉ phân biệt nhờ màu.
3. **Âm bản.** Bản `-dark` trên nền tối và `-mono` trắng trên nền tối: mảng sáng trên nền tối trông béo ra (irradiation), có khi phải làm mảnh hơn một chút ở bản tối.
4. **Lật gương.** Lật ngang symbol: nếu trông "đúng" hơn bản gốc, hoặc độ bất đối xứng trông như lỗi, sửa.
5. **Nheo mắt.** Làm mờ 4–6 px (hay nheo mắt nhìn ảnh nhỏ): bóng dáng còn đọc được không, có thành khuôn mặt, bia tập bắn, cây nấm, cái que không (bảng hình dễ đọc nhầm trong skill `vn-icon`, `references/bai-hoc.md`).
6. **Chữ cái ngoài ý muốn.** Symbol có vô tình đọc thành một chữ cái, chữ Hán (大, 井, 王), hay một ký hiệu (dấu cộng, chữ thập, chữ vạn) không? Wordmark có cặp dính thành chữ khác (rn → m, cl → d, vv → w)?
7. **Mối nối.** Phóng 400–800%: không có nút thắt, bậc gãy, cong gãy, lỗ chữ bị bóp, điểm nối hai đường cong lệch nhau.
8. **Đứng cạnh đối thủ.** Đặt symbol cùng cỡ quang học với ba bốn logo cùng ngành (logo thật của họ, chỉ để xem trong bài thử, không đưa vào bản giao). Có lẫn không, có nổi không.
9. **Lặp lại.** Xếp thành hàng, lưới, hoạ tiết, avatar tròn nhỏ: còn đẹp và còn đọc không.
10. **Nền.** Trên nền brand, nền trắng, trên ảnh chụp, giao diện tối, nền màu của đối tác.
11. **Tiếp cận.** Tương phản đã đo (`tokens.json`); logo đứng cạnh chữ cùng tên thì `title=""` cho component để trình đọc màn hình không đọc hai lần; favicon nhận ra được.
12. **Build lại.** Đổi một màu trong manifest, build lại: mọi file theme theo. Đổi lại như cũ.

Thêm cho logo Việt:

13. **Mắt người địa phương.** Hình có dùng vật, công trình, hoa văn địa phương thì hỏi: người ở đó nhìn có thấy đúng là của họ, hay thấy lai Trung, Nhật, Thái? Chưa có ai như vậy xem thì ghi vào "Giới hạn".
14. **Giống logo có sẵn.** Tìm ảnh ngược (reverse image search) symbol trước khi giao, và tìm tên kèm ngành. Giống một logo có thật thì làm lại, không "chỉnh cho khác đi một chút".
15. **In và khắc.** Không mảng nào mảnh hơn khoảng 1/40 chiều rộng logo (khắc gỗ, đóng dấu, thêu sẽ mất). Bản một màu in được bằng một bản lụa.

## Thử mắt lạ (tuỳ chọn, với logo quan trọng)

Trộn symbol với 5–7 hình khác cùng cỡ, bỏ tên, đưa cho một agent mới chưa biết gì đoán "đây là gì, của ngành nào". Cách làm và lời dặn trong skill `vn-icon`, `references/mat-la.md`. Kết quả là thông tin, người dùng quyết.

## Bảng điểm

Chấm từ 1 đến 5 sau vòng cuối, mỗi dòng một câu lý do:

| Tiêu chí | Câu hỏi |
|---|---|
| Ý tưởng | Kể được câu chuyện thật của khách bằng một hình? |
| Bóng dáng | Đọc được khi chỉ còn bóng đen? |
| Cỡ nhỏ | Sống ở 16 px? |
| Khác biệt | Không lẫn với đối thủ, không giống logo có sẵn? |
| Tay nghề | Mối nối, khoảng âm, cân thị giác? |
| Hệ thống | Lockup, favicon, app icon, mono cùng một giọng? |
| Màu | Có gốc chất liệu, đủ tương phản, đứng được một màu? |
| Hợp | Hợp ngành, hợp khách, hợp nơi? |
| Bền | Mười năm sau còn dùng được, không theo mốt? |

Điểm 5 ở mọi dòng là đáng ngờ: tìm lại xem mình đã bỏ qua gì.

## Ghi kết quả

```
Đã thử:   <các bài đã làm, ở cỡ nào, trên nền nào>
Kiểm:     kiem.mjs <số lỗi> lỗi, <số cảnh báo> cảnh báo (<cảnh báo nào còn và vì sao giữ>)
Ảnh:      <đường dẫn preview / ảnh render đã nhìn>
Chưa thử: <bài nào chưa làm và vì sao>
```
