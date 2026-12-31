// The numbers here are from data/wards.json as of 12 December 2026 (Cục Thống kê's list).
import { blk, tbl } from "@/components/text/parse"
import type { GuideText } from "@/content/guides"

const TAN_AN: [string, string, string, string][] = [
  ["02320", "xã", "commune", "Tuyên Quang"], ["07682", "phường", "ward", "Bắc Ninh"], ["11167", "xã", "commune", "Hải Phòng"], ["17305", "xã", "commune", "Nghệ An"],
  ["24163", "phường", "ward", "Đắk Lắk"], ["26179", "xã", "commune", "Đồng Nai"], ["27712", "phường", "ward", "Tây Ninh"], ["29278", "xã", "commune", "Vĩnh Long"],
  ["30388", "xã", "commune", "An Giang"], ["31147", "phường", "ward", "Cần Thơ"],
]
const PAIRS: [string, string, string][] = [
  ["Thái Nguyên", "xã Văn Lang", "xã Văn Lăng"], ["Hải Phòng", "xã Cẩm Giang", "xã Cẩm Giàng"], ["Thanh Hóa", "xã Đồng Tiến", "phường Đông Tiến"],
  ["Quảng Ngãi", "xã Sơn Hà", "xã Sơn Hạ"], ["Quảng Ngãi", "xã Ba Tơ", "xã Ba Tô"], ["Đồng Nai", "xã Lộc Thạnh", "xã Lộc Thành"],
  ["Hồ Chí Minh", "xã Thanh An", "xã Thạnh An"], ["Tây Ninh", "xã Tân Thành", "xã Tân Thạnh"], ["Đồng Tháp", "xã Tân Thành", "xã Tân Thạnh"], ["Đồng Tháp", "phường Mỹ Tho", "xã Mỹ Thọ"],
]

const JS = `import { search, province } from "vnlogos/address"

for (const w of search("tan an", { limit: 50 })) {
  console.log(w.code, w.type, w.name, "·", province(w.provinceCode).name)
}
// 02320 xã Tân An · Tuyên Quang
// 07682 phường Tân An · Bắc Ninh
// …`
const HTTP = `curl "https://vnlogos.com/api/address?q=tan%20an&limit=10"
curl "https://vnlogos.com/api/address/check?province=80&ward=26743"`

export const en: GuideText = {
  intro: "Since the 2025 reorganisation a Vietnamese address is a street, a ward and a province. That is short enough to tempt people into dropping the province. The list of wards shows why you should not.",
  body: `
<h2 id="numbers">One in four shares its name</h2>
<p>Vietnam now has 34 provinces and centrally run cities, divided into 3,321 communes (xã), wards (phường) and special zones (đặc khu). Those 3,321 places use only 2,853 different names. 313 names appear more than once, and the places carrying them add up to 781, almost one in four.</p>
<p>The most repeated are Tân An (10 places), Tân Thành (9), Tân Tiến (8) and Bình Minh (7). Knowing whether it is a xã or a phường helps less than you might hope: even with the type in front, 562 places still share their full name with another.</p>

<h2 id="tan-an">Ten places called Tân An</h2>
${tbl(["Code", "Type", "Province or city"], TAN_AN.map(([c, , t, p]) => [`<code>${c}</code>`, t, p]))}
<p>They run from Tuyên Quang near the northern border to An Giang in the south-west. A parcel for "phường Tân An" could go to Bắc Ninh, Đắk Lắk, Tây Ninh or Cần Thơ.</p>

<h2 id="unique">With the province, every name is unique</h2>
<p>Here is the good news. Inside a single province, no two places share the same name. All 3,321 can be told apart by name and province together, so "Tân An, Cần Thơ" is a complete answer. As long as the accents survive.</p>

<h2 id="accents">Drop the accents and ten pairs merge</h2>
<p>People type without accents, and old systems strip them. The number of places with a shared name then grows from 781 to 949, and Tân Thành, Tân Thạnh and similar names fall together into a group of 15. More importantly, the province stops being enough in ten cases:</p>
${tbl(["Province or city", "First place", "Second place"], PAIRS.map(([p, a, b]) => [p, a, b]))}
<p>"Ba To, Quang Ngai" is two different communes. "Tan Thanh, Tay Ninh" is as well. In eight of the ten pairs both places are xã, so the type does not separate them either. If your form or label printer removes accents, these are the addresses that go wrong without any error message.</p>

<h2 id="old-names">Old province names live on as ward names</h2>
<p>41 wards and communes carry the name of a province, either one that exists today or one that was merged away. Some sit where you would expect: phường Bình Dương is in Hồ Chí Minh City, which absorbed the old Bình Dương province. Others do not:</p>
<ul>
<li>xã Bình Dương is in Gia Lai</li>
<li>xã Quảng Ninh exists in both Thanh Hóa and Quảng Trị</li>
<li>phường Khánh Hòa is in Cần Thơ</li>
<li>xã Hà Nam is in Hải Phòng</li>
<li>xã Thái Bình exists in Tuyên Quang and in Lạng Sơn</li>
</ul>
<p>Code that scans an address for a province name will trip over these. Read the address from the end, where the province is written, and match the ward only inside that province.</p>

<h2 id="store">What to store</h2>
<ul>
<li><b>Ask for the province first</b>, then offer only the wards inside it. The longest list is Hồ Chí Minh City with 168, short enough to search.</li>
<li><b>Save the two codes</b>, two digits for the province and five for the ward, next to the text the customer saw. Keep codes as text: 02320 loses its first zero as a number.</li>
<li><b>Accept typing without accents, but show results with them</b>, and show the province in every row.</li>
<li><b>Let the customer choose between near twins.</b> For "ba to" in Quảng Ngãi, list Ba Tơ and Ba Tô. Do not pick the first.</li>
<li><b>Record the date of your list.</b> Ours is from 12 December 2026. Names and boundaries can change again.</li>
</ul>

<h2 id="try">Try it</h2>
<p>The list ships with vnlogos. In JavaScript:</p>
${blk("wards.ts", JS, "ts")}
<p>The search looks for the words you type, so with a high limit it also returns names that contain them, such as Tân An Hội. Over HTTP, without installing anything:</p>
${blk("Terminal", HTTP, "sh")}
<p>The second call asks whether ward 26743 belongs to Tây Ninh. It answers no, and adds that this is phường Bến Thành in Hồ Chí Minh City. The <a href="../docs/#address">docs</a> cover the address picker for React, Vue and Svelte. For names, phone numbers and the rest of a Vietnamese form, see <a href="../vietnam/">Building for Vietnam</a>.</p>
`,
  sources: [
    ["National Statistics Office, list of administrative units (as of 12 December 2026)", "https://danhmuchanhchinh.nso.gov.vn/DMDVHC.asmx"],
    ["Government portal, the 34 provinces after Resolution 202/2025/QH15 (in Vietnamese)", "https://xaydungchinhsach.chinhphu.vn/chi-tiet-34-don-vi-hanh-chinh-cap-tinh-tu-12-6-2025-119250612141845533.htm"],
    ["Government portal, the 3,321 commune-level units (in Vietnamese)", "https://xaydungchinhsach.chinhphu.vn/danh-sach-3321-don-vi-hanh-chinh-cap-xa-tai-34-tinh-thanh-sau-sap-xep-sap-nhap-119250710102358656.htm"],
  ],
}

export const vi: GuideText = {
  intro: "Từ đợt sắp xếp năm 2025, một địa chỉ chỉ còn số nhà, tên đường, phường hoặc xã, và tỉnh thành. Ngắn vậy nên nhiều người bỏ luôn tên tỉnh. Nhìn vào danh sách phường, xã sẽ thấy vì sao không nên.",
  body: `
<h2 id="numbers">Cứ bốn nơi thì gần một nơi trùng tên</h2>
<p>Cả nước hiện có 34 tỉnh, thành phố, chia thành 3.321 xã, phường và đặc khu. Nhưng 3.321 nơi đó chỉ dùng 2.853 cái tên. Có 313 tên xuất hiện nhiều hơn một lần, và số nơi mang những tên này là 781, gần một phần tư.</p>
<p>Trùng nhiều nhất là Tân An (10 nơi), Tân Thành (9), Tân Tiến (8) và Bình Minh (7). Biết thêm là xã hay phường cũng không giúp được nhiều: ghi đủ cả "xã", "phường" phía trước thì vẫn còn 562 nơi trùng nguyên tên với nơi khác.</p>

<h2 id="tan-an">Mười nơi tên Tân An</h2>
${tbl(["Mã", "Loại", "Tỉnh, thành phố"], TAN_AN.map(([c, t, , p]) => [`<code>${c}</code>`, t, p]))}
<p>Mười nơi này trải từ Tuyên Quang ở phía Bắc tới An Giang ở miền Tây. Một gói hàng ghi "phường Tân An" có thể đi Bắc Ninh, Đắk Lắk, Tây Ninh hoặc Cần Thơ.</p>

<h2 id="unique">Thêm tên tỉnh thì không còn trùng</h2>
<p>Tin vui là trong cùng một tỉnh, không có hai nơi nào trùng tên. Cả 3.321 nơi đều phân biệt được bằng tên kèm tỉnh, nên "Tân An, Cần Thơ" là đủ. Với điều kiện còn nguyên dấu.</p>

<h2 id="accents">Bỏ dấu đi thì mười cặp nhập làm một</h2>
<p>Người dùng hay gõ không dấu, còn hệ thống cũ thì tự bỏ dấu. Khi đó số nơi trùng tên tăng từ 781 lên 949, và Tân Thành, Tân Thạnh cùng các tên gần giống dồn thành một nhóm 15 nơi. Đáng ngại hơn, có mười trường hợp mà thêm tên tỉnh cũng không đủ:</p>
${tbl(["Tỉnh, thành phố", "Nơi thứ nhất", "Nơi thứ hai"], PAIRS.map(([p, a, b]) => [p, a, b]))}
<p>"Ba To, Quang Ngai" là hai xã khác nhau. "Tan Thanh, Tay Ninh" cũng vậy. Ở tám trong mười cặp, cả hai đều là xã, nên ghi thêm loại cũng không phân biệt được. Nếu form hay máy in nhãn của bạn bỏ dấu, đây là những địa chỉ sẽ sai mà không báo lỗi gì.</p>

<h2 id="old-names">Tên tỉnh cũ vẫn còn trong tên phường, xã</h2>
<p>Có 41 phường, xã mang tên một tỉnh, gồm tỉnh đang có và tỉnh đã sáp nhập. Một số nằm đúng chỗ dễ đoán: phường Bình Dương thuộc TP. Hồ Chí Minh, nơi đã nhập tỉnh Bình Dương cũ. Số khác thì không:</p>
<ul>
<li>xã Bình Dương thuộc Gia Lai</li>
<li>xã Quảng Ninh có ở cả Thanh Hóa và Quảng Trị</li>
<li>phường Khánh Hòa thuộc Cần Thơ</li>
<li>xã Hà Nam thuộc Hải Phòng</li>
<li>xã Thái Bình có ở Tuyên Quang và Lạng Sơn</li>
</ul>
<p>Đoạn code nào dò tên tỉnh ở bất kỳ đâu trong địa chỉ sẽ nhầm ở đây. Nên đọc địa chỉ từ cuối lên, nơi ghi tên tỉnh, rồi chỉ tìm phường, xã trong tỉnh đó.</p>

<h2 id="store">Form địa chỉ nên lưu gì</h2>
<ul>
<li><b>Hỏi tỉnh trước</b>, rồi chỉ hiện phường, xã trong tỉnh đó. Danh sách dài nhất là TP. Hồ Chí Minh với 168 nơi, vẫn đủ ngắn để gõ tìm.</li>
<li><b>Lưu cả hai mã</b>, hai chữ số cho tỉnh và năm chữ số cho phường, xã, bên cạnh dòng chữ khách đã thấy. Lưu mã dạng chữ: 02320 mà lưu thành số thì mất số 0 đầu.</li>
<li><b>Cho gõ không dấu nhưng hiện kết quả có dấu</b>, và dòng nào cũng kèm tên tỉnh.</li>
<li><b>Để khách tự chọn khi có hai tên gần giống.</b> Với "ba to" ở Quảng Ngãi, hiện cả Ba Tơ và Ba Tô. Đừng tự lấy dòng đầu tiên.</li>
<li><b>Ghi lại ngày của danh sách.</b> Bản ở đây là ngày 12/12/2026. Tên và ranh giới có thể còn thay đổi.</li>
</ul>

<h2 id="try">Thử luôn</h2>
<p>Danh sách này có sẵn trong vnlogos. Với JavaScript:</p>
${blk("wards.ts", JS, "ts")}
<p>Hàm tìm theo các chữ bạn gõ, nên khi đặt giới hạn cao nó trả về cả những tên có chứa các chữ đó, như Tân An Hội. Qua HTTP thì không cần cài gì:</p>
${blk("Terminal", HTTP, "sh")}
<p>Lệnh thứ hai hỏi mã 26743 có thuộc Tây Ninh không. Câu trả lời là không, kèm giải thích đây là phường Bến Thành ở TP. Hồ Chí Minh. Phần <a href="../docs/#address">tài liệu</a> có bộ chọn địa chỉ cho React, Vue và Svelte. Về họ tên và các phần khác của một form cho người Việt, xem <a href="../vietnam/">Làm cho người Việt</a>.</p>
`,
  sources: [
    ["Cục Thống kê, danh mục đơn vị hành chính (bản ngày 12/12/2026)", "https://danhmuchanhchinh.nso.gov.vn/DMDVHC.asmx"],
    ["Cổng Thông tin điện tử Chính phủ, 34 đơn vị hành chính cấp tỉnh theo Nghị quyết 202/2025/QH15", "https://xaydungchinhsach.chinhphu.vn/chi-tiet-34-don-vi-hanh-chinh-cap-tinh-tu-12-6-2025-119250612141845533.htm"],
    ["Cổng Thông tin điện tử Chính phủ, danh sách 3.321 đơn vị hành chính cấp xã", "https://xaydungchinhsach.chinhphu.vn/danh-sach-3321-don-vi-hanh-chinh-cap-xa-tai-34-tinh-thanh-sau-sap-xep-sap-nhap-119250710102358656.htm"],
  ],
}
