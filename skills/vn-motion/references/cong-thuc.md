# Năm công thức

Mỗi công thức có một khoảng thời gian, một tư thế cuối, và chỗ dùng. Tư thế cuối luôn là icon tĩnh gốc: tắt chuyển động thì người xem vẫn thấy đủ hình.

| Công thức | Thời gian | Lặp | Chuyển động gì | Tư thế cuối |
|---|---|---|---|---|
| `ve` | 600–1400 ms cả icon | một lần | từng nét được vẽ ra theo thứ tự trong file, nét sau gối lên nét trước một phần ba; chấm nhỏ hiện cuối cùng | icon đầy đủ |
| `hien` | 300–700 ms | một lần | từng phần tử hiện dần và hạ xuống 1,5 px vào chỗ | icon đầy đủ |
| `dua` | 900–1800 ms | một lần (hay `--lap` khi trời có gió thật) | con lắc tắt dần quanh điểm treo: 7°, −4,2°, 2,5°, −1°, 0 | đứng yên |
| `rung` | 500–900 ms | một lần | rung nhỏ và nhanh tại chỗ sau khi bị đánh: 1,8°, −1,6°, 1,3°… tắt dần | đứng yên |
| `khoi` | 2400–4000 ms | luôn lặp | khói mọc ra từ nguồn dọc theo nét, đầu xa trôi theo gió nhẹ rồi tan | khói như trong icon tĩnh |

## Dùng khi, tránh khi

**`ve`**
- Dùng: màn chào, trang trống (empty state), khi một mục vừa được mở khoá, logo hiện ra lần đầu, minh hoạ trong bài viết khi cuộn tới.
- Tránh: icon trong nút bấm, thanh điều hướng, danh sách (người dùng thấy nó trăm lần một ngày).
- Thứ tự nét chính là thứ tự trong file. Muốn vẽ như tay người (khung trước, chi tiết sau; đất trước, nhà sau) thì sắp lại phần tử trong bản sao của icon trước khi chạy.

**`hien`**
- Dùng: icon xuất hiện cùng nội dung (thẻ, toast, kết quả tìm kiếm), khi `ve` quá dài.
- Tránh: khi nội dung xung quanh đã có chuyển động riêng.

**`dua`**
- Dùng: vật **treo** (đèn lồng, chuông gió, biển hiệu treo, võng, giỏ treo, cờ phướn) hay vật **mọc** (tre, cờ trên cột, cây lúa) khi có lý do để nó động: rê chuột, vừa chọn, một làn gió trong cảnh.
- Điểm xoay (`--truc`): vật treo xoay quanh **móc**; vật mọc xoay quanh **gốc**. Không xoay quanh tâm hình.
- Nhiều vật treo riêng (một dây đèn lồng): mỗi vật một nhóm `--phan … --truc …`, script cho nhóm sau trễ 130 ms và biên độ nhỏ hơn 15%, vì đèn thật không bao giờ đung đưa đều tăm tắp.
- Tránh: vật nặng đứng yên (chuông chùa đồng, cồng đã treo cố định, nhà, tháp).

**`rung`**
- Dùng: chuông chùa, chuông đồng, cồng, chiêng, trống khi **bị đánh**: báo thông báo, nhắc lịch, xác nhận.
- Chuông chùa lớn không đung đưa: nó được chày gỗ đánh vào và rung tại chỗ. Dùng `rung`, không dùng `dua`.
- Tránh: lặp; mỗi lần đánh là một sự kiện.

**`khoi`**
- Dùng: nhang, trầm, bếp củi, hơi bát phở, nồi bánh chưng, ấm trà, lò gốm; như một chi tiết sống trong cảnh tĩnh.
- Path khói **phải bắt đầu ở nguồn** (đầu nén, miệng bát) và đi ra xa: script vẽ theo chiều path. Nếu path vẽ ngược, đảo chiều path trong bản sao trước khi chạy.
- Khói nhang mọc thẳng một đoạn rồi mới uốn; hơi nóng của bát phở ngắn, nhanh tan; khói bếp củi dày và lên chậm.
- Tránh: đặt khói nhang lên nền vui nhộn hay quảng cáo; đó là vật thờ cúng.

## Ngân sách

- Icon động tối đa 8 KB, minh hoạ tối đa 24 KB (`--kiem` báo).
- Tối đa khoảng 6 phần tử chuyển động, mỗi phần tử tối đa 3 thuộc tính.
- Chỉ động `transform`, `opacity`, `stroke-dashoffset`, `stroke-dasharray`. Không động `d`, `width`, `height`, `x`, `y`, `fill`, `stroke`, `stroke-width`.
- Một màn hình một chuyển động chính tại một lúc. Ba icon cùng `ve` một lúc là ồn.

## Tần suất

| Người dùng thấy nó | Làm gì |
|---|---|
| Hàng trăm lần một ngày (thanh điều hướng, nút, danh sách) | không động, hoặc chỉ `hien` 150 ms |
| Thỉnh thoảng (thông báo, kết quả, thẻ mới) | `hien`, `rung` |
| Hiếm, có ý nghĩa (chào, hoàn thành, mở khoá, trang trống) | `ve`, `dua` |
| Không khí của một cảnh (minh hoạ, trang giới thiệu) | `khoi`, `dua --lap` chậm |
