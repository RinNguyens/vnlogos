# Điền dã: tra cứu trước khi vẽ

Mục tiêu: hiểu chủ thể đủ để vẽ nó như người địa phương nhớ về nó. Kết quả là một hồ sơ theo `assets/ho-so-mau.md`.

## Thứ tự nguồn

**Chữ (sự kiện, năm, danh hiệu):**
1. Văn bản pháp luật, quyết định xếp hạng di tích, danh mục di sản phi vật thể quốc gia (Bộ VHTTDL, Cục Di sản văn hoá).
2. UNESCO (whc.unesco.org, ich.unesco.org) cho di sản thế giới.
3. Cổng thông tin điện tử của tỉnh, bảo tàng tỉnh, Bảo tàng Dân tộc học Việt Nam, Bảo tàng Mỹ thuật Việt Nam.
4. Báo Nhân Dân, VnExpress, Tuổi Trẻ, báo địa phương: tốt cho mô tả và ảnh, nhưng hay chép sai năm, nên đối chiếu.
5. Wikipedia: chỉ để định hướng và lấy nguồn của nó, không trích làm nguồn cuối.

Ít nhất hai nguồn độc lập khớp nhau cho mỗi con số. Vênh thì ghi khoảng ("thế kỷ XI") hoặc bỏ con số. Không ghi danh hiệu chưa tìm thấy văn bản. Ghi lại câu hay bị viết sai (ví dụ: cầu Long Biên không do Gustave Eiffel thiết kế).

Tỉnh thành: Việt Nam có 34 tỉnh, thành từ 1/7/2025 (Nghị quyết 202/2025/QH15). Ghi cả tỉnh mới và tỉnh cũ, vì người xem còn quen tên cũ.

**Hình (để vẽ):**
1. Ảnh chụp thật nhiều góc: Wikimedia Commons, ảnh báo chí, trang di tích, ảnh người dân đăng (Google Maps, mạng xã hội) cho thấy hiện trạng thật.
2. Hiện vật bảo tàng có niên đại cho hoa văn, trang phục, đồ vật.
3. Bản vẽ kiến trúc, mặt đứng, mặt bằng nếu có.
4. Video lễ hội, nghề thủ công cho động tác và đạo cụ.

Không dùng làm tham chiếu: ảnh AI, ảnh stock dàn dựng (người mẫu mặc "trang phục dân tộc" sai), tranh vẽ lại của người khác, ảnh đã chỉnh màu quá tay.

## Cách xem ảnh

Đường nhanh nhất tới ảnh thật có nơi, ngày, giấy phép là API của Wikimedia Commons, ví dụ:

```
https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=c%E1%BA%A7u%20kh%E1%BB%89&gsrlimit=20&prop=imageinfo&iiprop=url|extmetadata&format=json
```

Commons API hay trả lỗi 429 khi nhiều người cùng tra: khi đó tìm ảnh báo chí qua Bing Images hoặc WebSearch, lấy đường dẫn ảnh gốc thay vì xem ảnh xem trước, và loại ảnh do AI vẽ (hay gặp ở ảnh bìa YouTube). Khi vẽ song song, mỗi người mở tab trình duyệt riêng. Mỗi lần render đặt tên file mới, vì trình xem có thể giữ ảnh cũ.

Rồi mở từng trang ảnh bằng trình duyệt trong app để nhìn tận mắt (screenshot, zoom). Ngoài Commons, dùng WebSearch tìm ảnh báo chí và trang di tích. Hai điều cần nhớ:
- **Tên file và chú thích có thể sai**: một file tên "Cau khi.jpg" hoá ra là cầu bê tông. Tin vào cái mắt thấy, không tin tên file.
- **Phân biệt bản đời thường với bản dựng cho du lịch** (cầu khỉ hai tay vịn ở khu du lịch khác cầu khỉ dân dùng một tay vịn). Vẽ theo bản đời thường, trừ khi đề yêu cầu khác.

### Giao việc tìm ảnh cho một agent phụ

Tìm và chụp ảnh tốn nhiều lượt nhưng không cần mắt nghề. Nếu agent của bạn gọi được agent phụ (subagent, nên dùng model rẻ và nhanh), giao phần này theo khuôn `assets/brief-anh.md`. Người vẽ giữ phần cần mắt nghề: đặt câu hỏi và tự kiểm ảnh quyết định.

- **Khi nào:** mỗi chủ thể cần từ 3 ảnh trở lên; với một bộ nhiều chủ thể, mỗi agent một chủ thể (hay 2–4 chủ thể cùng vùng), gọi cùng lúc để chạy song song. Xem lại một ảnh đã biết đường dẫn thì tự làm.
- **Lời dặn:** tên riêng và nơi chốn; 2–5 câu hỏi **đếm được hoặc chỉ vị trí**, lấy từ bẫy của chủ thể; số ảnh tối thiểu; một câu hỏi mở "có chi tiết nào lạ chỉ nơi này có không".
- **Sau báo cáo:** đọc nó như giả thuyết; tự mở 2–3 ảnh trả lời câu hỏi quyết định dáng rồi mới ghi vào hồ sơ; câu nào "thấp" hay ảnh vênh nhau thì hỏi tiếp chính agent đó.
- **Không giao:** kết luận về văn hoá (đúng dân tộc, đúng nhóm, đúng dịp), chọn dấu nhận diện, sự kiện cần hai nguồn khớp nhau.

Những gì đã thấy khi giao việc này:
- Agent phụ trả lời đúng câu đã hỏi nhưng **bỏ sót chi tiết lạ** không ai hỏi (Tháp Rùa: không nhắc cửa tròn ở tầng trên cùng). Luôn tự mở ảnh.
- Agent phụ có thể **gắn nhầm ảnh** của công trình bên cạnh (ảnh Po Nagar ghi là Pô Sah Inư; nhà sàn hồ Lắk ghi là "nhà M'Nông"). Đối chiếu từng ảnh mình dùng.
- Agent phụ có thể **ghi sai màu** của dấu nhận diện số 1 (bánh đa cua "vàng nâu nhạt", ảnh là nâu đỏ). Màu thì tự nhìn.
- Nhiều ảnh "quán ăn" là ảnh studio hay ảnh khách sạn dựng. Ưu tiên ảnh người dân, ảnh báo có ngày.
- Nhiều agent dùng chung một trình duyệt thì tab bị chuyển qua lại: mỗi agent mở tab riêng.

Với mỗi ảnh, ghi:
- Nhìn từ đâu, chụp năm nào nếu biết (công trình có thể đã trùng tu, đổi màu).
- Các khối chính và tỷ lệ (mái chiếm bao nhiêu chiều cao, số tầng, số cửa, số cột).
- Chi tiết đặc trưng chỉ ở đây mới có.
- Màu thật của vật liệu dưới ánh sáng thường.

Đếm những thứ đếm được: số tầng tháp, số gian, số nhịp cầu, số cánh sao trên mặt trống. Vẽ sai số đếm được là lỗi người địa phương thấy ngay.

## Dấu nhận diện và bẫy

**Dấu nhận diện** là 3–5 đặc điểm mà bỏ đi thì người địa phương không nhận ra nữa. Xếp theo thứ tự quan trọng. Dấu số 1 phải sống sót ở cỡ nhỏ nhất.

Ví dụ:
- Chùa Một Cột: một gian vuông mái cong đặt trên **một cột** giữa hồ vuông. (Dấu số 1: một cột. Mái cong mà nhiều cột là sai.)
- Nhà rông Ba Na: mái cao vút hình lưỡi rìu, sàn cao. (Mái là tất cả.)
- Chợ nổi: ghe xuồng và **cây bẹo** treo mẫu hàng. (Không có cây bẹo thì chỉ là cái thuyền.)

**Bẫy** là những chỗ dễ trượt:
- Lẫn với văn hoá láng giềng: mái chùa Trung Hoa, chùa Thái, đền Nhật, hoa anh đào.
- Lẫn giữa các dân tộc hay các vùng trong nước: khăn, váy, hoa văn của nhóm này gán cho nhóm khác; nón quai thao Bắc Ninh khác nón lá bài thơ Huế.
- Sai thời kỳ: vẽ công trình theo hiện trạng sau trùng tu khi người dùng muốn dáng cổ, hoặc ngược lại.
- Tưởng tượng chi tiết không có (thêm đèn lồng, thêm rồng, thêm mây).

## Khi không chắc

Ghi vào hồ sơ mục "Còn nghi", nói với người dùng. Không lấp chỗ trống bằng phỏng đoán. Gợi ý người dùng hỏi người ở vùng đó, nghệ nhân, hoặc bảo tàng. Một câu "chưa chắc" đáng tin hơn một chi tiết bịa ra.
