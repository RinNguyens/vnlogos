// The numbers here are a snapshot of 28 December 2026, measured from the logo files (bank-colours.json).
import { blk, tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

const CODE = `import { BankLogo } from "vnlogos/react"

// One colour, for a dark header or footer
<BankLogo bank="vcb" variant="mono" tint="#fff" height={24} />

// Full colour on a white plate, for a list of banks to pay with
<span style={{ background: "#fff", borderRadius: 10, padding: "8px 12px" }}>
  <BankLogo bank="vcb" height={24} />
</span>`

export const en: GuideText = {
  intro: "Most bank logos are drawn for white paper. Turn on dark mode and some of them lose a word, a symbol, or nearly everything. We measured which ones, and tried the usual fixes.",
  body: `
<h2 id="how-bad">How many logos have a problem</h2>
<p>We placed 74 bank, e-wallet and finance logos on <code>#121212</code>, the dark grey Google's Material codelab describes as the typical base of a dark theme. Then we measured how much of each logo has a contrast below 3:1 against it. That ratio is the minimum accessibility guidelines ask of icons and controls, so it is a fair line for "hard to see".</p>
<ul>
<li>33 of the 74 logos lose at least half of their area.</li>
<li>6 lose more than 90%: ACB, BVBank, LPBank, MBV, Bank of China (Hong Kong) and Mirae Asset Finance.</li>
<li>25 lose almost nothing, among them VPBank, VIB, Sacombank and Citibank.</li>
</ul>
${tbl(["Logo", "Area below 3:1 on #121212", "What goes missing"], [
    ["BVBank", "95%", "Nearly the whole navy wordmark"],
    ["ACB", "93%", "The letters; only the light blue centre stays"],
    ["VietinBank", "90%", "The word and most of the symbol"],
    ["Vietcombank", "76%", "The name; the lighter part of the symbol stays"],
    ["BIDV", "75%", "The four letters; the yellow flower stays"],
    ["TPBank", "60%", "The purple name; the orange triangle stays"],
    ["Techcombank", "26%", "Only the word \"BANK\", which is worse than it sounds"],
  ])}
<p>Look at the last row. A quarter of the area is not much, yet the logo now reads "TECHCOM". A percentage tells you where to look, but someone still has to look.</p>

<h2 id="main-colour">Checking the brand colour is not enough</h2>
<p>A quick test is to take the brand's main colour and compute its contrast. It misses cases like Techcombank, whose red passes 3:1 while the end of its name disappears. MSB is the same: the red symbol passes and the black letters go.</p>
<p>There is also no colour that works everywhere. The contrast between white and <code>#121212</code> is about 18.7:1, and the best a single colour can do against both at once is the square root of that, about 4.3:1. No logo colour can reach 4.5:1 on a white page and on a dark page. If your app has both themes, you need two treatments.</p>

<h2 id="fixes">Three fixes, side by side</h2>
<!--fig:dark-->
<p><b>1. A white plate.</b> Put the original logo on a white rounded box. The colours stay true, every logo works, and a list of banks looks even. The price is a bright patch on a dark screen. This is the safe choice for payment lists, where people look for a logo they know.</p>
<p><b>2. One light colour.</b> Draw the whole logo in white. It suits a footer, a partner strip or a loading screen. It also removes the colour people may recognise, so keep it away from places where someone has to pick one bank out of forty.</p>
<p><b>3. The round icon.</b> Icons that carry their own background do not depend on yours. In a narrow list, a round icon and the bank's name in ordinary text is often clearer than any wordmark.</p>
${blk("Banks.tsx", CODE, "tsx")}

<h2 id="traps">Where the one-colour version breaks</h2>
<p>A common shortcut is the CSS filter <code>brightness(0) invert(1)</code>, which paints every visible pixel white. It works until a logo has something inside a filled shape. The right-hand column above shows two cases:</p>
<ul>
<li><b>MoMo</b> sits on a solid box, so the result is a white rectangle with no letters.</li>
<li><b>Agribank</b> keeps its name, but the square emblem fills in and the drawing inside is gone.</li>
</ul>
<p>For a logo on a box, use the white plate or the round icon instead. For logos with inner detail, look for a file drawn for one colour. The library has a separate one for 10 banks, HSBC, SeABank and MSB among them, and <code>BankLogo</code> picks it when it exists. The <code>oneColour</code> field is false for logos that sit on a box, and <code>BankLogo</code> then keeps the colour version, but it will not warn you about an emblem like Agribank's. Check those by eye.</p>
<p>Do not lighten a brand's own colours to make them pass. A paler Vietcombank green is a colour the bank never chose. If the bank publishes a version for dark backgrounds, that one comes first.</p>

<h2 id="rules">What the accessibility rules say</h2>
<p>WCAG 2.2 asks 3:1 for icons and controls, and exempts logos, because a logo has to follow its brand's colour rules. The W3C's explanation adds a useful remark: when a logo works as a control, a higher-contrast version is encouraged if the brand allows it. A bank logo you tap to pay is exactly that. So a faint logo may pass an audit and still fail the person trying to pay.</p>

<h2 id="checklist">Before you ship</h2>
<ol>
<li>Open the payment list in dark mode on a real phone, with the screen dimmed.</li>
<li>Read each logo aloud. If a word is missing, that row needs a plate or a light version.</li>
<li>Look for white blocks where a logo should be.</li>
<li>Write the bank's name in text next to the logo, so nothing depends on the picture alone.</li>
</ol>
<p>The measurements are from 28 December 2026 and cover the logo files in the <a href="../category/banks/">bank logo collection</a>. A darker or lighter background will move the numbers a little.</p>
`,
  sources: [
    ["W3C, Understanding Non-text Contrast (3:1, and the remark on logos)", "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"],
    ["W3C, Understanding Contrast (Minimum) (4.5:1, and the logo exemption)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
    ["Google codelab, dark theme in Material Design (#121212)", "https://codelabs.developers.google.com/codelabs/design-material-darktheme"],
  ],
}

export const vi: GuideText = {
  intro: "Phần lớn logo ngân hàng được vẽ cho nền trắng. Bật chế độ tối lên, có logo mất một chữ, có logo mất biểu tượng, có logo gần như biến mất. Mình đo xem đó là những logo nào và thử các cách xử lý hay dùng.",
  body: `
<h2 id="how-bad">Bao nhiêu logo gặp vấn đề</h2>
<p>Mình đặt 74 logo ngân hàng, ví điện tử và công ty tài chính lên nền <code>#121212</code>, màu xám đậm mà bài thực hành Material của Google mô tả là nền thường gặp của giao diện tối. Sau đó đo xem bao nhiêu phần của mỗi logo có tương phản dưới 3:1 so với nền. Đây là mức tối thiểu mà hướng dẫn về khả năng tiếp cận yêu cầu cho icon và nút bấm, nên dùng làm mốc "khó nhìn" là hợp lý.</p>
<ul>
<li>33 trong 74 logo mất ít nhất một nửa diện tích.</li>
<li>6 logo mất hơn 90%: ACB, BVBank, LPBank, MBV, Bank of China (Hong Kong) và Mirae Asset Finance.</li>
<li>25 logo gần như không mất gì, như VPBank, VIB, Sacombank và Citibank.</li>
</ul>
${tbl(["Logo", "Phần dưới 3:1 trên #121212", "Mất chỗ nào"], [
    ["BVBank", "95%", "Gần như cả chữ xanh đậm"],
    ["ACB", "93%", "Các chữ cái; chỉ còn phần xanh nhạt ở giữa"],
    ["VietinBank", "90%", "Tên và phần lớn biểu tượng"],
    ["Vietcombank", "76%", "Tên; phần sáng của biểu tượng còn lại"],
    ["BIDV", "75%", "Bốn chữ cái; bông hoa vàng còn lại"],
    ["TPBank", "60%", "Tên màu tím; tam giác cam còn lại"],
    ["Techcombank", "26%", "Chỉ chữ \"BANK\", nhưng hậu quả lớn hơn con số"],
  ])}
<p>Để ý dòng cuối. Một phần tư diện tích nghe không nhiều, nhưng logo giờ đọc thành "TECHCOM". Tỉ lệ phần trăm chỉ cho biết nên xem chỗ nào, còn vẫn phải có người xem.</p>

<h2 id="main-colour">Kiểm màu thương hiệu thôi thì chưa đủ</h2>
<p>Cách kiểm nhanh là lấy màu chính của thương hiệu rồi tính tương phản. Cách này bỏ sót trường hợp như Techcombank: màu đỏ đạt 3:1, trong khi phần cuối của tên biến mất. MSB cũng vậy, biểu tượng đỏ đạt còn chữ đen thì chìm.</p>
<p>Cũng không có màu nào hợp với mọi nền. Tương phản giữa trắng và <code>#121212</code> là khoảng 18,7:1, và mức cao nhất một màu có thể đạt với cả hai nền cùng lúc là căn bậc hai của số đó, khoảng 4,3:1. Không màu logo nào đạt 4,5:1 trên cả trang trắng lẫn trang tối. App có hai giao diện thì cần hai cách hiển thị.</p>

<h2 id="fixes">Ba cách xử lý, đặt cạnh nhau</h2>
<!--fig:dark-->
<p><b>1. Tấm nền trắng.</b> Đặt logo gốc lên một ô trắng bo góc. Màu giữ nguyên, logo nào cũng dùng được, danh sách trông đều nhau. Đổi lại có một mảng sáng trên màn hình tối. Đây là cách an toàn cho danh sách thanh toán, nơi người dùng tìm đúng logo họ quen.</p>
<p><b>2. Một màu sáng.</b> Vẽ cả logo bằng màu trắng. Hợp với chân trang, dải đối tác hay màn hình chờ. Cách này bỏ mất màu mà người dùng có thể nhận ra, nên tránh dùng ở chỗ phải chọn một ngân hàng trong bốn mươi cái tên.</p>
<p><b>3. Icon tròn.</b> Icon có nền riêng thì không phụ thuộc vào nền của bạn. Trong danh sách hẹp, icon tròn kèm tên ngân hàng viết bằng chữ thường rõ hơn mọi logo chữ.</p>
${blk("Banks.tsx", CODE.replace("One colour, for a dark header or footer", "Một màu, cho đầu trang hoặc chân trang tối").replace("Full colour on a white plate, for a list of banks to pay with", "Đủ màu trên tấm nền trắng, cho danh sách ngân hàng để thanh toán"), "tsx")}

<h2 id="traps">Bản một màu hỏng ở đâu</h2>
<p>Một mẹo hay dùng là bộ lọc CSS <code>brightness(0) invert(1)</code>, tô trắng mọi điểm nhìn thấy. Nó chạy tốt cho tới khi logo có chi tiết nằm trong một mảng đặc. Cột bên phải ở hình trên có hai trường hợp:</p>
<ul>
<li><b>MoMo</b> nằm trên một ô màu, nên kết quả là một hình chữ nhật trắng không có chữ.</li>
<li><b>Agribank</b> còn tên, nhưng biểu tượng vuông bị lấp kín, hình bên trong mất hết.</li>
</ul>
<p>Logo nằm trên ô màu thì dùng tấm nền trắng hoặc icon tròn. Logo có chi tiết bên trong thì tìm file vẽ riêng cho một màu. Thư viện có file riêng cho 10 ngân hàng, trong đó có HSBC, SeABank và MSB, và <code>BankLogo</code> tự dùng khi có. Trường <code>oneColour</code> bằng false với logo nằm trên ô màu, khi đó <code>BankLogo</code> giữ nguyên bản màu, nhưng nó không báo trước trường hợp như biểu tượng của Agribank. Những logo đó phải xem bằng mắt.</p>
<p>Đừng tự làm sáng màu thương hiệu cho đạt tương phản. Màu xanh Vietcombank nhạt đi là một màu ngân hàng chưa từng chọn. Nếu ngân hàng có công bố bản dành cho nền tối thì ưu tiên bản đó.</p>

<h2 id="rules">Quy tắc về khả năng tiếp cận nói gì</h2>
<p>WCAG 2.2 yêu cầu 3:1 cho icon và nút bấm, và miễn cho logo, vì logo phải theo quy định màu của thương hiệu. Phần giải thích của W3C có thêm một ý hữu ích: khi logo đóng vai trò nút bấm, nên dùng bản tương phản cao hơn nếu thương hiệu cho phép. Logo ngân hàng mà người dùng chạm vào để trả tiền chính là trường hợp đó. Vì vậy một logo mờ có thể qua được kiểm tra mà vẫn làm khó người đang thanh toán.</p>

<h2 id="checklist">Kiểm trước khi đưa lên</h2>
<ol>
<li>Mở danh sách thanh toán ở chế độ tối trên điện thoại thật, giảm độ sáng màn hình.</li>
<li>Đọc to từng logo. Thiếu chữ nào thì dòng đó cần tấm nền trắng hoặc bản màu sáng.</li>
<li>Tìm những khối trắng nằm ở chỗ đáng ra là logo.</li>
<li>Viết tên ngân hàng bằng chữ cạnh logo, để không có gì phụ thuộc riêng vào hình.</li>
</ol>
<p>Số liệu đo ngày 28/12/2026 trên các file trong <a href="../category/banks/">bộ logo ngân hàng</a>. Nền đậm hơn hay nhạt hơn sẽ làm các con số xê dịch một chút.</p>
`,
  sources: [
    ["W3C, giải thích tiêu chí Non-text Contrast: mức 3:1 và ghi chú về logo (tiếng Anh)", "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"],
    ["W3C, giải thích tiêu chí Contrast (Minimum): mức 4,5:1 và phần miễn cho logo (tiếng Anh)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
    ["Google codelab, giao diện tối trong Material Design: #121212 (tiếng Anh)", "https://codelabs.developers.google.com/codelabs/design-material-darktheme"],
  ],
}
