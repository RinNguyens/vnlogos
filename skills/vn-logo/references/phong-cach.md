# Sáu phong cách logo và icon

Thiết kế logo, icon cho di sản là tinh giản một kiến trúc phức tạp thành một tín hiệu đọc ra ngay. Ở 16–48 px hay trên danh thiếp, chi tiết rườm rà bết lại. Phong cách là **cách tinh giản**; nó không thay được điền dã. Chọn phong cách xong vẫn phải vẽ đúng **một công trình có thật**, đúng cấu trúc của nó.

## Chọn phong cách

| Phong cách | Mạnh ở | Cỡ hợp | Rủi ro | Trong vnlogos |
|---|---|---|---|---|
| Nét đơn | Sạch, đồng bộ cả bộ lớn | 16–32 px | Nét mảnh mờ trên màn hình độ phân giải thấp | Line icon (skill `vn-icon`) |
| Hình học | Cân đối, bền | Mọi cỡ | Cứng, mất chất thơ | Logo thương hiệu mới, app |
| Không gian âm | Ấn tượng mạnh, thông minh | Trên 48 px | Hình ẩn mất khi thu nhỏ | Logo sự kiện, điểm đến |
| Mảng đặc phân lớp | Nổi trên mọi nền | 24–64 px | Bết khối nếu thiếu khe | Icon trạng thái, sticker |
| Huy hiệu, ấn triện | Trọn bố cục, chất lưu niệm | Trên 40 px | Nhồi chữ, chi tiết vào khung nhỏ | Con dấu, tem đặc sản |
| Nét cọ, khắc gỗ | Giàu bản sắc | Trên 48 px | Khó đồng bộ thành bộ UI | Logo quán, trà, cà phê; tranh |

Đã thử cả sáu lối trên Khuê Văn Các (11/2026):
- **Còn đọc ở 16 px:** nét đơn, hình học.
- **Thành cục ở 24 px:** không gian âm, ấn triện.
- **Mất nét dưới 48 px:** nét cọ.
- **Còn đọc ở 48 px:** khắc gỗ, nhờ màu.

## 1. Nét đơn (monoline)

- **Kỹ thuật:**
  - một độ dày nét cho cả hệ (line icon của vnlogos: 1,75 trên lưới 24);
  - bỏ hết mảng đặc, bóng, hoạ tiết nhỏ (rồng phượng trên mái); chỉ giữ dáng ngoài và khung kết cấu chính.
- **Đầu nét, góc nối:**
  - đầu tròn, góc tròn: thân thiện, cho app và bản đồ;
  - đầu vuông, góc nhọn: trang nghiêm, cứng cáp, cho đền miếu, di tích tưởng niệm;
  - dùng một kiểu cho cả bộ.
- **Ví dụ đúng cấu trúc:**
  - **Chùa Một Cột:** đài vuông **một mái**, bốn góc uốn cong, trên một cột đá giữa hồ vuông. Không phải hai tầng mái (Wikipedia: đài Liên Hoa mỗi cạnh 3 m, mái cong, dựng trên cột cao 4 m).
  - **Khuê Văn Các:** hai tầng mái. Cửa tròn nằm **dưới mái hạ**, trên lan can. Dưới cùng là hai trụ gạch.
  - **Cầu Vàng:** một dải cầu cong vắt qua hai bàn tay đá.
- **Ứng dụng:** bộ icon UI du lịch, bản đồ, thẻ danh mục, biển chỉ dẫn.

## 2. Hình học hoá

- **Kỹ thuật:**
  - ép hình về tròn, vuông, tam giác, cung đồng tâm;
  - đặt **lưới dựng** trước khi vẽ: góc cố định 30°, 45°, 60°, một vài vòng tròn tỷ lệ (0,5; 0,382; 0,236 cạnh khung);
  - mọi mái cong cắt từ cung tròn **cùng một bán kính**;
  - một bán kính bo góc cho mọi khối.
- **Giữ chất thơ:** để lại **một** chi tiết không hình học, như đầu đao vểnh hay nan cửa toả. Hình học toàn phần thì di sản nào cũng giống nhau.
- **Ví dụ:**
  - Khuê Văn Các: cửa tròn làm tâm bố cục, nan toả theo 45°, bốn trụ vuông.
  - **Vịnh Hạ Long:** núi đá vôi là **tháp vách đứng, đỉnh tròn, chân có ngấn nước xói lõm vào**. Ba tam giác bo đỉnh thì thành núi chung chung, không còn là Hạ Long.
- **Ứng dụng:** logo thương hiệu hiện đại, lữ hành, app công nghệ.
- Lưới dựng chỉ để trình bày trong trang hướng dẫn; bản giao không có lưới.

## 3. Không gian âm, lồng ghép

- **Kỹ thuật:**
  - chọn một mảng đặc lớn bao ngoài: chữ cái đầu, nón lá, giọt nước, đĩa tròn;
  - khoét hình công trình vào trong (Boolean Subtract), để mắt tự đọc ra hình thứ hai;
  - trong SVG: một path kép, `fill-rule="evenodd"`. Các lỗ không được chồng lên nhau. Lỗ chồng nhau thì phải gộp trước, hoặc vẽ hình khoét bằng màu nền.
- **Ý nghĩa hai lớp phải có thật:**
  - Khuê Văn Các: đĩa tròn là sao Khuê, gác khoét vào đĩa, cửa tròn để đặc lại thành ngôi sao. Ý này có nguồn: cửa và nan tượng trưng sao Khuê và tia sáng.
  - Hà Nội: chữ H, thanh ngang khoét thành Tháp Rùa (tháp ba tầng) soi bóng.
  - Huế: nón lá đặc, phần trống dưới vành thành cầu Trường Tiền (sáu vài, vòm thép).
- **Ứng dụng:** logo sự kiện văn hoá, thương hiệu điểm đến. Luôn kèm một bản đơn giản cho cỡ dưới 48 px.

## 4. Mảng đặc phân lớp (solid, duotone)

- **Kỹ thuật:**
  - không nét viền, chỉ mảng đặc;
  - tiền cảnh 100%, hậu cảnh khoảng 40%;
  - giữa các lớp **bắt buộc có khe thở 1,5–3 px**;
  - khe phải là khe thật (hai mảng tách nhau, hoặc khoét bằng evenodd), không vẽ viền màu nền đè lên: bản một màu và bản trên nền khác màu sẽ lộ viền;
  - khoét cửa, khe lan can, khe giữa các tầng mái để mảng đặc không dính thành một cục.
- **Ví dụ:**
  - Ruộng bậc thang Mù Cang Chải: 4–5 dải cong chồng nhau, đậm xuống nhạt, ngăn bằng khe sáng.
  - Nhà thờ Đức Bà Sài Gòn: hai tháp chuông đặc, khoét cửa vòm và hoa hồng.
- **Hậu cảnh:** tán cây là **cụm khối tròn chồng nhau**. Khối đáy phẳng thành bia mộ.
- **Ứng dụng:** icon đang chọn trên thanh điều hướng, sticker, thẻ quà tặng.

## 5. Huy hiệu, ấn triện

- **Kỹ thuật:**
  - gói biểu tượng vào khung khép kín: tròn, khiên, lục giác, tem bưu chính răng cưa, vuông viền dày kiểu ấn;
  - khung giữ cân bằng cho công trình **bất đối xứng**: Cầu Rồng, thuyền buồm Hạ Long, Gành Đá Đĩa.
- **Không chữ Hán, Nôm** khi chưa có người đọc kiểm. Thay chữ bằng hồi văn, vạch đứt, hay hình.
- **Ví dụ:**
  - Hội An: khung tròn chia đôi; nửa trên mái ngói âm dương và đèn lồng, nửa dưới ba gợn sóng sông Hoài.
  - Huế: khung vuông viền dày, Ngọ Môn đối xứng theo trục dọc.
- **Rủi ro:** nhồi chữ và chi tiết. Ở 24 px khung chiếm hết chỗ, hình bên trong mất. Con dấu chỉ dùng từ 40 px.
- **Ứng dụng:** huy hiệu thành tích, tem đặc sản, dấu hộ chiếu du lịch, con dấu món ăn.

## 6. Nét cọ và khắc gỗ

- **Nét cọ:**
  - nét thanh đậm biến thiên mạnh, nhấn vào, phình ra, nhấc lên với đuôi xước khô (phi bạch);
  - 1–3 nét chính, tối đa vài nét phụ.
- **Khắc gỗ kiểu Đông Hồ:**
  - bản màu khoáng in trước: đỏ son, vàng hoè, xanh chàm, nâu; nền giấy điệp có ánh;
  - bản nét đen in sau, mép dao không đều;
  - vết dao ngắn, so le, chỉ ở một phía.
  - Chép ngữ pháp của dòng tranh, không chép một bức tranh cụ thể.
- **Bẫy riêng của lối này** (rất dễ thành Nhật hay Trung):
  - **Chấm tròn đỏ cạnh nét cọ** là mặt trời kiểu Nhật. Vòng tròn một nét là ensō Thiền tông Nhật.
  - **Hai nét ngang trên hai cột** là cổng torii. Mái Việt phải vểnh **hai đầu**, có hai tầng hay khối gác ở giữa, kèm một chi tiết riêng (cửa tròn có tia của Khuê Văn Các).
  - Nét cọ mái võng sâu ở giữa thành cái bát. Mái là đường nóc gần phẳng, chỉ cong ở hai đầu đao.
  - Bản sắc Việt của lối này: thư pháp chữ Quốc ngữ, tranh khắc Đông Hồ, Hàng Trống. Đừng mượn thiền hoạ Nhật hay thuỷ mặc Trung Hoa.
- **Ví dụ:** Ngũ Hành Sơn, Hạ Long: hai nét cọ vút tạo núi đá. Đình làng: một nét ngang uốn, hất hai đầu thành mái đình.
- **Ứng dụng:** logo nhà hàng món Việt, trà, cà phê, khu nghỉ, lễ hội.

## Đọc hai bộ mẫu

**Ảnh 1: icon "chùa" đặc và viền.**
- Kỹ thuật tốt:
  - bản đặc có khe trắng tách các tầng mái (lối 4);
  - bản viền một độ dày, đầu tròn (lối 1).
- Nhưng công trình là **chùa chung chung kiểu Trung Hoa**: một bầu hồ lô trên nóc, mái vút gắt kiểu Trung Hoa, cửa vòm tròn ở giữa mặt tiền. Không thuộc công trình Việt nào.
- Mái đình chùa Việt thấp và xoè, đầu đao cong, trên nóc thường là lưỡng long chầu nguyệt chứ không phải một bầu đơn. Cửa tam quan là ô chữ nhật, hay cổng gạch vòm kiểu Văn Miếu.
- Bài học: phong cách đúng mà chủ thể chung chung thì vẫn là slop.

**Ảnh 2: bộ bóng đen "Vietnam landmarks" của stock.**
- Có công trình thật: cổng Văn Miếu, Khuê Văn Các có cửa tròn, tháp nhiều tầng, nhà thờ hai tháp.
- Lỗi:
  - **lá cờ đỏ sao vàng đặt giữa làm một "danh thắng"** để lấp chỗ trống: cờ không phải di sản; luật của skill là chỉ vẽ cờ đỏ trơn khi thật cần;
  - **thuyền mành buồm kiểu Trung Hoa** dùng làm dấu Việt Nam;
  - bóng phản chiếu dưới chân làm bẩn hình ở cỡ nhỏ;
  - mọi icon một kiểu bóng đen, nhiều chi tiết li ti (chóp, cửa sổ nhỏ) nên ở 48 px các tháp giống nhau;
  - mỗi icon một đường đất, một tỷ lệ.
- Bài học: bộ icon phải cùng đường đất, cùng tỷ lệ, mỗi icon khác nhau ở **dáng ngoài**, và không dùng biểu tượng quốc gia làm chất độn.

## Kiểm tra

1. Đã chọn phong cách theo cỡ dùng nhỏ nhất chưa (xem bảng)? Logo dùng nhiều cỡ thì có bản đơn giản cho dưới 48 px chưa?
2. Chủ thể có phải một công trình cụ thể, đúng cấu trúc theo ảnh và nguồn không (số tầng mái, vị trí cửa, số trụ)?
3. Có lộ dấu Trung Hoa hay Nhật không (bầu hồ lô, mái vút gắt, torii, ensō, chấm đỏ mặt trời)?
4. Lối 4: có khe giữa các lớp không? Lối 3: hình ẩn có ý nghĩa thật không, có bản cho cỡ nhỏ không?
5. Ấn triện: không chữ chưa kiểm, không nhồi chi tiết?
6. Cả bộ: cùng độ dày nét, cùng đường đất, cùng lưới; mỗi icon khác ở dáng ngoài?
7. Có chất độn không (cờ, mặt trời sau tháp, chim chữ V)?
