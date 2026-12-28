// The numbers here are a snapshot of 28 December 2026, measured from the brand tiles (brand-colours.json).
import { tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

export const en: GuideText = {
  intro: "Red for hotpot, blue for hospitals, black for clothes. It feels true when you walk down a street in Vietnam. We measured 603 brand logos to see where it holds and where it does not.",
  body: `
<h2 id="overall">Blue first, but look at who is counted</h2>
<p>The library files 603 brands under Vietnam. They include foreign chains that trade here, such as Domino's and Watsons, so read this as "logos people meet in Vietnam" and not "Vietnamese companies". For each one we took the square logo tile and asked which colour covers the most area once white, black and grey are set aside.</p>
<p>Blue leads in 219 brands (36%), red in 157 (26%). Another 70 are black, white or grey, with little or no colour. Orange has 67, green 57, purple and pink 18, yellow 15.</p>
<p>That gap has a simple cause: 111 of the 603 are universities, and 70 of those are blue. Leave them out and blue falls to 149 of 492, with red right behind at 136. Outside campuses, the two are close to level.</p>

<h2 id="by-industry">Ten industries side by side</h2>
<!--fig:industries-->
<p>The average hides most of what is interesting. Four patterns stand out.</p>

<h2 id="food">Eating out is warm, milk is blue</h2>
<p>Of 55 coffee shops, restaurants, bakeries and fast food chains, 38 lead with red, orange or yellow. Only 4 are blue: Katinat, Pizza 4P's, Domino's and Paris Baguette.</p>
<p>Packaged food splits by shelf. Red leads in 10 of 24 makers, among them Vifon, Acecook, Bibica and Kinh Đô. Blue has 6, and 5 of those sell milk: Vinamilk, TH true MILK, Mộc Châu Milk, Dalatmilk and Dutch Lady.</p>
<!--fig:shelves-->
<p>So "food is red" is too broad. A new milk brand in red would stand out on the shelf, and a new hotpot place in red would not.</p>

<h2 id="health">No health brand leads with red</h2>
<p>We counted 21 hospitals, drug makers, pharmacies and beauty shops. Blue leads in 11 and green in 5. Not one leads with red, although four have a little of it. We have no statement from these companies saying why, so we will not guess. If you are drawing a logo for a clinic, red is at least a colour your neighbours are not using.</p>

<h2 id="shops">Shops are red, clothes are black</h2>
<p>Red leads in 18 of 36 supermarkets, convenience stores and electronics chains, with blue at 10. Fashion goes the other way: 26 of 41 logos have almost no colour at all. Architecture firms are similar, with 6 of 12.</p>
<p>Foreign names in the library also use less colour. Of the 300 brands filed as international, 92 are black, white or grey (31%), against 12% of the brands filed under Vietnam. Part of that is the mix, since the international list has more fashion, cars and technology.</p>

<h2 id="use">How to use this</h2>
${tbl(["If you are", "What the count suggests"], [
    ["Choosing a logo colour", "Look at your own industry's row, not the national total. Pick the common colour to look familiar, or a rare one to be spotted."],
    ["Drawing a map or a list of shops", "Do not colour categories by brand colour. Red would mean food, supermarkets and telecoms at once."],
    ["Building a spending app", "Give each category its own neutral icon, and let the logo carry the brand's colour."],
    ["Making a sponsor wall", "Expect many blues and reds. Sort by size or name, because sorting by colour leaves two big blocks and a few leftovers."],
  ])}
<p>For banks alone, where blue is stronger still, see <a href="../guides/vietnamese-bank-logo-colours/">why so many Vietnamese bank logos are blue</a>.</p>

<h2 id="method">How we measured</h2>
<p>Each tile was scaled to 400 pixels and split into colour families by hue: red, orange, yellow, green, blue, purple and pink. White does not count. A logo goes to black, white and grey when less than a fifth of the remaining area has a colour. Browns and golds fall under orange, teal under blue.</p>
<p>Three limits. The tile is not always the whole story, since a brand may use another colour in its shops. Some rows are small: telecoms has 15 brands, and 6 of them are Viettel's networks abroad. And the list is what the library holds, not a sample of every business in the country, so universities are well covered and corner shops are not. The figures are from 28 December 2026. You can browse the same logos <a href="../category/food-drinks/">by category</a>.</p>
`,
  sources: [
    ["The brand list and categories in the vnlogos repository", "https://github.com/RinNguyens/vnlogos/blob/main/data/brands.json"],
    ["The counts behind the chart", "https://github.com/RinNguyens/vnlogos/blob/main/web/src/content/guides/brand-colours.json"],
  ],
}

export const vi: GuideText = {
  intro: "Quán lẩu màu đỏ, bệnh viện màu xanh, tiệm quần áo màu đen. Đi ngoài đường thì thấy đúng như vậy. Mình đo 603 logo thương hiệu để xem điều đó đúng tới đâu và sai ở chỗ nào.",
  body: `
<h2 id="overall">Xanh dương đứng đầu, nhưng phải xem đang đếm ai</h2>
<p>Thư viện xếp 603 thương hiệu vào nhóm Việt Nam. Trong đó có cả chuỗi nước ngoài đang bán ở đây như Domino's hay Watsons, nên hãy hiểu đây là "logo người Việt hay gặp", không phải "công ty Việt". Với mỗi thương hiệu, mình lấy logo dạng ô vuông rồi hỏi: bỏ trắng, đen và xám ra thì màu nào chiếm nhiều diện tích nhất?</p>
<p>Xanh dương dẫn đầu ở 219 thương hiệu (36%), đỏ ở 157 (26%). Có 70 logo chỉ đen, trắng, xám, hầu như không có màu. Cam có 67, xanh lá 57, tím và hồng 18, vàng 15.</p>
<p>Khoảng cách đó có một lý do đơn giản: 111 trong 603 là trường đại học, và 70 trường màu xanh dương. Bỏ các trường ra thì xanh dương còn 149 trên 492, đỏ theo sát với 136. Ngoài khuôn viên trường, hai màu gần như ngang nhau.</p>

<h2 id="by-industry">Mười ngành đặt cạnh nhau</h2>
<!--fig:industries-->
<p>Con số chung che mất phần thú vị nhất. Có bốn điều nhìn ra ngay.</p>

<h2 id="food">Hàng ăn màu nóng, sữa màu xanh</h2>
<p>Trong 55 quán cà phê, nhà hàng, tiệm bánh và chuỗi đồ ăn nhanh, 38 nơi có đỏ, cam hoặc vàng dẫn đầu. Chỉ 4 nơi màu xanh dương: Katinat, Pizza 4P's, Domino's và Paris Baguette.</p>
<p>Đồ ăn đóng gói thì chia theo kệ hàng. Đỏ dẫn đầu ở 10 trong 24 nhà sản xuất, như Vifon, Acecook, Bibica và Kinh Đô. Xanh dương có 6, và 5 trong số đó bán sữa: Vinamilk, TH true MILK, Mộc Châu Milk, Dalatmilk và Cô Gái Hà Lan.</p>
<!--fig:shelves-->
<p>Vậy nên nói "đồ ăn thì màu đỏ" là quá rộng. Một hãng sữa mới dùng màu đỏ sẽ nổi trên kệ, còn một quán lẩu mới dùng màu đỏ thì không.</p>

<h2 id="health">Không thương hiệu sức khoẻ nào lấy đỏ làm chính</h2>
<p>Mình đếm 21 bệnh viện, hãng dược, nhà thuốc và cửa hàng làm đẹp. Xanh dương dẫn đầu ở 11, xanh lá ở 5. Không nơi nào có đỏ dẫn đầu, dù bốn logo có một chút màu này. Mình không có phát biểu nào của các đơn vị này giải thích lý do, nên không đoán. Nếu bạn đang vẽ logo cho phòng khám thì ít nhất cũng biết đỏ là màu các nơi khác không dùng.</p>

<h2 id="shops">Cửa hàng màu đỏ, quần áo màu đen</h2>
<p>Đỏ dẫn đầu ở 18 trong 36 siêu thị, cửa hàng tiện lợi và chuỗi điện máy, xanh dương có 10. Thời trang thì ngược lại: 26 trong 41 logo hầu như không có màu. Các văn phòng kiến trúc cũng vậy, 6 trong 12.</p>
<p>Các tên tuổi quốc tế trong thư viện cũng ít dùng màu hơn. Trong 300 thương hiệu thuộc nhóm quốc tế, 92 logo chỉ đen, trắng, xám (31%), so với 12% ở nhóm Việt Nam. Một phần là do thành phần khác nhau, vì nhóm quốc tế có nhiều thời trang, xe và công nghệ hơn.</p>

<h2 id="use">Dùng kết quả này thế nào</h2>
${tbl(["Nếu bạn đang", "Con số gợi ý"], [
    ["Chọn màu cho logo", "Xem hàng của ngành mình, đừng xem con số chung. Chọn màu phổ biến để trông quen, chọn màu hiếm để dễ nhận ra."],
    ["Vẽ bản đồ hoặc danh sách cửa hàng", "Đừng tô màu nhóm theo màu thương hiệu. Đỏ sẽ vừa là đồ ăn, vừa là siêu thị, vừa là viễn thông."],
    ["Làm app chi tiêu", "Mỗi nhóm dùng một icon trung tính riêng, để màu thương hiệu cho logo."],
    ["Làm bảng logo nhà tài trợ", "Sẽ có rất nhiều xanh dương và đỏ. Xếp theo cỡ hoặc theo tên, vì xếp theo màu sẽ ra hai mảng lớn và vài logo lẻ."],
  ])}
<p>Riêng ngân hàng, nơi xanh dương còn áp đảo hơn, xem bài <a href="../guides/vietnamese-bank-logo-colours/">vì sao logo ngân hàng Việt Nam nhiều màu xanh dương</a>.</p>

<h2 id="method">Cách đo</h2>
<p>Mỗi ô logo được thu về 400 điểm ảnh rồi chia theo họ màu: đỏ, cam, vàng, xanh lá, xanh dương, tím và hồng. Màu trắng không tính. Logo được xếp vào nhóm đen, trắng, xám khi phần có màu chưa tới một phần năm diện tích còn lại. Nâu và vàng đồng tính vào cam, xanh ngọc tính vào xanh dương.</p>
<p>Có ba giới hạn. Ô logo không nói hết mọi chuyện, vì thương hiệu có thể dùng màu khác ở cửa hàng. Vài hàng có ít mẫu: viễn thông chỉ có 15 thương hiệu, trong đó 6 là mạng của Viettel ở nước ngoài. Và đây là những gì thư viện đang có, không phải mẫu đại diện cho mọi cơ sở kinh doanh, nên trường đại học khá đủ còn tiệm tạp hoá thì không. Số liệu đo ngày 28/12/2026. Bạn có thể xem chính những logo này <a href="../category/food-drinks/">theo ngành</a>.</p>
`,
  sources: [
    ["Danh sách thương hiệu và ngành trong kho mã vnlogos", "https://github.com/RinNguyens/vnlogos/blob/main/data/brands.json"],
    ["Số đếm dùng cho biểu đồ", "https://github.com/RinNguyens/vnlogos/blob/main/web/src/content/guides/brand-colours.json"],
  ],
}
