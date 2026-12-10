# Chữ tiếng Việt trong logo

Chữ là chỗ logo Việt hay hỏng nhất: dấu lệch kiểu vì font dự phòng, dấu chồng chạm dòng trên, chữ hoa mất dấu, sai chính tả tên riêng.

## Chọn font

- Kiểm font có đủ chữ Việt **trước** khi thích nó:

  ```bash
  python3 <skill>/scripts/chu.py --font Font.ttf --check
  ```

  Script đếm đủ 178 chữ (thường, hoa, mọi dấu thanh trên mọi nguyên âm, ă â đ ê ô ơ ư). Thiếu một chữ thì trình duyệt hay máy in sẽ lấy chữ đó từ font khác, dấu lệch kiểu. Font đẹp mà thiếu thì bỏ, hoặc chỉ dùng khi tên không chứa chữ thiếu và không bao giờ đổi tên.
- Font hỗ trợ tốt tiếng Việt, giấy phép mở (OFL, kiểm lại trên trang của font trước khi dùng): Be Vietnam Pro, Lexend, Inter, Montserrat, Nunito, Roboto, Playfair Display, Lora, Fraunces, Noto Sans, Noto Serif.
- Ghi **tên font, phiên bản, giấy phép, nơi tải** vào phần giao. Font thương mại thì khách phải có giấy phép dùng trong logo; nói rõ nếu chưa biết.
- Một logo dùng tối đa hai họ font (wordmark và chữ phụ), thường là một.

## Dấu

- Dấu không được chạm chữ trên hay dưới. Với chữ hoa có dấu chồng (Ấ, Ầ, Ẩ, Ẫ, Ậ, Ế, Ồ, Ổ, Ỗ, Ộ, Ớ, Ờ, Ở, Ỡ, Ợ, Ứ, Ừ, Ử, Ữ, Ự), chừa đủ khoảng phía trên trong lockup và vùng an toàn.
- Dấu hỏi và dấu ngã phải phân biệt được ở cỡ nhỏ nhất của wordmark. Nheo mắt ở 16–24 px chiều cao chữ.
- Dấu móc của ơ, ư phải gắn vào thân chữ, không lơ lửng.
- Font tự vẽ hay chỉnh tay chữ cái: dấu theo cùng độ dày nét và cùng góc với chữ.
- **Không bỏ dấu cho gọn** trừ khi khách chọn tên không dấu một cách có chủ ý (thương hiệu ra nước ngoài). Khi đó vẫn giữ một bản có dấu cho thị trường trong nước, và hỏi trước.

## Đổi chữ thành path

File giao không có `<text>`: máy người xem không có font thì chữ đổi kiểu, dấu lệch.

```bash
python3 <skill>/scripts/chu.py --font BeVietnamPro-Bold.ttf --text "Phin Sớm" --out wordmark.svg
```

- Văn bản được chuẩn hoá NFC trước, nên "ớ" là một chữ dựng sẵn. Font thiếu glyph thì script dừng và không ghi file.
- Script không đọc bảng kern của font. Chỉnh khoảng chữ bằng tay: `--tracking 10` (cả từ, phần nghìn cỡ chữ), `--kern "Ph:-20,n S:10"` (từng cặp). Nhìn bản render ở cỡ lớn và cỡ nhỏ rồi chỉnh; cặp hay hở là chữ hoa với chữ thường (Ph, Ta, Vă, Tr), cặp hay dính là rn (thành m), cl (thành d).
- Giữ lại lệnh đã chạy (font, cỡ, tracking, kern) trong ghi chú giao, để sửa sau này ra đúng như cũ. Đó là "bản có chữ sống" của logo.
- Cần cấu hình phức tạp hơn (ligature, ký tự thay thế, chữ viết tay) thì vẽ path bằng tay hoặc trong trình vẽ vector, rồi xuất SVG phẳng.

## Chính tả và cách viết

- Tên riêng viết hoa chữ đầu mỗi âm tiết theo cách khách dùng: Phở Thìn, Bánh Mì Phượng, Hội An. Không "HÀ NỘi", không "Ha Noi" khi khách không yêu cầu.
- Kiểm từng chữ có dấu trên bản render cuối cùng, so với tên khách viết.
- Chữ Hán, Nôm chỉ dùng khi có người đọc kiểm tra và khách thật sự muốn. Thư pháp chữ Quốc ngữ (chữ viết bút lông) là lựa chọn có bản sắc Việt tốt hơn.

## Hai thứ dễ bị đọc nhầm

- Ghép chữ cái với hình (chữ P thành cái phin, chữ H thành Tháp Rùa) phải còn đọc được chữ: thử đọc tên khi che hình đi, và nhận ra hình khi che tên đi.
- Đặt wordmark tên Việt có dấu trong khung tròn hay cung tròn (con dấu): dấu trên cung bị xoay, dễ thành vết bẩn. Dùng cỡ lớn hơn chữ thường một bậc, hoặc để tên nằm ngang dưới khung.
