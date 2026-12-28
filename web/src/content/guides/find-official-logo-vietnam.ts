// The numbers here are from extra/sources.json on 28 December 2026.
import { blk } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

const CONSOLE = `[...document.querySelectorAll("header img, header svg, footer img, footer svg")]
  .map((e) => e.currentSrc || e.outerHTML)`
const PDF = "pdftocairo -svg -f 1 -l 1 annual-report.pdf cover.svg"

export const en: GuideText = {
  intro: "You need one company's logo for a slide or a checkout page, and image search gives you forty versions, half of them out of date. These are the places we look, in the order we look.",
  body: `
<h2 id="odds">What to expect</h2>
<p>vnlogos keeps a note of where logos come from. Across the 808 logos in that file, both Vietnamese and international:</p>
<ul>
<li>378 (47%) had a vector file we could use, 280 of them on Wikimedia Commons</li>
<li>404 (50%) were only available as an image, so we redrew them as vectors</li>
<li>26 (3%) had nothing good enough to work from</li>
</ul>
<p>So finding a clean vector is roughly a coin toss. Knowing where to look mostly saves you from settling for a blurry PNG too early.</p>

<h2 id="site">1. The company's own website</h2>
<p>Start in the header and the footer. The footer often has a white version. Right-click may offer only a PNG, or nothing at all if the logo is drawn inside the page. Open the browser console and run this to list what is there:</p>
${blk("Console", CONSOLE, "js")}
<p>A line that ends in <code>.svg</code> is what you want. A line that begins with <code>&lt;svg</code> is one too: copy it into a file and save it as <code>logo.svg</code>.</p>

<h2 id="favicon">2. The favicon</h2>
<p>Many sites that serve the logo as a PNG have a vector favicon. Look for <code>rel="icon"</code> in the page source and try <code>/favicon.svg</code>. You will usually get the symbol without the name. We took the red mark of Nhanh.vn from there. Check it closely, because some favicons are automatic tracings with lumpy curves.</p>

<h2 id="pdf">3. The annual report or company profile</h2>
<p>This is the place most people skip. Companies listed in Vietnam publish an annual report, and its cover was usually made by a designer with the original logo file. When the PDF was exported from design software, the logo inside is still a vector.</p>
<!--fig:sources-->
<p>These three all came from a PDF cover. Coteccons serves only a PNG on its website, while its company profile holds the real shapes. To get them out, convert the first page with Poppler, a free tool:</p>
${blk("Terminal", PDF, "sh")}
<p>Open <code>cover.svg</code> in Figma, Illustrator or Inkscape, delete everything around the logo, and save. If you zoom in and see pixels, the report was scanned or the logo was placed as an image, and it is time for the next step.</p>

<h2 id="app">4. The app store</h2>
<p>If the company has an app, its App Store page shows the icon at high resolution. For Trung Nguyên Legend that was a 1,024 pixel image, large enough to redraw from. An app icon is a square version, though, so do not use it where the full logo belongs.</p>

<h2 id="commons">5. Wikimedia Commons</h2>
<p>Commons is a good source for large brands, and anyone can upload there. Compare the file with the company's site before you use it: old logos stay online for years, and colours drift. We found one construction company's orange on Commons was not quite the orange its own website uses today, and followed the website.</p>

<h2 id="libraries">6. Logo libraries</h2>
<p>Sites that collect logos are quick, and so is <a href="../logos/">our own library</a>. Treat all of them, ours included, as a copy. A good library tells you where the file came from. If it does not, compare it with the company's site.</p>

<h2 id="ask">7. Ask the company</h2>
<p>For a contract, a signboard or a press release, write to the marketing department and ask for the logo file and the rules for using it. One email beats an hour of searching, and it is the only step here that also gives you permission.</p>

<h2 id="check">Check before you use it</h2>
<ol>
<li><b>Is it the right company?</b> Look up the website from an official document or the app store listing. Similar domains belong to other companies more often than you would think.</li>
<li><b>Is it current?</b> Compare with the header of the website and the latest report.</li>
<li><b>Is it complete?</b> Put your file next to the official one at the same size. Look at accents, thin lines and any small ® sign.</li>
<li><b>Is it a holiday version?</b> Around Tết and company anniversaries, headers often carry a decorated logo.</li>
<li><b>Is it really a vector?</b> Some SVG files are only a PNG in a wrapper. Open it in a text editor and look for <code>&lt;image</code>.</li>
</ol>

<h2 id="stop">When to stop</h2>
<p>Sông Đà is one of the 26 we left out. Its website header is a PNG 267 pixels wide with an emblem about 28 pixels tall, and the annual reports we found were black and white scans. Redrawing a detailed emblem from 28 pixels means inventing the missing parts. If you reach that point, write the company's name in plain text. A clear name is better than a wrong logo.</p>

<h2 id="rights">Having the file is not having permission</h2>
<p>A logo made only of simple shapes and letters may be free of copyright, which is why Commons can host so many. It can still be protected as a trademark. Showing a bank's logo to say "you can pay with this bank" is different from suggesting the bank backs your product. Follow the owner's guidelines where there are any, and ask when the use is large or commercial. This is practical advice, not legal advice.</p>
<p>If a logo you need is missing here, <a href="../request/">request it</a>. If one of ours is wrong or out of date, <a href="../contact/">tell us</a> and send a link to the official version if you have it.</p>
`,
  sources: [
    ["The source notes for each logo in the vnlogos repository", "https://github.com/RinNguyens/vnlogos/blob/main/extra/sources.json"],
    ["Coteccons, company profile 2026 (PDF, in Vietnamese)", "https://www.coteccons.vn/media/0tja4kod/202606_profile-coteccons_vie.pdf"],
    ["Hòa Phát, annual report 2025 (PDF, in Vietnamese)", "https://file.hoaphat.com.vn/hoaphat-com-vn/2026/05/bao-cao-thuong-nien-nam-2025.pdf"],
    ["Searefico, annual report 2025 (PDF)", "https://searefico.com/wp-content/uploads/2026/04/2025-ANNUAL-REPORT-SEAREFICO.pdf"],
    ["Wikimedia Commons, threshold of originality", "https://commons.wikimedia.org/wiki/Commons:Threshold_of_originality"],
  ],
}

export const vi: GuideText = {
  intro: "Bạn cần logo của một công ty cho slide hay trang thanh toán, tìm ảnh thì ra bốn mươi bản, một nửa đã cũ. Đây là những chỗ vnlogos tìm, theo đúng thứ tự tìm.",
  body: `
<h2 id="odds">Cơ hội tìm được là bao nhiêu</h2>
<p>vnlogos ghi lại nguồn của logo. Trong 808 logo có trong file ghi nguồn, gồm cả Việt Nam và quốc tế:</p>
<ul>
<li>378 logo (47%) có file vector dùng được, trong đó 280 file từ Wikimedia Commons</li>
<li>404 logo (50%) chỉ có bản ảnh, nên phải vẽ lại thành vector</li>
<li>26 logo (3%) không có bản nào đủ tốt để làm</li>
</ul>
<p>Vậy tìm được vector sạch gần như năm ăn năm thua. Biết chỗ để tìm chủ yếu giúp bạn khỏi phải dùng tạm một file PNG mờ quá sớm.</p>

<h2 id="site">1. Trang web của chính công ty</h2>
<p>Bắt đầu từ đầu trang và chân trang. Chân trang hay có bản màu trắng. Bấm chuột phải có khi chỉ lưu được PNG, hoặc không lưu được gì nếu logo được vẽ thẳng trong trang. Mở console của trình duyệt và chạy đoạn này để liệt kê:</p>
${blk("Console", CONSOLE, "js")}
<p>Dòng nào kết thúc bằng <code>.svg</code> là thứ bạn cần. Dòng bắt đầu bằng <code>&lt;svg</code> cũng vậy: chép vào một file rồi lưu thành <code>logo.svg</code>.</p>

<h2 id="favicon">2. Favicon</h2>
<p>Nhiều trang dùng logo PNG nhưng favicon lại là vector. Tìm <code>rel="icon"</code> trong mã nguồn trang, và thử <code>/favicon.svg</code>. Thường bạn chỉ được biểu tượng, không có tên. Biểu tượng đỏ của Nhanh.vn trong thư viện lấy từ đây. Nhớ phóng to xem kỹ, vì có favicon là bản dò nét tự động, đường cong bị gợn.</p>

<h2 id="pdf">3. Báo cáo thường niên hoặc hồ sơ công ty</h2>
<p>Đây là chỗ nhiều người bỏ qua. Công ty niêm yết ở Việt Nam có công bố báo cáo thường niên, và bìa báo cáo thường do người thiết kế làm từ file logo gốc. Nếu PDF được xuất thẳng từ phần mềm thiết kế, logo bên trong vẫn là vector.</p>
<!--fig:sources-->
<p>Cả ba logo trên đều lấy từ bìa một file PDF. Trang web Coteccons chỉ có PNG, còn hồ sơ công ty thì có nét gốc. Để lấy ra, chuyển trang đầu thành SVG bằng Poppler, một công cụ miễn phí:</p>
${blk("Terminal", PDF.replace("annual-report", "bao-cao").replace("cover", "bia"), "sh")}
<p>Mở <code>bia.svg</code> bằng Figma, Illustrator hoặc Inkscape, xoá mọi thứ quanh logo rồi lưu lại. Nếu phóng to mà thấy ô vuông, báo cáo là bản scan hoặc logo được chèn dạng ảnh, khi đó chuyển sang bước sau.</p>

<h2 id="app">4. Kho ứng dụng</h2>
<p>Công ty có app thì trang App Store có icon độ phân giải cao. Với Trung Nguyên Legend, đó là ảnh 1.024 điểm ảnh, đủ lớn để vẽ lại. Nhưng icon app là bản vuông, đừng dùng nó ở chỗ cần logo đầy đủ.</p>

<h2 id="commons">5. Wikimedia Commons</h2>
<p>Commons tốt cho các thương hiệu lớn, và ai cũng tải file lên được. Hãy so với trang web của công ty trước khi dùng: logo cũ còn nằm trên mạng nhiều năm, màu cũng lệch dần. Có một công ty xây dựng mà màu cam trên Commons không khớp hẳn với màu cam trang web của họ đang dùng, và vnlogos theo trang web.</p>

<h2 id="libraries">6. Thư viện logo</h2>
<p>Các trang sưu tầm logo thì nhanh, <a href="../logos/">thư viện của vnlogos</a> cũng vậy. Hãy coi tất cả, kể cả vnlogos, là bản sao. Thư viện tốt cho biết file lấy từ đâu. Nếu không thấy ghi, hãy so với trang của công ty.</p>

<h2 id="ask">7. Hỏi thẳng công ty</h2>
<p>Nếu là hợp đồng, biển hiệu hay thông cáo báo chí, hãy viết cho phòng marketing, xin file logo kèm quy định sử dụng. Một email đỡ hơn một giờ đi tìm, và đây là bước duy nhất trong danh sách cho bạn cả sự đồng ý.</p>

<h2 id="check">Kiểm trước khi dùng</h2>
<ol>
<li><b>Đúng công ty chưa?</b> Lấy địa chỉ trang web từ văn bản chính thức hoặc trang của app. Tên miền gần giống thuộc về công ty khác nhiều hơn bạn nghĩ.</li>
<li><b>Còn mới không?</b> So với đầu trang web và báo cáo gần nhất.</li>
<li><b>Có đủ không?</b> Đặt file của bạn cạnh bản chính thức, cùng kích thước. Nhìn dấu tiếng Việt, nét mảnh và ký hiệu ® nhỏ.</li>
<li><b>Có phải bản dịp lễ không?</b> Gần Tết và dịp kỷ niệm thành lập, logo đầu trang hay được trang trí thêm.</li>
<li><b>Có thật là vector không?</b> Có file SVG chỉ là một tấm PNG bọc lại. Mở bằng trình soạn văn bản và tìm <code>&lt;image</code>.</li>
</ol>

<h2 id="stop">Khi nào nên dừng</h2>
<p>Sông Đà là một trong 26 logo vnlogos để trống. Đầu trang web của họ là file PNG ngang 267 điểm ảnh, biểu tượng chỉ cao khoảng 28 điểm, còn các báo cáo thường niên tìm được là bản scan đen trắng. Vẽ lại một biểu tượng nhiều chi tiết từ 28 điểm ảnh nghĩa là tự nghĩ ra phần còn thiếu. Gặp trường hợp này, hãy viết tên công ty bằng chữ thường. Một cái tên rõ ràng tốt hơn một logo sai.</p>

<h2 id="rights">Có file chưa có nghĩa là được phép dùng</h2>
<p>Logo chỉ gồm hình đơn giản và chữ có thể không thuộc diện bản quyền, nhờ vậy Commons mới lưu được nhiều như thế. Nhưng nó vẫn có thể được bảo hộ nhãn hiệu. Hiện logo ngân hàng để báo "trả được bằng ngân hàng này" khác với việc làm người xem nghĩ ngân hàng bảo trợ sản phẩm của bạn. Chủ thương hiệu có quy định thì làm theo, còn dùng ở quy mô lớn hay cho quảng cáo thì nên hỏi. Đây là kinh nghiệm làm việc, không phải tư vấn pháp lý.</p>
<p>Logo bạn cần chưa có ở đây thì <a href="../request/">gửi yêu cầu</a>. Logo nào sai hoặc đã cũ, hãy <a href="../contact/">báo cho vnlogos</a>, kèm link bản chính thức nếu có.</p>
`,
  sources: [
    ["Ghi chú nguồn của từng logo trong repo vnlogos (tiếng Anh)", "https://github.com/RinNguyens/vnlogos/blob/main/extra/sources.json"],
    ["Coteccons, hồ sơ công ty 2026 (PDF)", "https://www.coteccons.vn/media/0tja4kod/202606_profile-coteccons_vie.pdf"],
    ["Hòa Phát, báo cáo thường niên 2025 (PDF)", "https://file.hoaphat.com.vn/hoaphat-com-vn/2026/05/bao-cao-thuong-nien-nam-2025.pdf"],
    ["Searefico, báo cáo thường niên 2025 (PDF)", "https://searefico.com/wp-content/uploads/2026/04/2025-ANNUAL-REPORT-SEAREFICO.pdf"],
    ["Wikimedia Commons, ngưỡng sáng tạo của tác phẩm (tiếng Anh)", "https://commons.wikimedia.org/wiki/Commons:Threshold_of_originality"],
  ],
}
