// Sizes come from the stand's drawing (lib/stand.ts) and codes made with dist/vietqr.js; the reading test
// used jsQR on drawn pictures, 40 a step (20 for the covered ones). 28 December 2026.
import { tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

export const en: GuideText = {
  intro: "A payment QR on the counter has one job: read on the first try, from where the customer stands. Size, the text inside the code, and where you put it decide that. The bank's logo does not.",
  body: `
<h2 id="size">Which size to print</h2>
<p>The <a href="../qr/">QR stand maker</a> prints A6, A5, or four A6 cards on one A4 sheet. In its plain design, this is how big the code comes out for a transfer with only an account number in it, which makes a grid of 37 by 37 dots:</p>
${tbl(["Print", "Code", "One dot", "Good for"], [
    ["Sticker with a 3 cm code", "3 cm", "0.8 mm", "A bill folder or a table corner, phone held right over it"],
    ["A6 (10.5 × 14.8 cm)", "5.5 cm", "1.5 mm", "The counter, customer within arm's reach"],
    ["A5 (14.8 × 21 cm)", "7.7 cm", "2.1 mm", "A food cart, or a customer standing behind a display case"],
  ])}
<p>DENSO WAVE, the company that invented the QR code, advises printing the code as large as the space allows, because bigger dots read more reliably. If you are unsure between two sizes, take the larger one.</p>
<p>You will see a rule online that a code should be a tenth of the scanning distance. We could not find who set it, so treat it as a rough start and test, as described below.</p>

<h2 id="dots">The text inside changes the dots</h2>
<p>A QR code grows more dots as it holds more. On the same card, more dots means each one is smaller:</p>
<!--fig:density-->
${tbl(["What the code holds", "Grid", "One dot on A6"], [
    ["Account number", "37 × 37", "1.5 mm"],
    ["Account number, fixed amount", "37 × 37", "1.5 mm"],
    ["Account number, amount, note \"Ca phe\"", "45 × 45", "1.2 mm"],
    ["The same, note in capitals \"CA PHE\"", "37 × 37", "1.5 mm"],
    ["Amount and \"Thanh toan don hang 12345\"", "49 × 49", "1.1 mm"],
  ])}
<p>The fourth row surprised us. QR has a compact mode for digits, capital letters and a few signs, and a plain VietQR transfer fits in it. A single lowercase letter pushes the whole code out of that mode, at least in the generator we use. So if you want a note on the stand, <b>type it in capitals</b> and keep it short.</p>
<p>To see what this does to a phone, we drew codes at different sizes, tilted and blurred them a little, and ran them through an open-source reader. It read every picture once a dot was 3 camera pixels wide. At 2 pixels it missed about one in five. In a frame 1,080 pixels wide, a 37-dot code filling a tenth of the width gets 2.9 pixels a dot, and a 49-dot code gets 2.2. Bank apps use their own readers and may do better or worse, but the direction is the same.</p>

<h2 id="print">Printing it</h2>
<ol>
<li><b>Print at 100%.</b> Choose "Actual size", not "Fit to page", or an A6 card may come out smaller.</li>
<li><b>Keep the white border.</b> The code needs an empty margin four dots wide on every side. Do not trim to the edge or let a frame touch it.</li>
<li><b>Dark on white.</b> Black on white paper is the safest. A pale brand colour or a photo behind the dots makes reading harder.</li>
<li><b>Nothing on top.</b> The stand uses error correction level M, which can repair about 15% of the code's data. In our test a white square over the middle was fine at 10% of the area and failed every time at 12%. A sticker, a clip or a big logo uses that up quickly.</li>
<li><b>Matt over gloss.</b> A shiny laminate throws the ceiling light back at the camera. If you need to wipe the card clean, use a matt film or a stand with an angle.</li>
</ol>

<h2 id="place">Where to put it</h2>
<ul>
<li>Stand where customers stand when they pay, take out a phone, and look for the code. If you have to lean over or move something, move the card.</li>
<li>Tilt it towards the customer. A card lying flat collects drips, coins and shadows.</li>
<li>Check it at your busiest hour. Morning sun and evening lamps are different problems.</li>
<li>Keep it within your sight. That is for the next section.</li>
</ul>

<h2 id="swap">Watch for a code pasted over yours</h2>
<p>In September 2026, Tuổi Trẻ reported that police in Phước An commune, Đồng Nai, stopped a man carrying 90 photocopies of his own QR code, with glue and tape. He told them he had stuck it over the codes of market stalls and had taken about 20 million đồng from customers who did not check the name.</p>
<p>Three habits make this hard:</p>
<ol>
<li>Print the account holder's name in large letters under the code, so a customer can compare it with the name in the app. The stand maker puts the name there once you fill it in.</li>
<li>Run a finger over the card every morning. A pasted sticker has an edge.</li>
<li>Look for the money in your own bank app, not on the customer's screen.</li>
</ol>

<h2 id="test">Test before you trust it</h2>
<ol>
<li>Print one copy and put it in its real place.</li>
<li>Scan it with two phones, one of them old, and with two different bank apps.</li>
<li>Read the bank, the name and the number on screen, digit by digit.</li>
<li>Send a small amount and wait until it arrives in the right account.</li>
<li>Try again at night with the shop lights on.</li>
</ol>
<p>Only then print the rest. If it fails at step 2, go up one size before changing anything else.</p>
<p>If you already have a QR from your bank or wallet, you can upload its picture to the <a href="../qr/">stand maker</a>. It reads the account from the picture, or prints your code exactly as it is. What you type stays in your browser. If you want to build the code yourself, the <a href="../vietnam/#vietqr">Vietnam guide</a> explains what each part of a VietQR string means.</p>
`,
  sources: [
    ["DENSO WAVE, the four-dot margin and the size of a code", "https://www.qrcode.com/en/howto/code.html"],
    ["DENSO WAVE, dot size and reading", "https://www.qrcode.com/en/howto/cell.html"],
    ["DENSO WAVE, error correction (level M, 15%)", "https://www.qrcode.com/en/about/error_correction.html"],
    ["Tuổi Trẻ, 9 September 2026, QR codes pasted over at market stalls (Vietnamese)", "https://tuoitre.vn/dong-nai-bat-thanh-nien-dan-de-ma-qr-o-sap-cho-chiem-doat-tien-khach-chuyen-khoan-100260909144845646.htm"],
  ],
}

export const vi: GuideText = {
  intro: "Bảng QR trên quầy chỉ có một việc: quét một lần là nhận, từ đúng chỗ khách đứng. Cỡ in, nội dung bên trong mã và chỗ đặt quyết định chuyện đó. Logo ngân hàng thì không.",
  body: `
<h2 id="size">In cỡ nào</h2>
<p><a href="../qr/">Trang tạo bảng QR</a> in được khổ A6, A5, hoặc bốn tấm A6 trên một tờ A4. Với mẫu gọn, đây là cỡ mã khi chỉ có số tài khoản bên trong, tức một lưới 37 × 37 chấm:</p>
${tbl(["Bản in", "Mã", "Một chấm", "Hợp với"], [
    ["Tem có mã 3 cm", "3 cm", "0,8 mm", "Bìa kẹp hoá đơn, góc bàn, đưa máy sát vào quét"],
    ["A6 (10,5 × 14,8 cm)", "5,5 cm", "1,5 mm", "Quầy thu ngân, khách đứng trong tầm tay"],
    ["A5 (14,8 × 21 cm)", "7,7 cm", "2,1 mm", "Xe đẩy, hoặc khách đứng sau tủ kính"],
  ])}
<p>DENSO WAVE, công ty phát minh ra mã QR, khuyên in mã to hết mức chỗ trống cho phép, vì chấm càng to càng dễ đọc. Phân vân giữa hai cỡ thì lấy cỡ lớn hơn.</p>
<p>Trên mạng có quy tắc nói mã nên bằng một phần mười khoảng cách quét. Mình không tìm được ai đặt ra quy tắc này, nên chỉ coi nó là điểm bắt đầu, rồi quét thử như ở cuối bài.</p>

<h2 id="dots">Nội dung bên trong làm thay đổi số chấm</h2>
<p>Mã QR chứa càng nhiều thì càng nhiều chấm. Trên cùng một tấm bảng, nhiều chấm hơn nghĩa là mỗi chấm nhỏ đi:</p>
<!--fig:density-->
${tbl(["Mã chứa gì", "Lưới", "Một chấm trên A6"], [
    ["Số tài khoản", "37 × 37", "1,5 mm"],
    ["Số tài khoản, số tiền cố định", "37 × 37", "1,5 mm"],
    ["Số tài khoản, số tiền, nội dung \"Ca phe\"", "45 × 45", "1,2 mm"],
    ["Như trên, nội dung viết hoa \"CA PHE\"", "37 × 37", "1,5 mm"],
    ["Số tiền và \"Thanh toan don hang 12345\"", "49 × 49", "1,1 mm"],
  ])}
<p>Dòng thứ tư làm mình bất ngờ. Mã QR có một chế độ gọn cho chữ số, chữ in hoa và vài ký hiệu, và một mã VietQR cơ bản nằm vừa trong đó. Chỉ cần một chữ thường là cả mã rơi khỏi chế độ này, ít nhất là với bộ tạo mã mình dùng. Nên nếu muốn có nội dung chuyển khoản trên bảng, hãy <b>gõ chữ in hoa</b> và viết ngắn.</p>
<p>Để xem điều này ảnh hưởng tới điện thoại ra sao, mình vẽ mã ở nhiều cỡ, xoay nghiêng và làm mờ nhẹ, rồi cho một bộ đọc mã nguồn mở đọc. Khi mỗi chấm rộng 3 điểm ảnh, nó đọc được mọi hình. Ở mức 2 điểm ảnh, khoảng năm hình thì trượt một. Trong khung hình rộng 1.080 điểm ảnh, mã 37 chấm chiếm một phần mười bề ngang được 2,9 điểm ảnh mỗi chấm, còn mã 49 chấm chỉ được 2,2. App ngân hàng có bộ đọc riêng, có thể tốt hơn hoặc kém hơn, nhưng chiều hướng thì giống nhau.</p>

<h2 id="print">Khi in</h2>
<ol>
<li><b>In đúng 100%.</b> Chọn "Kích thước thật" (Actual size), đừng chọn "Vừa trang" (Fit), nếu không tấm A6 có thể bị nhỏ lại.</li>
<li><b>Giữ viền trắng.</b> Mã cần một khoảng trống rộng bốn chấm ở cả bốn phía. Đừng cắt sát mép hay để khung chạm vào.</li>
<li><b>Đậm trên trắng.</b> Mực đen trên giấy trắng là an toàn nhất. Màu nhạt hoặc ảnh nằm sau các chấm làm mã khó đọc hơn.</li>
<li><b>Không che gì lên mã.</b> Bảng dùng mức sửa lỗi M, khôi phục được khoảng 15% dữ liệu của mã. Khi mình thử đặt một ô trắng lên giữa, che 10% diện tích thì vẫn đọc được, che 12% thì lần nào cũng hỏng. Một miếng tem, cái kẹp hay logo to sẽ dùng hết phần dự phòng đó rất nhanh.</li>
<li><b>Chọn bề mặt mờ.</b> Ép plastic bóng sẽ hắt đèn trần vào camera. Cần lau chùi thì dùng màng mờ, hoặc đế đặt nghiêng.</li>
</ol>

<h2 id="place">Đặt ở đâu</h2>
<ul>
<li>Đứng đúng chỗ khách đứng khi trả tiền, rút điện thoại ra và tìm mã. Nếu phải chồm người hoặc dời đồ thì hãy chuyển chỗ tấm bảng.</li>
<li>Nghiêng bảng về phía khách. Bảng nằm bẹp trên bàn sẽ hứng nước, tiền lẻ và bóng tay.</li>
<li>Xem lại vào giờ đông nhất. Nắng sáng và đèn tối gây ra hai kiểu khó khác nhau.</li>
<li>Để trong tầm mắt của bạn. Lý do nằm ở phần tiếp theo.</li>
</ul>

<h2 id="swap">Coi chừng mã bị dán đè</h2>
<p>Tháng 9/2026, báo Tuổi Trẻ đưa tin Công an xã Phước An (Đồng Nai) phát hiện một thanh niên mang theo 90 bản photo mã QR của chính mình, cùng hồ dán và băng keo. Người này khai đã dán đè lên mã của các sạp ở chợ và lấy khoảng 20 triệu đồng từ những khách không kiểm tra tên người nhận.</p>
<p>Ba thói quen khiến chuyện này khó xảy ra:</p>
<ol>
<li>In tên chủ tài khoản thật to dưới mã, để khách so với tên hiện trong app. Trang tạo bảng QR đặt sẵn tên ở đó khi bạn điền.</li>
<li>Mỗi sáng lướt ngón tay qua tấm bảng. Tem dán đè sẽ có mép.</li>
<li>Xem tiền vào ở app ngân hàng của bạn, đừng xem trên màn hình của khách.</li>
</ol>

<h2 id="test">Quét thử rồi hãy tin</h2>
<ol>
<li>In một tấm và đặt vào đúng chỗ sẽ dùng.</li>
<li>Quét bằng hai điện thoại, trong đó có một máy cũ, và hai app ngân hàng khác nhau.</li>
<li>Đọc ngân hàng, tên và từng chữ số tài khoản trên màn hình.</li>
<li>Chuyển thử một khoản nhỏ, chờ tới khi tiền vào đúng tài khoản.</li>
<li>Thử lại buổi tối khi quán bật đèn.</li>
</ol>
<p>Xong hết mới in thêm. Nếu trượt ở bước 2 thì tăng lên một cỡ trước khi đổi thứ khác.</p>
<p>Nếu đã có mã QR của ngân hàng hoặc ví, bạn tải ảnh đó lên <a href="../qr/">trang tạo bảng QR</a>. Trang đọc số tài khoản từ ảnh, hoặc in lại đúng mã của bạn. Những gì bạn nhập nằm lại trong trình duyệt. Còn nếu muốn tự tạo mã, <a href="../vietnam/#vietqr">trang hướng dẫn về Việt Nam</a> giải thích từng phần trong chuỗi VietQR.</p>
`,
  sources: [
    ["DENSO WAVE, khoảng trống bốn chấm và cách tính cỡ mã (tiếng Anh)", "https://www.qrcode.com/en/howto/code.html"],
    ["DENSO WAVE, cỡ chấm và khả năng đọc (tiếng Anh)", "https://www.qrcode.com/en/howto/cell.html"],
    ["DENSO WAVE, mức sửa lỗi: mức M là 15% (tiếng Anh)", "https://www.qrcode.com/en/about/error_correction.html"],
    ["Tuổi Trẻ, 9/9/2026, dán đè mã QR ở sạp chợ", "https://tuoitre.vn/dong-nai-bat-thanh-nien-dan-de-ma-qr-o-sap-cho-chiem-doat-tien-khach-chuyen-khoan-100260909144845646.htm"],
  ],
}
