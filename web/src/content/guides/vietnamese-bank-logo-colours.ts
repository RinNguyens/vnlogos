// The numbers here are a snapshot of 28 December 2026, measured from the logo files (bank-colours.json).
import type { GuideText } from "@/content/guides"

export const en: GuideText = {
  intro: "Open the transfer screen of any Vietnamese banking app and the list of banks looks like one long blue stripe. We measured the logos to see how blue it really is.",
  body: `
<h2 id="count">The count</h2>
<p>vnlogos holds the logos of 74 banks, e-wallets and finance companies used in Vietnam, once the Hà Nội and Hồ Chí Minh City branches of the same foreign bank are counted as one. For each logo we looked at every pixel and asked which colour covers the most area, leaving out black, white and grey.</p>
<!--fig:colours-->
<p>Blue leads in 34 logos, or 46%. Red follows with 17, then green and orange with 8 each. If you also count logos where blue is a supporting colour covering at least a tenth of the logo, 42 of the 74 contain it.</p>

<h2 id="surprises">What the logo shows and what the colour list says</h2>
<p>Measuring pixels gives some answers that a list of brand colours would not:</p>
<ul>
<li><b>SHB</b> has orange as its main colour in our own data. In the logo file, blue covers 60% and orange 40%, because the three letters are blue.</li>
<li><b>Sacombank</b> is listed as blue in the same data, but its logo in the library is entirely gold.</li>
<li><b>PVcomBank</b> is yellow first (52%) and blue second (37%).</li>
<li><b>Techcombank</b> is 74% red. The rest is the near-black word "BANK", a part that matters a lot <a href="../guides/bank-logos-dark-mode/">on a dark background</a>.</li>
</ul>
<p>The border between blue and green is a choice too. We draw it at a hue of 170 degrees, so teal logos such as BIDV, ABBANK and KEB Hana count as blue. Move the line to 190 degrees and those three turn green: blue drops to 31, green rises to 11, and blue still leads by a wide margin.</p>

<h2 id="why">So why blue?</h2>
<p>The usual answer is that blue means trust. It may be true, but a count of logos cannot prove it, and our records hold no statement from a bank explaining its choice. Here is what the numbers do support.</p>
<p><b>Blue is common everywhere, and more so in banking.</b> Among the 903 other brands in the library, blue is also the most frequent main colour, with 290 brands, about 32%. Banks and wallets are at 46%. So part of the pattern belongs to company logos in general, and part of it to finance. The two figures are not measured in quite the same way: for brands we used the main colour of the square tile, not every pixel.</p>
<p><b>Deep blue is practical on white.</b> A small logo on paper, a card or a white app screen needs contrast. Of the 40 entries whose recorded main colour is blue, 37 reach a contrast of 4.5:1 on white, the level accessibility guidelines ask of normal text. Red manages it in 9 of 15, green in 4 of 11 and orange in 2 of 6. A bank that picks a strong blue gets a readable logo without trying.</p>
<p><b>Red is the usual partner.</b> In 14 logos both blue and red cover at least a tenth of the area, among them VietinBank, MB, NCB, VietABank and Hong Leong Bank. A second colour is one way to stand apart when the first is shared with so many others.</p>

<h2 id="design">What this means if you build a bank list</h2>
<ul>
<li><b>Do not identify a bank by colour.</b> A blue dot next to an account number could be any of 34 names. Show the logo and write the name beside it.</li>
<li><b>Avoid colouring whole rows or cards from the brand colour alone.</b> Two blue cards in one wallet look like the same bank. Add the logo, the name and the last digits.</li>
<li><b>Prefer the round icon in a dense list.</b> The shape of the symbol separates two blue banks sooner than the shade does. Every bank in the <a href="../category/banks/">bank logo collection</a> has one.</li>
<li><b>Let people search and pin.</b> In a list this uniform, typing "MB" is faster than scanning.</li>
</ul>

<h2 id="method">How we measured</h2>
<p>Each logo file was drawn 1,200 pixels wide. Transparent pixels were skipped. A pixel counts as neutral when it is very dark or has almost no saturation; every other pixel goes to a family by hue: red, orange, yellow, green, blue, or purple and pink. Browns fall under orange, which is where LPBank lands. The leading colour is the largest family that is not neutral.</p>
<p>The library covers the banks people meet in Vietnamese apps, including branches of foreign banks and digital brands such as Timo and Cake. It is not a list of licensed banks, and logos change. The figures are from 28 December 2026.</p>
`,
  sources: [
    ["The bank list and colours in the vnlogos repository", "https://github.com/RinNguyens/vnlogos/blob/main/data/banks.json"],
    ["W3C, Understanding Contrast (Minimum): the 4.5:1 level", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
  ],
}

export const vi: GuideText = {
  intro: "Mở màn hình chuyển khoản của một app ngân hàng bất kỳ, danh sách ngân hàng trông như một dải xanh dài. vnlogos đo từng logo để xem thật ra xanh đến mức nào.",
  body: `
<h2 id="count">Kết quả đếm</h2>
<p>vnlogos có logo của 74 ngân hàng, ví điện tử và công ty tài chính dùng ở Việt Nam, khi gộp chi nhánh Hà Nội và TP. Hồ Chí Minh của cùng một ngân hàng nước ngoài làm một. Với mỗi logo, mình xét từng điểm ảnh rồi hỏi: bỏ đen, trắng và xám ra thì màu nào chiếm nhiều diện tích nhất?</p>
<!--fig:colours-->
<p>Xanh dương dẫn đầu ở 34 logo, tức 46%. Đỏ đứng sau với 17, rồi xanh lá và cam, mỗi màu 8. Nếu tính cả những logo có xanh dương làm màu phụ, chiếm từ một phần mười diện tích trở lên, thì 42 trong 74 logo có màu này.</p>

<h2 id="surprises">Màu trong logo và màu trong bảng màu</h2>
<p>Đo bằng điểm ảnh cho ra vài điều mà bảng màu thương hiệu không cho thấy:</p>
<ul>
<li><b>SHB</b> có màu chính là cam trong chính dữ liệu của vnlogos. Trong file logo, xanh dương chiếm 60% còn cam 40%, vì ba chữ cái màu xanh.</li>
<li><b>Sacombank</b> cũng trong dữ liệu đó được ghi là xanh dương, nhưng logo trong thư viện vàng toàn bộ.</li>
<li><b>PVcomBank</b> nhiều vàng nhất (52%), xanh dương đứng thứ hai (37%).</li>
<li><b>Techcombank</b> có 74% là đỏ. Phần còn lại là chữ "BANK" gần như đen, và phần này rất đáng để ý khi đặt logo <a href="../guides/bank-logos-dark-mode/">trên nền tối</a>.</li>
</ul>
<p>Ranh giới giữa xanh dương và xanh lá cũng là một lựa chọn. Mình đặt ở góc màu 170 độ, nên các logo xanh ngả lục như BIDV, ABBANK và KEB Hana được tính là xanh dương. Dời ranh giới lên 190 độ thì ba logo này sang nhóm xanh lá: xanh dương còn 31, xanh lá lên 11, và xanh dương vẫn dẫn đầu khá xa.</p>

<h2 id="why">Vậy vì sao lại là xanh?</h2>
<p>Câu trả lời hay gặp là "xanh tạo cảm giác tin cậy". Có thể đúng, nhưng đếm logo thì không chứng minh được điều đó, và trong dữ liệu của vnlogos cũng không có lời giải thích nào từ chính ngân hàng. Các con số chỉ cho phép nói mấy điều sau.</p>
<p><b>Xanh dương phổ biến ở mọi ngành, riêng ngân hàng còn nhiều hơn.</b> Trong 903 thương hiệu khác của thư viện, xanh dương cũng là màu chính gặp nhiều nhất, với 290 thương hiệu, khoảng 32%. Ở ngân hàng và ví là 46%. Nghĩa là một phần thói quen này thuộc về logo công ty nói chung, một phần thuộc về ngành tài chính. Hai con số đo hơi khác nhau: với thương hiệu, mình lấy màu chính của ô logo vuông chứ không đo từng điểm ảnh.</p>
<p><b>Xanh đậm rất tiện trên nền trắng.</b> Logo nhỏ trên giấy, trên thẻ hay trên màn hình app nền trắng cần độ tương phản. Trong 40 mục có màu chính ghi là xanh dương, 37 mục đạt tương phản 4,5:1 trên nền trắng, mức mà hướng dẫn về khả năng tiếp cận yêu cầu cho chữ thường. Đỏ đạt 9 trên 15, xanh lá 4 trên 11, cam 2 trên 6. Ngân hàng nào chọn xanh đậm thì logo tự nhiên đã dễ đọc.</p>
<p><b>Màu đi kèm hay gặp là đỏ.</b> Có 14 logo mà cả xanh dương lẫn đỏ đều chiếm từ một phần mười diện tích, như VietinBank, MB, NCB, VietABank và Hong Leong Bank. Khi màu thứ nhất trùng với quá nhiều nơi, màu thứ hai là một cách để khác đi.</p>

<h2 id="design">Nếu bạn đang làm danh sách ngân hàng</h2>
<ul>
<li><b>Đừng dùng màu để nhận diện ngân hàng.</b> Một chấm xanh cạnh số tài khoản có thể là bất kỳ ai trong 34 cái tên. Hãy hiện logo và viết tên bên cạnh.</li>
<li><b>Đừng tô cả dòng hay cả thẻ chỉ bằng màu thương hiệu.</b> Hai thẻ xanh trong cùng một ví trông như cùng một ngân hàng. Thêm logo, tên và mấy số cuối.</li>
<li><b>Danh sách dày thì dùng icon tròn.</b> Hình dáng biểu tượng giúp phân biệt hai ngân hàng cùng màu xanh nhanh hơn sắc độ. Ngân hàng nào trong <a href="../category/banks/">bộ logo ngân hàng</a> cũng có icon tròn.</li>
<li><b>Cho tìm kiếm và ghim.</b> Với một danh sách đồng màu như vậy, gõ "MB" nhanh hơn dò bằng mắt.</li>
</ul>

<h2 id="method">Cách đo</h2>
<p>Mỗi file logo được vẽ ra ở bề ngang 1.200 điểm ảnh. Điểm trong suốt thì bỏ qua. Điểm rất tối hoặc gần như không có sắc thì tính là trung tính; các điểm còn lại xếp theo góc màu vào sáu nhóm: đỏ, cam, vàng, xanh lá, xanh dương, tím và hồng. Màu nâu rơi vào nhóm cam, nên LPBank nằm ở đó. Màu dẫn đầu là nhóm lớn nhất, không tính trung tính.</p>
<p>Thư viện gồm những ngân hàng người dùng hay gặp trong app ở Việt Nam, kể cả chi nhánh ngân hàng nước ngoài và thương hiệu số như Timo hay Cake. Đây không phải danh sách ngân hàng được cấp phép, và logo có thể thay đổi. Số liệu tính đến ngày 28/12/2026.</p>
`,
  sources: [
    ["Danh sách ngân hàng và màu trong repo vnlogos", "https://github.com/RinNguyens/vnlogos/blob/main/data/banks.json"],
    ["W3C, giải thích tiêu chí Contrast (Minimum): mức 4,5:1 (tiếng Anh)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
  ],
}
