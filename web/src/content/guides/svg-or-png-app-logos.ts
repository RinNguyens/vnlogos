// Sizes measured on 28 December 2026 from the 888 brands with both an SVG and a 512 px PNG tile: gzip level 9
// for the SVG; the small PNGs resized from the 512 px one, in 256 colours when that is smaller. KB = 1,024 bytes.
import { blk, tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

const CODE = `<img
  src="/logos/momo-40.png"
  srcset="/logos/momo-80.png 2x, /logos/momo-120.png 3x"
  width="40" height="40" alt="MoMo" loading="lazy">`
const CHECK = `curl -sI -H "Accept-Encoding: gzip, br" \\
  https://cdn.jsdelivr.net/npm/vnlogos/logos/tech/visa.svg \\
  | grep -i content-encoding`

export const en: GuideText = {
  intro: "\"Always use SVG for logos\" is good advice until one logo in your list weighs ten times more than a small PNG. We compared both formats for 888 Vietnamese and international brands.",
  body: `
<h2 id="short">The short answer</h2>
${tbl(["Where the logo goes", "Use"], [
    ["A website, at several sizes", "SVG, compressed by the server"],
    ["A list of small icons on the web", "Either. Check the heavy ones"],
    ["React Native, with the built-in Image", "PNG at 1x, 2x and 3x"],
    ["Email", "PNG"],
    ["Print, signs, slides", "SVG"],
  ])}

<h2 id="sizes">What 888 logos weigh</h2>
<p>Each brand here has a square tile as an SVG and as a 512-pixel PNG. We measured the SVG raw and with gzip, then made smaller PNGs for a tile shown at 40 pixels: 40 for an ordinary screen, 120 for a phone with a 3x screen.</p>
${tbl(["File", "Middle value", "All 888"], [
    ["SVG, raw", "5.0 KB", "9.9 MB"],
    ["SVG, gzip", "2.1 KB", "3.2 MB"],
    ["PNG, 512 px", "9.2 KB", "12.2 MB"],
    ["PNG, 120 px", "2.1 KB", "2.0 MB"],
    ["PNG, 40 px", "1.3 KB", "1.1 MB"],
    ["WebP, 120 px", "1.9 KB", "1.8 MB"],
  ])}
<p>Against the 512-pixel PNG, the compressed SVG wins for 871 of 888 logos. That is the comparison people usually make, and it is unfair: nobody needs 512 pixels for a 40-pixel icon. Against a 120-pixel PNG it is a draw, with SVG smaller for 449 logos and PNG smaller or equal for the other 439.</p>

<h2 id="heavy">The heavy few</h2>
<p>An SVG's weight depends on how much drawing it holds and not on how large you show it. Simple marks are tiny. Portraits, seals and shaded shapes are not:</p>
${tbl(["Logo", "SVG, gzip", "PNG, 120 px"], [
    ["Masan", "1.1 KB", "1.9 KB"],
    ["Zalo", "1.4 KB", "2.7 KB"],
    ["MoMo", "2.2 KB", "2.5 KB"],
    ["Shopee", "4.3 KB", "2.2 KB"],
    ["Highlands Coffee", "21 KB", "4.0 KB"],
    ["VinFast", "31 KB", "3.0 KB"],
    ["KFC", "39 KB", "3.4 KB"],
  ])}
<p>61 of the 888 are over 10 KB even after gzip. In a list of small icons, those are the ones to swap for a PNG. You do not need one format for the whole list.</p>

<h2 id="sharp">What a small PNG costs you</h2>
<!--fig:sharp-->
<p>A PNG is only sharp up to its own size. The 40-pixel file is the lightest and the first to look soft when a designer makes the icon bigger or a phone has a dense screen. With an SVG that question never comes up, which is the real reason to prefer it on the web. If you use PNG, send the right one for each screen:</p>
${blk("Logo.html", CODE, "html")}

<h2 id="memory">Memory is a different number</h2>
<p>File size is what you download. Once opened, an uncompressed picture takes four bytes a pixel, so a 512-pixel tile is 1 MB in memory whether the file was 4 KB or 40 KB. A screen with 50 of them can reach 50 MB. The same list at 120 pixels is under 3 MB. In a long list on a cheap phone this matters more than the download, and it is a good reason not to ship the 512-pixel files as they are.</p>

<h2 id="traps">Four traps with SVG</h2>
<ul>
<li><b>The server does not compress it.</b> SVG is text, and gzip made these files about three times smaller. Check that your server does it, as shown below.</li>
<li><b>Not every app opens it.</b> React Native's documentation lists PNG, JPG, BMP, GIF and WebP for its Image component. SVG needs an extra library. Email is patchy too: Can I email rates Gmail as partial support, because it turns the SVG into a PNG.</li>
<li><b>Pasting it into the page can mix logos up.</b> Shapes inside an SVG can have an <code>id</code>. Two inline logos that both use <code>id="a"</code> may borrow each other's gradient or cut-out. Use <code>&lt;img&gt;</code>, or give each file its own ids.</li>
<li><b>An SVG from a stranger can hold a script.</b> When it is loaded through <code>&lt;img&gt;</code>, browsers switch scripts off. Never paste an uploaded SVG straight into your page.</li>
</ul>
${blk("Terminal", CHECK, "bash")}
<p>A line saying <code>content-encoding: br</code> or <code>gzip</code> means it is on. No line means every visitor downloads the full text.</p>

<h2 id="choose">A way to choose</h2>
<ol>
<li>On the web, start with SVG through <code>&lt;img&gt;</code>.</li>
<li>List your logo files by size. Look at anything above 10 KB compressed.</li>
<li>If a heavy one is only shown small, export a PNG at three times the display size.</li>
<li>In a mobile app, export PNG at 1x, 2x and 3x, unless you already use an SVG library.</li>
<li>Keep the SVG as the original either way. You can make a PNG from it on any day, and not the other way round.</li>
</ol>
<p>In vnlogos, brand tiles come as PNG in the package and nearly all have an SVG on their page, bank logos are mostly SVG, and tech logos are SVG with a middle size of about 1 KB before compression. The <a href="../docs/">documentation</a> lists the paths. If you still need the original file from a company, see <a href="../guides/find-official-logo-vietnam/">where to find an official logo</a>.</p>

<h2 id="method">How we measured</h2>
<p>We used the 888 brands that have both files, out of 903. The SVGs were compressed with gzip at its highest level. The small PNGs were made from the 512-pixel ones and reduced to 256 colours where that was smaller, so a different export tool will give slightly different sizes. WebP used quality 85. The figures are from 28 December 2026.</p>
`,
  sources: [
    ["MDN, image types: SVG is text and can be compressed", "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"],
    ["MDN, SVG as an image: scripts are off", "https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image"],
    ["React Native, Image: supported formats", "https://reactnative.dev/docs/image"],
    ["Can I email, SVG", "https://www.caniemail.com/features/image-svg/"],
  ],
}

export const vi: GuideText = {
  intro: "\"Logo thì cứ dùng SVG\" là lời khuyên tốt, cho tới khi một logo trong danh sách nặng gấp mười lần file PNG nhỏ. Mình so hai định dạng trên 888 thương hiệu Việt Nam và quốc tế.",
  body: `
<h2 id="short">Trả lời nhanh</h2>
${tbl(["Logo đặt ở đâu", "Nên dùng"], [
    ["Trang web, hiện ở nhiều cỡ", "SVG, máy chủ có nén"],
    ["Danh sách icon nhỏ trên web", "Cả hai đều được. Kiểm các file nặng"],
    ["React Native, dùng Image có sẵn", "PNG ba cỡ 1x, 2x, 3x"],
    ["Email", "PNG"],
    ["In ấn, biển hiệu, slide", "SVG"],
  ])}

<h2 id="sizes">888 logo nặng bao nhiêu</h2>
<p>Mỗi thương hiệu ở đây có logo dạng ô vuông ở cả SVG lẫn PNG 512 pixel. Mình đo SVG khi để nguyên và khi nén gzip, rồi tạo thêm PNG nhỏ cho ô hiện ở cỡ 40 pixel: bản 40 cho màn hình thường, bản 120 cho điện thoại có màn hình 3x.</p>
${tbl(["File", "Giá trị giữa", "Cả 888 logo"], [
    ["SVG, để nguyên", "5,0 KB", "9,9 MB"],
    ["SVG, nén gzip", "2,1 KB", "3,2 MB"],
    ["PNG 512 px", "9,2 KB", "12,2 MB"],
    ["PNG 120 px", "2,1 KB", "2,0 MB"],
    ["PNG 40 px", "1,3 KB", "1,1 MB"],
    ["WebP 120 px", "1,9 KB", "1,8 MB"],
  ])}
<p>So với PNG 512 pixel, SVG đã nén nhẹ hơn ở 871 trong 888 logo. Đó là phép so mọi người hay làm, và nó không công bằng: không ai cần 512 pixel cho một icon 40 pixel. So với PNG 120 pixel thì hai bên hoà, SVG nhẹ hơn ở 449 logo, PNG nhẹ hơn hoặc bằng ở 439 logo còn lại.</p>

<h2 id="heavy">Vài logo rất nặng</h2>
<p>SVG nặng hay nhẹ tuỳ vào lượng nét vẽ bên trong, không tuỳ vào cỡ hiển thị. Logo đơn giản thì rất nhẹ. Logo có chân dung, con dấu hay mảng đổ bóng thì không:</p>
${tbl(["Logo", "SVG nén gzip", "PNG 120 px"], [
    ["Masan", "1,1 KB", "1,9 KB"],
    ["Zalo", "1,4 KB", "2,7 KB"],
    ["MoMo", "2,2 KB", "2,5 KB"],
    ["Shopee", "4,3 KB", "2,2 KB"],
    ["Highlands Coffee", "21 KB", "4,0 KB"],
    ["VinFast", "31 KB", "3,0 KB"],
    ["KFC", "39 KB", "3,4 KB"],
  ])}
<p>Có 61 trong 888 logo vẫn nặng hơn 10 KB sau khi nén. Trong một danh sách icon nhỏ, đó là những file nên đổi sang PNG. Cả danh sách không bắt buộc phải dùng chung một định dạng.</p>

<h2 id="sharp">Cái giá của PNG nhỏ</h2>
<!--fig:sharp-->
<p>PNG chỉ nét tới đúng cỡ của nó. File 40 pixel nhẹ nhất, và cũng mờ đầu tiên khi người thiết kế phóng icon to lên hoặc điện thoại có màn hình dày điểm ảnh. Với SVG thì không phải nghĩ tới chuyện này, và đó mới là lý do chính để ưu tiên SVG trên web. Nếu dùng PNG, hãy gửi đúng bản cho từng loại màn hình:</p>
${blk("Logo.html", CODE, "html")}

<h2 id="memory">Bộ nhớ là một con số khác</h2>
<p>Dung lượng file là phần phải tải về. Khi mở ra, ảnh không nén tốn bốn byte mỗi điểm ảnh, nên một ô 512 pixel chiếm 1 MB bộ nhớ, dù file chỉ 4 KB hay 40 KB. Màn hình có 50 ô như vậy có thể tốn tới 50 MB. Cũng danh sách đó ở cỡ 120 pixel thì chưa tới 3 MB. Với danh sách dài trên điện thoại rẻ, chuyện này đáng lo hơn dung lượng tải, và là lý do đừng đưa thẳng file 512 pixel vào app.</p>

<h2 id="traps">Bốn cái bẫy của SVG</h2>
<ul>
<li><b>Máy chủ không nén.</b> SVG là chữ, và gzip làm các file này nhỏ đi khoảng ba lần. Kiểm xem máy chủ của bạn có nén không bằng lệnh bên dưới.</li>
<li><b>Không phải app nào cũng mở được.</b> Tài liệu React Native liệt kê PNG, JPG, BMP, GIF và WebP cho thành phần Image. Muốn dùng SVG phải thêm thư viện. Email cũng chập chờn: Can I email xếp Gmail vào mức hỗ trợ một phần, vì Gmail đổi SVG thành PNG.</li>
<li><b>Dán thẳng vào trang có thể làm logo lẫn vào nhau.</b> Các hình bên trong SVG có thể mang <code>id</code>. Hai logo cùng dùng <code>id="a"</code> trên một trang có thể lấy nhầm dải màu hoặc khuôn cắt của nhau. Hãy dùng <code>&lt;img&gt;</code>, hoặc đặt id riêng cho từng file.</li>
<li><b>SVG của người lạ có thể chứa mã chạy.</b> Khi tải qua <code>&lt;img&gt;</code>, trình duyệt tắt phần mã đó. Đừng bao giờ dán thẳng một SVG do người dùng tải lên vào trang.</li>
</ul>
${blk("Terminal", CHECK, "bash")}
<p>Có dòng <code>content-encoding: br</code> hoặc <code>gzip</code> là đang nén. Không có dòng nào nghĩa là mỗi khách vào trang phải tải nguyên phần chữ.</p>

<h2 id="choose">Cách chọn</h2>
<ol>
<li>Trên web, bắt đầu với SVG qua <code>&lt;img&gt;</code>.</li>
<li>Xếp các file logo theo dung lượng. Xem lại file nào trên 10 KB sau khi nén.</li>
<li>File nặng mà chỉ hiện ở cỡ nhỏ thì xuất PNG lớn gấp ba cỡ hiển thị.</li>
<li>Trong app di động, xuất PNG ba cỡ 1x, 2x, 3x, trừ khi bạn đã dùng sẵn thư viện SVG.</li>
<li>Dù chọn gì cũng giữ SVG làm bản gốc. Từ SVG lúc nào cũng xuất ra PNG được, làm ngược lại thì không.</li>
</ol>
<p>Trong vnlogos, logo thương hiệu dạng ô là PNG trong gói cài và gần như logo nào cũng có SVG ở trang riêng, logo ngân hàng phần lớn là SVG, còn logo công nghệ là SVG với giá trị giữa khoảng 1 KB trước khi nén. <a href="../docs/">Trang tài liệu</a> ghi đường dẫn từng loại. Nếu bạn còn thiếu file gốc của một công ty, xem bài <a href="../guides/find-official-logo-vietnam/">tìm logo chính thức ở đâu</a>.</p>

<h2 id="method">Cách đo</h2>
<p>Mình dùng 888 trong 903 thương hiệu, là những nơi có đủ cả hai file. SVG được nén gzip ở mức cao nhất. PNG nhỏ được tạo từ bản 512 pixel và giảm còn 256 màu khi cách đó nhẹ hơn, nên công cụ xuất ảnh khác sẽ cho dung lượng lệch đi một chút. WebP dùng chất lượng 85. Số liệu đo ngày 28/12/2026.</p>
`,
  sources: [
    ["MDN, các loại ảnh: SVG là chữ và nén được (tiếng Anh)", "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types"],
    ["MDN, SVG dùng làm ảnh: mã chạy bị tắt (tiếng Anh)", "https://developer.mozilla.org/en-US/docs/Web/SVG/Guides/SVG_as_an_image"],
    ["React Native, Image: các định dạng hỗ trợ (tiếng Anh)", "https://reactnative.dev/docs/image"],
    ["Can I email, SVG (tiếng Anh)", "https://www.caniemail.com/features/image-svg/"],
  ],
}
