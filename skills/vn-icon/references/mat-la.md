# Thử mắt lạ

Người vẽ biết mình vẽ gì, nên luôn "nhìn ra". Người xem thì không. Bài thử này đưa tác phẩm cho một người chưa biết gì, ở đúng cỡ sẽ dùng, không có tên, và hỏi họ thấy gì. Soi (`soi.mjs`) bắt lỗi kỹ thuật; mắt lạ bắt lỗi nhận diện. Cần cả hai.

## Khi nào

- Mọi bộ từ 4 tạo tác trở lên, trước khi giao.
- Một tạo tác lẻ quan trọng (logo, icon chính) thì trộn nó với 5–7 tạo tác khác cùng bộ, để người đoán không biết đâu là cái cần thử.
- Sau khi sửa theo kết quả, thử lại bằng một người đoán **mới**: người cũ đã nhìn thấy đáp án qua hình.

## Cách làm

1. Chuẩn bị tờ thử ở cỡ nhỏ nhất sẽ hiển thị (icon minh hoạ: 48 px; line icon: 24 px, nên thử cả 16 px):

   ```bash
   node <skill>/scripts/mat-la.mjs <thư mục svg> --size 48 --out <thư mục ra>
   ```

   Script trộn thứ tự, bỏ `<title>` và `aria-label`, đánh số, rồi ghi `mat-la.png` và `dap-an.json`.
2. Chép **riêng** `mat-la.png` sang một thư mục không có gì khác. Người đoán có quyền đọc file, nên đừng để đáp án hay tên file nằm cạnh.
3. Gọi một agent mới (không chia sẻ hội thoại, không kể gì về công việc) với lời dặn dưới đây.
4. Chấm theo đáp án:
   - **Đúng cụ thể**: gọi đúng chủ thể (hay đúng nơi).
   - **Đúng loại**: đúng loại vật (nhà thờ, thác nước) nhưng không cụ thể.
   - **Trượt**: đoán sai, hoặc chỉ nói được hình dạng.
5. Mỗi icon "trượt" hoặc "chắc chắn: thấp" phải sửa. Mỗi câu "dễ nhầm với…" là một bẫy mới: ghi vào hồ sơ của icon.

## Vẽ lại thì thử cạnh bản cũ

Khi vẽ lại một bộ, cho bản cũ làm bài thử bằng một người đoán khác, cùng cỡ, thứ tự khác (`--seed` khác), rồi đặt hai kết quả cạnh nhau cho người dùng xem: icon nào đọc tốt hơn, icon nào kém đi, kém vì sao, và hướng sửa.

## Đo nhiều người đoán

Một người đoán dao động khoảng một bậc giữa các lần (đợt món ăn 2026-11-30: cùng file lúc cao lúc vừa; món không sửa cũng tụt). Khi cần so bản cũ và bản mới cho chắc, cho **ít nhất hai** người đoán mới chấm mỗi bản (mỗi người một seed) và so trung bình; thử lại sau mỗi vòng sửa bằng người mới, trên **cả bộ**, vì sửa một món có thể làm nó lẫn sang món khác.

## Mắt lạ là dụng cụ, không phải giám khảo

Kết quả thử là thông tin để sửa, không phải phán quyết. Người dùng là giám khảo cuối: họ cân cả độ đúng văn hoá, chiều sâu, vẻ đẹp của bản 160 px, những thứ một mô hình nhìn 48 px không thấy. Lần đầu (Đắk Lắk, 2026-11-29) bản mới bị đoán kém hơn ở 4 icon, nhưng người dùng xem cả bộ và chọn giữ bản mới vì nó đúng và đẹp hơn. Vì vậy:

- Không tự ý giữ lại hay bỏ một bản vì điểm thử. Báo kết quả, đề xuất, để người dùng quyết.
- Icon bị đoán kém vẫn là việc cần làm tiếp: sửa ở bản nhỏ (dáng lớn, tương phản) mà không bỏ cái đúng của bản lớn.

## Lời dặn cho người đoán

```
You are an ordinary Vietnamese viewer seeing a set of small icons for the first time.
Look ONLY at this one image file: <đường dẫn tới mat-la.png> (open it with the Read tool).
Do not open, list or search any other file or folder, and do not use the web: the test is
only valid if you judge from the pixels alone.

The image shows <n> numbered icons from a set about <bộ này nói về gì, không nêu tên từng icon>.
Each is shown at its real size of <cỡ> px, enlarged 3× with hard pixels so you see exactly
what a user sees.

For each number, answer in Vietnamese, one line each:
`<số>. <bạn thấy gì: càng cụ thể càng tốt> · chắc chắn: cao/vừa/thấp · <nếu dễ nhầm: trông giống cái gì khác>`

Then, in at most 5 lines: which icons were hardest to read and why (what shape, colour or
clutter got in the way). Be honest and blunt; a wrong or vague guess is useful information.
```

## Giới hạn

Người đoán là một mô hình, không phải người địa phương: nó nhận ra hình dạng khá tốt nhưng không thay được người Ê Đê nhìn hoa văn Ê Đê. Mắt lạ trả lời câu "có đọc ra không"; câu "có đúng với văn hoá không" vẫn cần nguồn và người trong cuộc.
