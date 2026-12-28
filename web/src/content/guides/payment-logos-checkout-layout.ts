// The sizes here come from the strip maker's own layout (lib/strip-core.ts), read on 28 December 2026.
import { blk, tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

const Q = "l=momo,zalopay,vnpay,visa,mastercard,jcb"
const embed = (alt: string) => `<img
  src="https://vnlogos.com/strip.svg?${Q}&h=36"
  alt="${alt}"
  loading="lazy">`
const row = (label: string, note: string) => `<label class="pay">
  <input type="radio" name="pay" value="momo">
  <img src="/logos/brands/momo.png" alt="" width="32" height="32">
  <span>${label}</span>
</label>

<style>
  /* ${note} */
  .pay { display: flex; align-items: center; gap: 12px; min-height: 48px; }
</style>`

export const en: GuideText = {
  intro: "Put MoMo, Techcombank and Visa in a row at the same height and the row looks wrong, even though the numbers match. Here is why, and a set of sizes that works.",
  body: `
<h2 id="same-height">Why the same height looks uneven</h2>
<p>Payment logos come in very different shapes. A wallet such as MoMo is a square. A bank usually gives you its name in letters. At 24 pixels high, MoMo is 24 pixels wide, Vietcombank is 68 and Techcombank is 176. Techcombank then takes seven times the room MoMo does, and the eye goes there first.</p>
<!--fig:strips-->
<p>The second group uses the rules of our <a href="../payments/">payment strip maker</a>. Every item has the same outer height, and the drawing inside is scaled by its type:</p>
${tbl(["Type", "Drawing height", "At a row height of 36 px"], [
    ["Wallet or app tile (MoMo, Zalopay)", "100%", "36 × 36, no extra frame"],
    ["Bank name in letters (Vietcombank)", "46%", "47 × 17 inside a 69 px box"],
    ["Very wide name (Techcombank)", "46%, then capped by width", "101 × 14 inside a 122 px box"],
    ["Card mark (Visa, Mastercard)", "58%", "21 to 27 × 21 inside a 54 px box"],
  ])}
<p>The cap matters most. No box is wider than 3.4 times its height, so a long name shrinks a little and the short ones keep their place.</p>

<h2 id="two-jobs">A strip and a list do different jobs</h2>
<p>Many checkouts mix these up:</p>
<ul>
<li><b>The strip</b> sits in the footer or under the price. It says "you can pay this way here". Nobody taps it.</li>
<li><b>The list</b> sits in the payment step. People choose from it, so each row is a control: a radio button, a logo and the name in text.</li>
</ul>
<p>If the footer strip looks like buttons, people will tap it and nothing will happen. Keep it flat and quiet, and save borders and shadows for the list.</p>

<h2 id="order">What goes first</h2>
<p>We do not know which method your buyers prefer, and we found no public figure that would settle it for every shop. Your own orders will. Sort by how many paid orders each method had in the last three months, and check again after a big sale.</p>
<p>With no orders yet, group by what the buyer has to do: wallets, then bank transfer by QR, then cards, then cash on delivery. Inside a long list of banks use alphabetical order and add a search box, so nobody has to work out your logic.</p>
<p>One saving: if you take transfers by VietQR, you do not need forty bank logos to say so. The code can be scanned from any participating bank's app, so one row called "Bank transfer (VietQR)" is enough. Show separate banks only where the choice changes something, such as linking a domestic card.</p>

<h2 id="phone">Fitting a phone</h2>
<p>A 360-pixel phone with 16-pixel margins leaves 328 pixels. This is how wide a strip of nine logos gets (three wallets, three banks, three cards), including its own padding:</p>
${tbl(["Row height", "Gap", "Per row", "Strip width", "Fits 328 px?"], [
    ["36 px", "10 px", "All 9", "640 px", "No"],
    ["36 px", "10 px", "4", "360 px", "No"],
    ["36 px", "10 px", "3", "310 px", "Yes"],
    ["30 px", "10 px", "4", "305 px", "Yes"],
    ["24 px", "10 px", "5", "264 px", "Yes"],
  ])}
<p>Letting an image shrink to fit is the common mistake. The 640-pixel strip squeezed into 328 becomes 18 pixels high and the bank names inside it about 8. Break it into rows instead, or show fewer logos.</p>
<p>For spacing, a gap of about a quarter to a half of the row height keeps logos apart without scattering them: 10 or 16 pixels at a height of 36.</p>

<h2 id="tap">In the list, make the whole row tappable</h2>
<p>WCAG 2.2 sets 24 by 24 CSS pixels as the minimum size for something you tap, with a few exceptions. That is a floor. A payment row has room for more, so let the whole row respond and not only the small circle:</p>
${blk("checkout.html", row("MoMo wallet", "The label covers the row, so a tap anywhere on it chooses MoMo"), "html")}
<p>The logo's <code>alt</code> is empty here because the name is already written next to it. A screen reader would otherwise say "MoMo" twice.</p>

<h2 id="embed">A strip without any design work</h2>
<p>The strip maker gives you SVG, PNG, HTML and React. If your shop builder only takes an image, link to one. In this case the <code>alt</code> has to list the methods, because the picture is the only place they appear:</p>
${blk("footer.html", embed("We accept MoMo, Zalopay, VNPAY, Visa, Mastercard and JCB"), "html")}
<p><a href="../payments/?${Q}">Open this strip in the maker</a> to change it.</p>

<h2 id="mistakes">Mistakes to check for</h2>
<ul>
<li><b>Logos of methods you do not take.</b> A buyer who came for JCB and cannot use it is lost at the last step. Remove a logo on the day the method goes.</li>
<li><b>Recoloured or stretched logos.</b> Greyscale for a whole strip is a common compromise. Painting one logo in your brand's colour is not.</li>
<li><b>Dark backgrounds.</b> Several bank names vanish on them. See <a href="../guides/bank-logos-dark-mode/">bank logos in dark mode</a>.</li>
<li><b>Hinting at a partnership.</b> "We accept" is a fact. "Our partners" is a claim you would need to be able to show.</li>
</ul>
<p>Card networks and wallets publish their own logo rules, and your payment gateway may add some. We have not repeated them here because they change. Ask the gateway for the current version before you print anything.</p>
`,
  sources: [
    ["W3C, Understanding Target Size (Minimum): 24 by 24 CSS pixels", "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"],
    ["NAPAS, transfers with a VietQR code", "https://en.napas.com.vn/napas-fastfund-247-with-vietqr-code-service"],
    ["The layout code of the strip maker", "https://github.com/RinNguyens/vnlogos/blob/main/web/src/lib/strip-core.ts"],
  ],
}

export const vi: GuideText = {
  intro: "Đặt MoMo, Techcombank và Visa thành một hàng, cao bằng nhau, mà nhìn vẫn thấy lệch. Bài này nói vì sao, kèm một bộ kích thước dùng được ngay.",
  body: `
<h2 id="same-height">Vì sao cao bằng nhau mà vẫn lệch</h2>
<p>Logo thanh toán có hình dáng rất khác nhau. Logo ví điện tử, chẳng hạn MoMo, là một ô vuông. Ngân hàng thường dùng tên viết bằng chữ. Cùng cao 24 pixel, MoMo rộng 24, Vietcombank rộng 68, còn Techcombank rộng 176. Techcombank chiếm chỗ gấp bảy lần MoMo, nên mắt nhìn vào đó trước.</p>
<!--fig:strips-->
<p>Nhóm thứ hai theo quy tắc của <a href="../payments/">trang tạo dải thanh toán</a>. Mọi ô cao bằng nhau ở viền ngoài, còn hình bên trong thu phóng theo loại:</p>
${tbl(["Loại", "Chiều cao hình", "Khi hàng cao 36 px"], [
    ["Ô ví, app (MoMo, Zalopay)", "100%", "36 × 36, không thêm khung"],
    ["Tên ngân hàng bằng chữ (Vietcombank)", "46%", "47 × 17 trong ô rộng 69 px"],
    ["Tên rất dài (Techcombank)", "46%, rồi giới hạn theo bề rộng", "101 × 14 trong ô rộng 122 px"],
    ["Logo thẻ (Visa, Mastercard)", "58%", "21 đến 27 × 21 trong ô rộng 54 px"],
  ])}
<p>Phần giới hạn là quan trọng nhất. Không ô nào rộng quá 3,4 lần chiều cao, nên tên dài nhỏ lại một chút và logo ngắn vẫn giữ được chỗ của mình.</p>

<h2 id="two-jobs">Dải logo và danh sách chọn là hai việc khác nhau</h2>
<p>Nhiều trang checkout trộn lẫn hai thứ này:</p>
<ul>
<li><b>Dải logo</b> nằm ở chân trang hoặc dưới giá. Nó nói "ở đây trả được bằng những cách này". Không ai bấm vào.</li>
<li><b>Danh sách chọn</b> nằm ở bước thanh toán. Người mua chọn trong đó, nên mỗi dòng là một nút: ô chọn, logo và tên viết bằng chữ.</li>
</ul>
<p>Dải ở chân trang mà trông như nút bấm thì khách sẽ bấm, và không có gì xảy ra. Hãy để dải phẳng và nhẹ, dành viền và bóng đổ cho danh sách chọn.</p>

<h2 id="order">Xếp cái nào trước</h2>
<p>Mình không biết khách của bạn thích cách nào, và cũng không tìm được con số công khai nào đúng cho mọi shop. Đơn hàng của chính bạn thì biết. Xếp theo số đơn đã trả tiền của từng cách trong ba tháng gần nhất, rồi xem lại sau mỗi đợt sale lớn.</p>
<p>Chưa có đơn nào thì gom theo việc khách phải làm: ví điện tử, chuyển khoản bằng QR, thẻ, rồi tới trả tiền khi nhận hàng. Danh sách ngân hàng dài thì xếp theo bảng chữ cái và thêm ô tìm kiếm, để không ai phải đoán cách bạn sắp xếp.</p>
<p>Có một chỗ bớt việc được: đã nhận chuyển khoản bằng VietQR thì không cần bày bốn mươi logo ngân hàng. Mã quét được bằng app của mọi ngân hàng tham gia, nên một dòng "Chuyển khoản ngân hàng (VietQR)" là đủ. Chỉ bày từng ngân hàng ở nơi việc chọn có tác dụng, như khi liên kết thẻ nội địa.</p>

<h2 id="phone">Cho vừa màn hình điện thoại</h2>
<p>Điện thoại rộng 360 pixel, chừa lề 16 pixel mỗi bên, còn 328. Đây là bề rộng của dải chín logo (ba ví, ba ngân hàng, ba thẻ), tính cả lề trong của dải:</p>
${tbl(["Hàng cao", "Khoảng cách", "Mỗi hàng", "Dải rộng", "Vừa 328 px?"], [
    ["36 px", "10 px", "Cả 9", "640 px", "Không"],
    ["36 px", "10 px", "4", "360 px", "Không"],
    ["36 px", "10 px", "3", "310 px", "Vừa"],
    ["30 px", "10 px", "4", "305 px", "Vừa"],
    ["24 px", "10 px", "5", "264 px", "Vừa"],
  ])}
<p>Lỗi hay gặp là để ảnh tự co lại cho vừa. Dải 640 pixel ép vào 328 thì hàng logo chỉ còn cao 18 pixel, tên ngân hàng bên trong còn khoảng 8. Hãy ngắt thành nhiều hàng, hoặc bày ít logo hơn.</p>
<p>Về khoảng cách, khoảng một phần tư tới một nửa chiều cao hàng là đủ tách các logo mà không rời rạc: 10 hoặc 16 pixel khi hàng cao 36.</p>

<h2 id="tap">Trong danh sách, cho bấm được cả dòng</h2>
<p>WCAG 2.2 đặt mức tối thiểu cho thứ cần chạm là 24 × 24 pixel CSS, có vài ngoại lệ. Đó là mức sàn. Một dòng thanh toán còn rộng chỗ, nên để cả dòng nhận chạm, đừng chỉ mỗi ô tròn nhỏ:</p>
${blk("checkout.html", row("Ví MoMo", "Thẻ label phủ cả dòng, chạm chỗ nào cũng chọn MoMo"), "html")}
<p>Ở đây <code>alt</code> của logo để trống vì tên đã viết ngay bên cạnh. Nếu không, trình đọc màn hình sẽ đọc "MoMo" hai lần.</p>

<h2 id="embed">Có ngay một dải mà không cần thiết kế</h2>
<p>Trang tạo dải xuất SVG, PNG, HTML và React. Nếu nền tảng bán hàng của bạn chỉ nhận ảnh thì dẫn link tới ảnh. Khi đó <code>alt</code> phải kể tên từng cách trả tiền, vì chúng chỉ xuất hiện trong hình:</p>
${blk("footer.html", embed("Nhận thanh toán bằng MoMo, Zalopay, VNPAY, Visa, Mastercard và JCB"), "html")}
<p><a href="../payments/?${Q}">Mở dải này trong trang tạo dải</a> để chỉnh.</p>

<h2 id="mistakes">Những lỗi nên soát lại</h2>
<ul>
<li><b>Có logo của cách trả tiền mà bạn không nhận.</b> Khách vào vì thấy JCB mà không dùng được thì bạn mất đơn ở bước cuối. Ngừng nhận cách nào thì gỡ logo ngay hôm đó.</li>
<li><b>Đổi màu hoặc kéo méo logo.</b> Chuyển cả dải sang xám là cách nhiều nơi dùng. Tô riêng một logo theo màu shop của bạn thì không nên.</li>
<li><b>Nền tối.</b> Tên của nhiều ngân hàng chìm mất. Xem bài <a href="../guides/bank-logos-dark-mode/">logo ngân hàng trên nền tối</a>.</li>
<li><b>Ngụ ý hợp tác.</b> "Nhận thanh toán bằng" là một sự thật. "Đối tác của chúng tôi" là điều bạn phải chứng minh được.</li>
</ul>
<p>Các tổ chức thẻ và ví có quy định riêng về logo, cổng thanh toán của bạn cũng có thể có thêm. Mình không chép lại ở đây vì chúng thay đổi. Hãy hỏi cổng thanh toán bản mới nhất trước khi in bất cứ thứ gì.</p>
`,
  sources: [
    ["W3C, giải thích tiêu chí Target Size (Minimum): 24 × 24 pixel CSS (tiếng Anh)", "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"],
    ["NAPAS, chuyển khoản bằng mã VietQR (tiếng Anh)", "https://en.napas.com.vn/napas-fastfund-247-with-vietqr-code-service"],
    ["Mã nguồn phần xếp logo của trang tạo dải", "https://github.com/RinNguyens/vnlogos/blob/main/web/src/lib/strip-core.ts"],
  ],
}
