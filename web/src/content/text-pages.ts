// The six text pages (about, contact, legal, license, privacy, contributing), in English and Vietnamese. Bodies are HTML; blk() and tbl() mark code blocks and tables
// for parse(), and "../x/" links point into the page's language.
import licenseRaw from "../../../LICENSE?raw"
import { blk, heads, parse, tbl, type Head, type Part } from "@/components/text/parse"
import { COMMISSION } from "@/content/commission"
import { CLAIM } from "@/content/claim"
import { REPO, banks, brands, dishes, flagCount, lineCount } from "@/lib/data"
import { LOCALE, type Lang, type Duo } from "@/lib/i18n"

export type Slug = "about" | "contact" | "legal" | "license" | "privacy" | "contributing"
type Text = { slug: Slug; title: string; description: string; intro: string; body: string }

export const UPDATED: Record<Duo, string> = { en: "28 December 2026", vi: "28/12/2026" }
/** The same day, for the dictionary languages. */
export const updatedIn = (lang: Lang) =>
  lang === "en" || lang === "vi" ? UPDATED[lang] : new Date(Date.UTC(2026, 11, 28)).toLocaleDateString(LOCALE[lang], { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })
// i18n
export const PAGES: [Slug, Record<Duo, string>][] = [
  ["about", { en: "About vnlogos", vi: "Giới thiệu vnlogos" }],
  ["contact", { en: "Contact", vi: "Liên hệ" }],
  ["legal", { en: "Legal notice", vi: "Thông tin pháp lý" }],
  ["license", { en: "MIT license", vi: "Giấy phép MIT" }],
  ["privacy", { en: "Privacy", vi: "Quyền riêng tư" }],
  ["contributing", { en: "Contributing", vi: "Đóng góp" }],
]

const removalUrl = `${REPO}/issues/new?template=removal.yml`
const addUrl = `${REPO}/issues/new?template=add-logo.yml`
const licenseText = licenseRaw.trim()

// Đặt vẽ riêng (/commission/) collects a brief and an email. Described here only while orders are open
// (`open` in web/src/content/commission.json): while it is closed nothing is collected.
const COMMISSION_VI = `
    <h2 id="commission">Đặt vẽ riêng</h2>
    <p>Khi bạn đặt vẽ ở trang <a href="../commission/">Đặt vẽ riêng</a>, máy chủ lưu gói bạn chọn, phần mô tả cần vẽ, tối đa năm link tham khảo, tên của bạn, và email để gửi file. Không có số điện thoại hay file tải lên. Brief, tên và email được gửi cho người duy trì qua email ngay khi bạn gửi đơn, để trả lời bạn. Brief được xoá khỏi cơ sở dữ liệu 90 ngày sau khi giao file; đơn hàng (mã đơn, số tiền, tên, email, ngôn ngữ của trang, ngày trả) được giữ lại để đối chiếu sổ sách.</p>
    <p>Mã đơn và một mã bí mật được giữ trong local storage của trình duyệt, khoá <code>vnlogos:commission-order</code>, để trang thanh toán nhớ đơn của bạn. Như đơn thẻ tài trợ, mã đơn được gắn với lượt truy cập mà nó đến từ đó (xem phần minkview ở trên). Dữ liệu nằm trong cơ sở dữ liệu Cloudflare D1 trên tài khoản của người duy trì, và chỉ người duy trì xem được.</p>
`
const COMMISSION_EN = `
    <h2 id="commission">Commissioned drawings</h2>
    <p>When you order on the <a href="../commission/">commission page</a>, the server keeps the package you chose, what you asked to be drawn, up to five reference links, your name, and the email the files go to. No phone number or uploaded file. The brief, name and email are mailed to the maintainer as soon as you send the order, so he can reply to you. The brief is deleted from the database 90 days after the files are delivered; the order (its code, amount, name, email, page language and the day it was paid) is kept for the accounts.</p>
    <p>The order code and a secret token are kept in your browser's local storage under <code>vnlogos:commission-order</code>, so the payment page remembers your order. As with sponsor-card orders, the order code is tied to the visit it came from (see minkview above). The data sits in a Cloudflare D1 database on the maintainer's account, and only the maintainer can see it.</p>
`

// Official brand pages (/claim/) send a name, a work email, file links, colours and a note, mailed to the
// maintainer and kept nowhere else. Described here only while claims are open (`open` in claim.json).
const CLAIM_VI = `
    <h2 id="claim">Nhận trang chính chủ</h2>
    <p>Khi một thương hiệu nhận trang của mình ở trang <a href="../claim/">Nhận trang chính chủ</a>, máy chủ đọc bản ghi DNS TXT <code>_vnlogos-claim</code> trên tên miền của thương hiệu qua DNS công khai của Cloudflare (1.1.1.1), rồi gửi tên người liên hệ, email công việc, các link file, màu và ghi chú cho người duy trì qua email, để duyệt và trả lời. Những thông tin đó không được lưu trong cơ sở dữ liệu hay ở đâu khác trên vnlogos: email gửi người duy trì là bản ghi duy nhất. Mã xác minh không được lưu ở đâu cả: nó được tính lại từ thương hiệu, tên miền và tháng mỗi khi cần.</p>
`
const CLAIM_EN = `
    <h2 id="claim">Official brand pages</h2>
    <p>When a brand claims its page on the <a href="../claim/">official pages</a> page, the server reads the DNS TXT record <code>_vnlogos-claim</code> on the brand's domain through Cloudflare's public DNS (1.1.1.1), then mails the contact name, work email, file links, colours and note to the maintainer, to review and reply. None of it is stored in a database or anywhere else on vnlogos: the mail to the maintainer is the only record. The verification token is not stored either: it is worked out again from the brand, the domain and the month whenever it is needed.</p>
`

// The text pages in Vietnamese. The English pages below are the reference text.
const TEXT_VI: Record<Slug, Text> = {
  legal: {
    slug: "legal", title: "Thông tin pháp lý",
    description: "Giấy phép MIT của vnlogos áp dụng cho phần nào, logo ngân hàng và thương hiệu được dùng ra sao, lấy từ đâu, và chủ sở hữu yêu cầu sửa hay gỡ logo thế nào.",
    intro: "Nói ngắn gọn: mã nguồn, dữ liệu và hình món ăn theo giấy phép MIT. Mỗi logo ngân hàng và thương hiệu thuộc về chủ sở hữu, và chỉ có ở đây để app hiển thị đúng ngân hàng hay cửa hàng nó nói tới.",
    body: `
    <p class="note">Đây là bản dịch. Nếu bản tiếng Việt và <a href="../../legal/" hreflang="en">bản tiếng Anh</a> khác nhau, bản tiếng Anh được dùng.</p>
    <h2 id="summary">Phần nào theo điều khoản nào</h2>
    ${tbl(["Phần", "Thuộc về", "Điều khoản"], [
      ["Mã nguồn, CLI, script build và website này", "Nguyễn Văn Rin và những người đóng góp", `<a href="../license/">MIT</a>`],
      ["Dữ liệu: tên, màu, cách in trên sao kê", "Nguyễn Văn Rin và những người đóng góp", `<a href="../license/">MIT</a>`],
      [`Icon và con dấu món ăn (${dishes.length})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icon địa danh và văn hoá (${lineCount})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
      [`Quốc kỳ (${flagCount})`, "thesvg.org, flag-icons, circle-flags, Wikimedia Commons", `Giấy phép mở (<a href="${REPO}/blob/main/THIRD_PARTY_NOTICES.md">ghi nguồn</a>)`],
      [`Logo ngân hàng (${banks.length})`, "Từng ngân hàng", "Nhãn hiệu. Chỉ dùng để nhận ra ngân hàng"],
      [`Logo thương hiệu (${brands.length})`, "Từng thương hiệu", "Nhãn hiệu. Chỉ dùng để nhận ra thương hiệu"],
    ])}

    <h2 id="trademarks">Nhãn hiệu và cách dùng logo</h2>
    <p>Mọi logo trong <code>logos/banks/</code> và <code>logos/brands/</code> là nhãn hiệu hoặc nhãn hiệu đã đăng ký của chủ sở hữu. Giấy phép MIT không trao quyền gì đối với các logo này.</p>
    <p>Logo được gom lại để app nhận ra một ngân hàng hay cửa hàng, ví dụ cạnh một thẻ, một khoản thanh toán hay một dòng sao kê. Đó là cách dùng chúng được dành cho.</p>
    <ul>
      <li><b>Nên</b> đặt logo cạnh đúng ngân hàng hay cửa hàng mà nó đại diện, ở kích thước và màu vẫn nhận ra được.</li>
      <li><b>Nên</b> đọc hướng dẫn thương hiệu của chủ sở hữu trước khi phát hành, và làm theo ở những chỗ họ chặt hơn trang này.</li>
      <li><b>Không</b> dùng logo để ngụ ý một quan hệ đối tác, tài trợ hay bảo trợ không có thật.</li>
      <li><b>Không</b> sửa logo theo cách làm sai lệch thương hiệu, hoặc dùng nó làm biểu tượng cho sản phẩm của chính bạn.</li>
    </ul>

    <h2 id="sources">Logo lấy từ đâu</h2>
    <p><b>Tile thương hiệu</b> phần lớn là icon ứng dụng chính thức của thương hiệu trên App Store Việt Nam. Khi không có icon phù hợp, file logo của chính thương hiệu, lấy từ website của họ, website của tập đoàn hoặc Wikimedia Commons, được đặt lên tile vuông màu thương hiệu. Một số được vẽ lại dạng vector từ file chính thức, và vài tile là chữ cái vì không tìm được logo chính thức. Nguồn của từng logo ghi trong <code>extra/sources.json</code> trong repository.</p>
    <p><b>Logo ngân hàng</b> lấy từ website của từng ngân hàng hoặc Wikimedia Commons. PNG quá lớn được thu nhỏ về cao 240 px.</p>

    <h2 id="affiliation">Không liên kết</h2>
    <p>vnlogos là dự án mã nguồn mở độc lập. Dự án không liên kết với, không được bảo trợ hay tài trợ bởi bất kỳ ngân hàng, tổ chức thẻ hay thương hiệu nào có trong đó, và chưa ai trong số họ xem xét website này.</p>

    <h2 id="accuracy">Độ chính xác của dữ liệu</h2>
    <p>Màu và cách in trên sao kê được gom từ nguồn công khai và sao kê thật. Chúng có thể thiếu hoặc đã cũ. Hãy dùng chúng để hiển thị, phân nhóm và tìm kiếm.</p>
    <p>Mọi thứ được cung cấp nguyên trạng, không có bảo đảm nào, như <a href="../license/">giấy phép MIT</a> ghi.</p>

    <h2 id="removal">Yêu cầu gỡ logo</h2>
    <p>Nếu bạn là chủ một thương hiệu và muốn sửa hoặc gỡ logo của nó, hãy <a href="${removalUrl}">mở yêu cầu gỡ logo</a>. Ghi rõ logo nào, bạn muốn làm gì, và bạn liên quan đến thương hiệu thế nào. Yêu cầu từ chủ sở hữu được xử lý trong bản phát hành kế tiếp, và logo cũng được gỡ khỏi website này.</p>
    <p>Thấy màu sai, logo cũ hay cách in sao kê sai? Hãy <a href="${REPO}/issues/new">mở một issue</a>; ai cũng báo được những lỗi này.</p>

    <h2 id="contact">Liên hệ</h2>
    <p>vnlogos được làm công khai trên <a href="${REPO}">GitHub</a>. Issue là cách nhanh nhất để liên hệ người duy trì, và mọi thay đổi đều xem được trong lịch sử repository.</p>`,
  },
  license: {
    slug: "license", title: "Giấy phép MIT",
    description: "Giấy phép MIT của vnlogos: áp dụng cho gì (mã nguồn, dữ liệu, hình món ăn), không áp dụng cho gì (logo ngân hàng và thương hiệu), và toàn văn giấy phép.",
    intro: "vnlogos được dùng, chép, sửa và bán tự do, trong dự án mã nguồn mở lẫn thương mại, miễn là giữ kèm thông báo bản quyền. Logo ngân hàng và thương hiệu là ngoại lệ.",
    body: `
    <h2 id="covers">Áp dụng cho gì</h2>
    ${tbl(["Theo MIT", "Không theo MIT"], [
      ["Mã nguồn, CLI và script build", "Logo ngân hàng trong <code>logos/banks/</code>"],
      ["Dữ liệu trong <code>data/*.json</code> và <code>dist/meta.json</code>", "Logo thương hiệu trong <code>logos/brands/</code>"],
      ["Icon và con dấu món ăn trong <code>logos/dishes/</code>", "Mọi tên ngân hàng hay thương hiệu dùng như nhãn hiệu"],
      ["Line icon trong <code>logos/lines/</code>", ""],
      ["Website này và biểu tượng trống đồng", ""],
    ])}
    <p>Các logo là nhãn hiệu của chủ sở hữu. Xem <a href="../legal/#trademarks">thông tin pháp lý</a> để biết cách dùng chúng.</p>

    <h2 id="you-can">Bạn được làm gì</h2>
    <ul>
      <li>Dùng gói npm, component và dữ liệu trong dự án cá nhân, mã nguồn mở và thương mại.</li>
      <li>Chép, sửa và phân phối lại mã nguồn và dữ liệu, riêng lẻ hay trong một sản phẩm lớn hơn.</li>
      <li>Đưa hình món ăn và line icon vào app của bạn, có sửa hay không.</li>
    </ul>
    <p>Điều kiện duy nhất: giữ thông báo bản quyền và giấy phép trong các bản sao đáng kể. Component do <code>npx vnlogos add</code> ghi ra là của bạn để sửa, và không cần thông báo riêng.</p>

    <h2 id="text">Toàn văn giấy phép</h2>
    <p>Giấy phép chỉ có hiệu lực bằng bản tiếng Anh dưới đây.</p>
    ${blk("LICENSE", licenseText)}`,
  },
  privacy: {
    slug: "privacy", title: "Quyền riêng tư",
    description: "Dùng vnlogos không cần tài khoản, đăng nhập là tuỳ chọn. Bộ đếm của nó không dùng cookie; quảng cáo Google AdSense có thể dùng. Website đếm gì (lượt xem, Copy, Tải, lượt tìm không ra logo, không gì về bạn), lưu gì trong trình duyệt, tải gì từ bên thứ ba, và gói npm làm gì trên máy bạn.",
    intro: "Bạn dùng website này không cần tài khoản, và bộ đếm của nó không dùng cookie. Đăng nhập (xem mục Tài khoản) là tuỳ chọn, còn các trang đặt mua thì hỏi tên và email của bạn. Trang có vài banner quảng cáo, một số do Google AdSense phục vụ (xem Bên thứ ba). Nó đếm lượt xem trang, lượt Copy, Tải cho từng logo và lượt tìm không ra logo, mà không biết ai đã làm. Gói npm và CLI không tự gửi yêu cầu mạng nào.",
    body: `
    <h2 id="collect">Website thu thập gì</h2>
    <p>Khi xem, copy và tải logo, bạn không phải đưa vnlogos thông tin gì về mình. Tìm kiếm và lọc chạy trong trình duyệt của bạn; chỉ chữ của lượt tìm không ra logo nào được gửi đi (xem bên dưới). vnlogos chỉ giữ thông tin bạn cung cấp khi bạn đăng nhập, đặt mua hay gửi yêu cầu, như mô tả bên dưới. Quảng cáo do Google AdSense phục vụ, nếu bạn cho phép, nằm ở mục Bên thứ ba.</p>

    <h2 id="counting">Website đếm gì</h2>
    <p>Từ ngày 29/11/2026, để biết logo và icon nào được dùng nhiều, vnlogos.com gửi một dòng ngắn về máy chủ của chính nó (<code>vnlogos.com/e</code>) khi bạn mở một trang, và khi bạn bấm Copy hay Tải. Mỗi dòng gồm:</p>
    ${tbl(["Mục", "Ví dụ"], [
      ["Việc vừa làm", "xem trang, copy SVG, copy link, copy mã màu, copy đoạn mã, tải về"],
      ["Logo hay icon đó", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["Đường dẫn trang", "<code>/logo/vcb/</code>"],
      ["Trang dẫn bạn tới, chỉ tên miền", "<code>github.com</code>"],
      ["Quốc gia, do Cloudflare suy ra", "<code>VN</code>"],
    ])}
    <p>Bộ đếm này không đặt cookie, không có mã định danh, không lưu gì trong trình duyệt, và địa chỉ IP cùng thông tin trình duyệt không được ghi lại, nên không thể ghép các dòng thành một người. Số liệu nằm trong Cloudflare Workers Analytics Engine, giữ khoảng ba tháng, và chỉ người duy trì xem được từng dòng. Chỉ tổng theo ngày (lượt xem, lượt copy, lượt tải) được công bố ở <a href="../open/">Số liệu mở</a>. Địa chỉ cũ trên GitHub Pages và bản chạy trên máy bạn không đếm gì.</p>

    <p>Khi một lượt tìm không ra logo nào, trang gửi chữ bạn đã tìm về <code>vnlogos.com/e/search</code>, để người duy trì biết cần thêm logo gì. Lượt tìm có địa chỉ email hoặc có từ sáu chữ số trở lên (như số điện thoại, số thẻ) thì không gửi, còn địa chỉ web thì chỉ gửi tên miền. Máy chủ giữ chữ đó ở dạng viết thường, bỏ dấu, cùng ngày và số lần gặp. Không ghi gì về người tìm: không có địa chỉ IP, thông tin trình duyệt, quốc gia, trang đang xem hay giờ tìm. Địa chỉ IP chỉ dùng cho giới hạn số lượt mỗi phút, do Cloudflare đếm trong phút đó; không được lưu. Dữ liệu nằm trong một cơ sở dữ liệu Cloudflare D1 trên tài khoản của người duy trì, chỉ người duy trì xem được, và lượt tìm của mỗi ngày bị xoá sau 180 ngày.</p>

    <h2 id="visits">Lượt truy cập (minkview)</h2>
    <p>Từ tháng 12/2026, website chạy thêm minkview, công cụ thống kê do chính người duy trì viết, để biết nguồn nào mang tới lượt truy cập và đơn thẻ tài trợ. Script của nó (<code>vnlogos.com/mv/s.js</code>) gửi một dòng về <code>vnlogos.com/mv/e</code> khi bạn mở trang, khi bạn bấm Copy hay Tải, và khi bạn rời trang (trang đã hiện trước mắt bạn bao lâu). Dòng đó gồm địa chỉ trang kèm các thẻ <code>utm_</code>, trang đã dẫn bạn tới, và độ rộng cửa sổ. Máy chủ thêm vào:</p>
    ${tbl(["Mục", "Ví dụ"], [
      ["Số khách: băm địa chỉ IP và thông tin trình duyệt cùng một chuỗi ngẫu nhiên đổi mỗi ngày. IP và thông tin trình duyệt không được lưu, chuỗi ngẫu nhiên bị xoá sau hai ngày, nên con số này không lần ngược được và sang ngày hôm sau đã khác.", "<code>131687201191398</code>"],
      ["Loại thiết bị, trình duyệt, hệ điều hành, đọc từ thông tin trình duyệt", "Desktop, Chrome, macOS"],
      ["Quốc gia, vùng và thành phố, do Cloudflare suy ra", "Vietnam, Hanoi"],
    ])}
    <p>Các trang cùng một số khách mở cách nhau dưới 30 phút được gộp thành một lượt truy cập, nên một lượt chỉ theo được trong tối đa một ngày. Không gì được lưu trong trình duyệt của bạn. Khi bạn đặt thẻ tài trợ, mã đơn được gắn với lượt truy cập đầu tiên của số khách đó trong 48 giờ trước (bạn tới từ đâu và đã xem những trang nào), để tính doanh thu tài trợ theo từng nguồn. Dữ liệu nằm trong một cơ sở dữ liệu Cloudflare D1 trên tài khoản của người duy trì, và chỉ người duy trì xem được.</p>
    <p>Khi bạn rời một trang mở trực tiếp (không tính chuyển trang bên trong site), script gửi thêm một dòng về tốc độ tải của trang đó: bao lâu thì nội dung đầu tiên và khối lớn nhất hiện ra, máy chủ trả lời sau bao lâu, bố cục xê dịch bao nhiêu, và trang phản hồi một cú chạm hay bấm chậm nhất bao lâu. Đó chỉ là các con số thời gian trình duyệt tự đo, không có gì bạn gõ hay bấm vào. Dòng này kèm địa chỉ trang và loại thiết bị, và được lưu cùng chỗ với lượt truy cập.</p>
    <h2 id="sponsor-counts">Thẻ tài trợ</h2>
    <p>Khi một thẻ tài trợ hiện trên màn hình, và khi bạn bấm vào nó, trang gửi về <code>vnlogos.com/api/sponsor/seen</code> mã của thẻ đó, một lần mỗi trang. Máy chủ chỉ cộng một vào số lượt xem hoặc lượt bấm của thẻ trong ngày; không có gì về bạn được lưu: không IP, không thông tin trình duyệt, không cookie. Nhà tài trợ xem các tổng theo ngày này trên trang quản lý thẻ của họ. Link của thẻ có thêm <code>utm_source=vnlogos</code> để trang của họ biết khách tới từ vnlogos.</p>
    <p>Khi bạn mua thẻ tài trợ hay bộ Di sản, trang hỏi tên và email của bạn trước. Máy chủ lưu chúng cùng đơn hàng (mã đơn, số tiền, thứ bạn mua, ngôn ngữ của trang, ngày tạo và ngày trả) và gửi cho người duy trì qua email, để biết khoản chuyển khoản nào là của ai và liên lạc khi cần. Với VietQR, không có dịch vụ thanh toán nào ở giữa: tiền đi thẳng tới tài khoản ngân hàng ghi trên trang, và người duy trì tự xác nhận khi thấy tiền về. Ảnh mã QR do VietQR (<code>img.vietqr.io</code>) vẽ từ số tài khoản, số tiền và mã đơn; tên và email không nằm trong đó. Nếu bạn chọn trả qua Polar (<a href="https://polar.sh/legal/privacy">polar.sh</a>), tên, email, số tiền, mã đơn và link đơn hàng được gửi sang Polar; Polar thu tiền và giữ thông tin thẻ theo chính sách riêng của họ, vnlogos không nhận thông tin thẻ. Dữ liệu nằm trong cơ sở dữ liệu Cloudflare D1 trên tài khoản của người duy trì, và chỉ người duy trì xem được. Muốn xoá tên và email khỏi một đơn, hãy viết cho người duy trì.</p>
    <p>Khi bot của một công ty AI (như GPTBot, ClaudeBot hay PerplexityBot, nhận ra qua thông tin trình duyệt mà nó tự khai) tải một trang, máy chủ đếm lượt đó vào minkview: chỉ tên bot, đường dẫn trang, ngày, và trang có trả lỗi hay không. Không có địa chỉ IP. Khi người mở trang thì không có gì thêm được gửi đi.</p>

${COMMISSION.open ? COMMISSION_VI : ""}${CLAIM.open ? CLAIM_VI : ""}
    <h2 id="accounts">Tài khoản</h2>
    <p>Bạn có thể đăng nhập bằng Google hoặc GitHub để giữ các bộ Di sản đã mua ở một chỗ. Đăng nhập là tuỳ chọn: không đăng nhập vẫn mua được như cũ. Khi bạn đăng nhập, máy chủ lưu mã định danh tài khoản mà Google hay GitHub cấp cho vnlogos, email đã xác minh, tên hiển thị (với GitHub, cả tên đăng nhập), và ngày bạn đăng nhập lần đầu và lần gần nhất. Không lưu mật khẩu, ảnh đại diện hay mã truy cập của Google hoặc GitHub; mã đó chỉ được dùng một lần để hỏi ai đang đăng nhập rồi bỏ đi. Hai tài khoản có cùng email đã xác minh được xem là một người.</p>
    <p>Ở phần Cài đặt của trang Tài khoản, bạn có thể chọn một avatar của Winkfold hoặc tải ảnh lên. Với avatar, máy chủ chỉ lưu tên của nó; hình được vẽ ngay trong trình duyệt, không gửi gì tới Winkfold. Ảnh tải lên được cắt vuông và thu nhỏ trên máy bạn trước khi gửi, nên vị trí chụp và thông tin máy ảnh không đi theo. Ảnh nằm trong kho Cloudflare R2 của người duy trì, trang chỉ hiện nó cho chính bạn, và bị xoá khi bạn đổi sang avatar, dùng lại chữ cái tên hoặc xoá tài khoản.</p>
    <p>Khi đăng nhập bằng GitHub, bạn có thể tick ô <b>Star vnlogos trên GitHub luôn</b> (mặc định để trống). Chỉ khi đó GitHub mới xin thêm quyền <code>public_repo</code>, và máy chủ dùng mã truy cập đúng một lần để star repo <code>RinNguyens/vnlogos</code>, rồi bỏ mã đi như thường. Không tick thì không xin thêm quyền nào và không star gì. Bạn bỏ star hay thu hồi quyền ở GitHub lúc nào cũng được.</p>
    <p>Đăng nhập đặt cookie <code>vn_sid</code> (HttpOnly, chỉ gửi về vnlogos.com, 30 ngày, gia hạn khi bạn còn dùng). Máy chủ chỉ giữ mã băm SHA-256 của cookie này. Trong lúc đăng nhập, cookie <code>vn_oauth</code> giữ một mã kiểm tra trong 10 phút rồi bị xoá. Đăng xuất là xoá phiên ngay. Bạn có thể xoá tài khoản ở trang Tài khoản: tên, email, ảnh đại diện và các cách đăng nhập bị xoá; đơn hàng vẫn ở lại trong sổ sách và vẫn mở được bằng link của đơn. Dữ liệu nằm trong cơ sở dữ liệu Cloudflare D1 của người duy trì, cùng chỗ với đơn hàng.</p>

    <h2 id="storage">Lưu trong trình duyệt</h2>
    <p>Vài cài đặt nhỏ được lưu trong local storage của trình duyệt để website nhớ. Chúng không bao giờ rời khỏi máy bạn.</p>
    ${tbl(["Khoá", "Ghi nhớ điều gì"], [
      ["<code>vn-theme</code>", "Nền tối, sáng, hay theo máy, khi bạn đã đổi"],
      ["<code>vnlogos:heritage-cart</code>", "Các bộ Di sản bạn bỏ vào giỏ, tới khi đặt đơn"],
      ["<code>vn-pm</code>", "Tab trình quản lý gói bạn chọn: npm, pnpm, yarn hay bun"],
      ["<code>vn-star-asked</code>", "Website đã mời bạn star trên GitHub một lần (sau lần Copy hay Tải đầu tiên), để không hỏi lại"],
      ["<code>vn-welcome</code>", "Ngày bạn đóng lời chào mời star và tài trợ ở trang chủ, để nó nghỉ 30 ngày; hoặc việc bạn đã từ đó sang GitHub hay trang tài trợ, để nó không hiện lại"],
      ["<code>vn-gift</code>", "Mã các món quà cho nhà tài trợ đã tự mở trên máy này, để mỗi món chỉ tự mở một lần"],
      ["<code>vnlogos:ads-consent</code>", "Bạn có cho phép banner Google AdSense hay không (có hoặc không), để không hỏi lại"],
    ])}
    <p>Số sao GitHub được giữ trong session storage dưới khoá <code>vn-stars</code> để không phải hỏi lại trên mỗi trang. Nó mất khi bạn đóng tab.</p>
    <p>Xoá dữ liệu trang web trong trình duyệt để xoá chúng.</p>

    <h2 id="third-parties">Bên thứ ba</h2>
    <ul>
      <li><b>Cloudflare</b> lưu trữ website ở vnlogos.com. Như mọi máy chủ web, nó nhận địa chỉ IP và thông tin trình duyệt khi trang tải; xem <a href="https://www.cloudflare.com/privacypolicy/">chính sách quyền riêng tư của Cloudflare</a>. Địa chỉ cũ rinnguyens.github.io/vnlogos chỉ còn là trang chuyển hướng trên <b>GitHub Pages</b>, đưa bạn sang vnlogos.com; xem <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">chính sách quyền riêng tư của GitHub</a>.</li>
      <li><b>GitHub API</b> trả về số sao của repo cho nút GitHub ở đầu trang. Trình duyệt hỏi <code>api.github.com</code> tối đa một lần mỗi phiên và không gửi gì về bạn ngoài những gì mọi yêu cầu web đều gửi. Trang <a href="../request/">Yêu cầu</a> cũng hỏi API này để lấy các yêu cầu công khai đang mở, tối đa một lần mỗi 10 phút. Form trên trang đó không gửi gì: nó chỉ mở GitHub với nội dung bạn điền, và bạn tự quyết có đăng hay không.</li>
      <li><b>Google AdSense</b> phục vụ một số banner quảng cáo, và chỉ khi bạn cho phép. Khi bạn chưa bấm Cho phép, không có gì của AdSense được tải. Sau khi bạn cho phép, ở trang có banner này trình duyệt của bạn kết nối tới Google, nơi có thể đặt cookie hoặc mã định danh tương tự để chọn và đo quảng cáo, và nhận địa chỉ IP cùng thông tin trình duyệt của bạn. Bạn đổi lựa chọn lúc nào cũng được, <a href="#ad-choice">ngay dưới danh sách này</a>. Để hạn chế thêm, dùng <a href="https://myadcenter.google.com/">cài đặt quảng cáo của Google</a> hoặc chặn quảng cáo trong trình duyệt; phần còn lại của site chạy như cũ. Xem <a href="https://policies.google.com/technologies/ads">cách Google dùng dữ liệu từ các site dùng dịch vụ của họ</a>. Banner bán trực tiếp trên vnlogos nằm trên vnlogos.com và không đặt gì.</li>
      <li><b>Google Fonts</b> cung cấp phông Be Vietnam Pro và JetBrains Mono, nên trình duyệt của bạn kết nối tới máy chủ phông của Google; xem <a href="https://developers.google.com/fonts/faq/privacy">hỏi đáp quyền riêng tư của Google Fonts</a>.</li>
      <li><b>jsDelivr</b> cung cấp phần lớn logo và icon trên các trang này, nên trình duyệt của bạn kết nối tới máy chủ của họ khi trang tải; xem <a href="https://www.jsdelivr.com/terms/privacy-policy">chính sách quyền riêng tư của jsDelivr</a>.</li>
      <li><b>GitHub và npm</b> chỉ được kết nối khi bạn bấm link tới đó.</li>
    </ul>
    <div class="x-ads"></div>

    <h2 id="match-api">API khớp dòng sao kê</h2>
    <p><code>vnlogos.com/api/match</code> trả về thương hiệu đứng sau một dòng sao kê thẻ. Mỗi lượt gọi, nó đếm theo từng API key (hoặc "không có key") và từng ngày: bao nhiêu dòng gửi tới và bao nhiêu dòng khớp. Dòng không khớp thương hiệu nào được giữ lại để bổ sung thương hiệu: viết thường, bỏ dấu, mọi dãy từ bốn chữ số trở lên (số thẻ, số tài khoản, số điện thoại) thay bằng <code>#</code>, kèm số lần gặp, ngày đầu và ngày cuối. Dòng trông như chuyển khoản giữa người với người, hoặc có địa chỉ email, thì không giữ. Không ghi gì về người gửi: không ghi key, địa chỉ IP hay giờ gửi. Dữ liệu nằm trong một cơ sở dữ liệu Cloudflare D1 trên tài khoản của người duy trì, và chỉ người duy trì xem được.</p>
    <p><code>vnlogos.com/api/address</code> (tỉnh thành, phường xã) chỉ đếm các lượt gọi có API key, theo từng key và từng ngày: số lượt gọi, số kết quả trả về và số lượt tìm thấy. Không ghi nội dung tìm, mã đã tra, địa chỉ IP hay giờ gọi. Địa chỉ IP chỉ dùng cho giới hạn số lượt mỗi phút, do Cloudflare đếm trong phút đó; không được lưu.</p>

    <h2 id="embeds">Trang khác dùng logo của vnlogos</h2>
    <p>Khi một trang khác hiện logo lấy thẳng từ vnlogos.com (<code>/logos/</code>, <code>/svg/</code>, <code>/thumbs/</code>, <code>/r/</code>), trình duyệt của người xem gửi kèm địa chỉ trang đó (Referer). Từ 14/12/2026, máy chủ của vnlogos.com đếm những lượt đó: tên miền và đường dẫn của trang đó (bỏ mọi thứ sau dấu <code>?</code>), file được tải, quốc gia do Cloudflare suy ra. Số liệu nằm trong Cloudflare Workers Analytics Engine, giữ khoảng ba tháng. Không có địa chỉ IP hay thông tin trình duyệt của người xem, nên không biết được ai đã xem. Máy local (<code>localhost</code>, địa chỉ IP) bị bỏ qua.</p>
    <p>vnlogos cũng tìm trên GitHub các repo công khai khai báo gói vnlogos hoặc link tới file của nó, rồi ghi thông tin công khai của repo (mô tả, số sao, trang chủ). Mỗi tuần một lần, máy chủ mở trang chủ của những trang trên, với user agent <code>vnlogos-usedby</code>, để ghi tiêu đề, mô tả, icon, và trang có tải vnlogos hay không. Chỉ người duy trì xem được danh sách này. Muốn trang của bạn không có trong đó: đặt <code>referrerpolicy="no-referrer"</code> cho thẻ ảnh, tự host file, hoặc <a href="${REPO}/issues/new">mở một issue</a>.</p>

    <h2 id="package">Gói npm và CLI</h2>
    <p>Gói <code>vnlogos</code> chỉ có dữ liệu, file và component. Nó không có thư viện phụ thuộc, không thu thập dữ liệu sử dụng và không có mã mạng. <code>npx vnlogos add</code> ghi file vào dự án của bạn và không làm gì khác; npm, pnpm, yarn hay bun tải gói từ npm registry như mọi gói khác.</p>

    <h2 id="changes">Thay đổi</h2>
    <p>Nếu điều này thay đổi, trang này sẽ ghi trước, và thay đổi sẽ có trong <a href="${REPO}">lịch sử repository</a>. Phần đếm ở trên được thêm ngày 29/11/2026, minkview cùng phần đếm và dòng không khớp của API khớp sao kê vào tháng 12/2026, phần trang khác dùng logo vào 14/12/2026.</p>`,
  },
  contributing: {
    slug: "contributing", title: "Đóng góp",
    description: "Cách đề xuất logo, thêm hoặc cập nhật ngân hàng hay thương hiệu, vẽ món ăn, và làm việc với mã nguồn vnlogos.",
    intro: "vnlogos lớn dần từng logo một. Nếu bạn thấy một ngân hàng hay cửa hàng trên sao kê mà ở đây chưa có, thì nó nên có. Bạn đề xuất được trong một phút, hoặc tự thêm bằng một pull request.",
    body: `
    <h2 id="suggest">Đề xuất logo</h2>
    <p>Cách nhanh nhất: <a href="${addUrl}">mở một issue</a> ghi tên ngân hàng, thương hiệu hay món ăn, cách nó được in trên sao kê của bạn, và link tới logo chính thức nếu có. Người duy trì chỉ cần vậy.</p>

    <h2 id="add">Thêm hoặc cập nhật logo</h2>
    <ol>
      <li><b>Chọn id.</b> Chữ thường, kebab-case, không dấu: <code>phuc-long</code>, <code>bach-hoa-xanh</code>. Ngân hàng dùng mã viết tắt: <code>vcb</code>, <code>tcb</code>.</li>
      <li><b>Thêm file.</b> Thương hiệu là <code>logos/brands/&lt;id&gt;.png</code>, vuông và ít nhất 512 px. Ngân hàng là <code>logos/banks/&lt;id&gt;.svg</code> (nên dùng) hoặc PNG cao tối đa 240 px; nếu tô một màu sẽ che mất chi tiết, thêm mask là <code>&lt;id&gt;-mono.svg</code>. SVG không được chứa script.</li>
      <li><b>Thêm dữ liệu</b> vào <code>data/brands.json</code> hoặc <code>data/banks.json</code>: tên, màu, cách in trên sao kê và nhóm cho thương hiệu; màu và trang thẻ tín dụng cho ngân hàng.</li>
      <li><b>Chạy kiểm tra.</b> Build sẽ lỗi nếu thiếu file, màu sai, trùng id hoặc tile không vuông.</li>
      <li><b>Mở pull request</b> kèm link tới nơi lấy logo.</li>
    </ol>
    ${blk("Terminal", "npm test\nnpm run readme")}

    <h2 id="sources">Nguồn được chấp nhận</h2>
    <ul>
      <li>Website hoặc bộ tài liệu báo chí của chính thương hiệu.</li>
      <li>Icon chính thức trên App Store hoặc Google Play.</li>
      <li>Wikimedia Commons.</li>
    </ul>
    <p>Không nhận bản vẽ lại, tự chế, tạo bằng AI hay bản theo mùa. <a href="../legal/#sources">Thông tin pháp lý</a> giải thích lý do.</p>

    <h2 id="dishes">Vẽ một món ăn</h2>
    <p>Món ăn được vẽ riêng cho vnlogos, nên quy tắc là về phong cách chứ không phải nguồn. Mỗi món có hai SVG trên view box 200 × 200: <code>logos/dishes/&lt;id&gt;.svg</code>, món ăn nhìn chéo ba phần tư trên nền trong, và <code>&lt;id&gt;-seal.svg</code>, cùng hình đó trong con dấu tròn màu của vùng, tên món ở trên và quê của món ở dưới. Thêm tiền tố <code>&lt;id&gt;-</code> cho mọi id bên trong để các hình dùng chung một trang được, rồi thêm mục vào <code>data/dishes.json</code>.</p>

    <h2 id="code">Làm việc với mã nguồn</h2>
    <p>Gói không có thư viện phụ thuộc lúc chạy; hãy giữ như vậy. <code>scripts/build.mjs</code> biến <code>data/</code> và <code>logos/</code> thành <code>dist/</code>, còn <code>src/</code> chứa phần viết tay. Website nằm trong <code>site/</code>.</p>
    ${blk("Terminal", "npm run site\npython3 -m http.server -d _site")}
    <p>Khi đóng góp, bạn đồng ý rằng mã nguồn và dữ liệu của bạn được phát hành theo <a href="../license/">giấy phép MIT</a>.</p>`,
  },

  about: {
    slug: "about", title: "Giới thiệu vnlogos",
    description: "vnlogos là gì, vì sao có nó, logo và hình vẽ lấy từ đâu, ai duy trì và chi phí lấy từ đâu.",
    intro: "vnlogos là thư viện logo và icon Việt Nam và quốc tế, miễn phí và mã nguồn mở, cho người làm app, làm cửa hàng hay làm slide. Dự án được làm tại Việt Nam.",
    body: `
    <h2 id="why">Vì sao có vnlogos</h2>
    <p>App hiện một thẻ, một khoản thanh toán hay một đơn giao hàng thì cần đúng logo cạnh đúng tên. Với ngân hàng và cửa hàng Việt Nam, file đó thường khó tìm: logo chữ nằm trong báo cáo thường niên, logo vuông nằm trong press kit, và mỗi file một kích thước. vnlogos gom chúng về một chỗ, cùng một khuôn, kèm màu và cách viết tên trên sao kê thẻ.</p>

    <h2 id="inside">Trong thư viện có gì</h2>
    <ul>
      <li>{{BANKS}} ngân hàng và ví điện tử, có logo chữ và icon tròn</li>
      <li>{{BRANDS}} thương hiệu Việt Nam và quốc tế, xếp theo ngành hàng</li>
      <li>{{DISHES}} món ăn Việt Nam, mỗi món có một icon và một con dấu</li>
      <li>{{LINES}} line icon về địa danh, nghề và phong tục, xếp theo tỉnh</li>
      <li>{{TECH}} logo công nghệ và Web3</li>
      <li>{{FLAGS}} quốc kỳ</li>
    </ul>
    <p>Bạn có thể copy file ngay ở trang của logo, hoặc dùng gói npm, công cụ dòng lệnh hay CDN; <a href="../docs/">tài liệu</a> có hướng dẫn. Site còn có vài công cụ nhỏ chạy ngay trên trang, như <a href="../qr/">bảng QR cho quán</a> và <a href="../payments/">dải logo thanh toán</a>, cùng một hướng dẫn <a href="../vietnam/">làm app cho người Việt</a>.</p>

    <h2 id="sources">Logo và hình vẽ lấy từ đâu</h2>
    <p>Logo ngân hàng và thương hiệu lấy từ chính chủ sở hữu: icon app, website hay press kit của họ, hoặc từ Wikimedia Commons. Trang <a href="../legal/#sources">thông tin pháp lý</a> giải thích từng loại được xử lý thế nào, và repository ghi nguồn của từng logo thương hiệu.</p>
    <p>Món ăn, line icon và các gói <a href="../heritage/">Di sản</a> được vẽ riêng cho vnlogos bằng AI, bắt đầu từ ảnh thật của món hay của nơi đó. Nếu bạn rành nơi ấy và thấy hình chưa đúng, <a href="../contact/#wrong">hãy báo</a> để hình được vẽ lại.</p>

    <h2 id="who">Ai duy trì</h2>
    <p><a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> bắt đầu làm vnlogos vào tháng 11/2026 và duy trì dự án, cùng những người gửi logo và bản sửa trên <a href="${REPO}">GitHub</a>. Website mở ngày 29/11/2026. Mọi thay đổi về logo được ghi ở trang <a href="../changes/">Logo đã đổi</a>, còn số lượt xem và lượt tải thì <a href="../open/">công khai</a>.</p>

    <h2 id="money">Chi phí lấy từ đâu</h2>
    <p>Thư viện miễn phí, mã nguồn và dữ liệu theo <a href="../license/">giấy phép MIT</a>. Chi phí được bù bằng các gói Di sản trả phí, <a href="../commission/">tranh đặt vẽ riêng</a>, <a href="../sponsor/">thẻ tài trợ</a> và đôi khi một banner quảng cáo. Thẻ tài trợ và quảng cáo đều được ghi rõ.</p>

    <h2 id="independent">Độc lập với các thương hiệu</h2>
    <p>vnlogos không liên kết với các ngân hàng, thương hiệu có trong thư viện và không được họ bảo trợ. Tên và logo là nhãn hiệu của chủ sở hữu, có ở đây để nhận ra họ. Chủ sở hữu có thể <a href="../contact/#brand">yêu cầu sửa hoặc gỡ</a>.</p>`,
  },

  contact: {
    slug: "contact", title: "Liên hệ",
    description: "Cách liên hệ vnlogos: xin logo còn thiếu, báo logo sai, sửa hoặc gỡ logo bạn sở hữu, hoặc hỏi về đơn hàng.",
    intro: "Tìm mục đúng với việc bạn cần. Phần lớn đi qua GitHub, để người khác cũng xem được câu trả lời; bạn cũng có thể viết tới hello@vnlogos.com. Bạn viết bằng tiếng Việt hay tiếng Anh đều được.",
    body: `
    <h2 id="missing">Thiếu logo hoặc icon</h2>
    <p>Gửi ở <a href="../request/">trang yêu cầu</a>. Ghi tên ngân hàng, thương hiệu, món ăn hay địa danh, kèm link tới logo chính thức nếu có.</p>

    <h2 id="wrong">Logo sai hoặc đã cũ</h2>
    <p><a href="${REPO}/issues/new?template=outdated.yml">Báo logo đó</a> kèm id, tức phần cuối trong địa chỉ trang của logo, và link tới bản đúng.</p>

    <h2 id="brand">Bạn là chủ thương hiệu</h2>
    <p>Muốn sửa hoặc gỡ logo, hãy <a href="${REPO}/issues/new?template=removal.yml">gửi yêu cầu gỡ logo</a>. Muốn nhận trang của thương hiệu mình để đưa file và màu chính thức lên, hãy <a href="../claim/">nhận trang chính chủ</a>: bạn chứng minh tên miền là của mình bằng một bản ghi DNS, không cần tài khoản GitHub.</p>

    <h2 id="order">Đơn hàng, tài trợ và đặt vẽ</h2>
    <p><a href="../sponsor/">Trang tài trợ</a> và <a href="../commission/">trang đặt vẽ riêng</a> nhận đơn và hỏi email của bạn, nên câu trả lời sẽ tới thẳng bạn. Nếu đã đặt mà chưa thấy hồi âm, hãy viết tới <a href="mailto:hello@vnlogos.com">hello@vnlogos.com</a> kèm mã đơn.</p>

    <h2 id="other">Việc khác</h2>
    <p>Báo lỗi, hỏi hay góp ý, hãy <a href="${REPO}/issues/new">mở một issue trên GitHub</a>. Issue là công khai, nên đừng ghi thông tin riêng tư. Nếu bạn không có tài khoản GitHub, hoặc việc cần giữ riêng, hãy viết tới <a href="mailto:hello@vnlogos.com">hello@vnlogos.com</a>. Đừng bao giờ gửi số thẻ hay mật khẩu.</p>

    <h2 id="maintainer">Ai trả lời</h2>
    <p>Nguyễn Văn Rin, người duy trì vnlogos, ở Việt Nam: <a href="https://github.com/RinNguyens">github.com/RinNguyens</a>. Xem thêm về dự án ở <a href="../about/">trang giới thiệu</a>.</p>`,
  },
};

export const TEXT_EN: Record<Slug, Text> = {
  legal: {
  slug: "legal", title: "Legal notice",
  description: "What the MIT license covers in vnlogos, how bank and brand logos may be used, where they come from, and how owners can ask for a change or removal.",
  intro: "The short version: the code, the data and the dish drawings are MIT licensed. Every bank and brand logo belongs to its owner and is here only so apps can show which bank or shop they mean.",
  body: `
    <h2 id="summary">What is covered by what</h2>
    ${tbl(["Part", "Belongs to", "Terms"], [
      ["Code, CLI, build scripts and this website", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      ["Data: names, colours, statement spellings", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      [`Dish icons and seals (${dishes.length})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icons of places and culture (${lineCount})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
      [`Country flags (${flagCount})`, "thesvg.org, flag-icons, circle-flags, Wikimedia Commons", `Open licences (<a href="${REPO}/blob/main/THIRD_PARTY_NOTICES.md">notices</a>)`],
      [`Bank logos (${banks.length})`, "Each bank", "Trademark. Use only to identify the bank"],
      [`Brand logos (${brands.length})`, "Each brand", "Trademark. Use only to identify the brand"],
    ])}

    <h2 id="trademarks">Trademarks and logo use</h2>
    <p>Every logo in <code>logos/banks/</code> and <code>logos/brands/</code> is a trademark or registered trademark of its owner. The MIT license grants no rights to any of them.</p>
    <p>The logos are collected so an app can identify a bank or merchant, for example next to a card, a payment or a line on a statement. That is the use they are meant for.</p>
    <ul>
      <li><b>Do</b> show a logo beside the bank or shop it stands for, at a size and colour that keeps it recognisable.</li>
      <li><b>Do</b> read the owner's brand guidelines before you ship, and follow them where they are stricter than this page.</li>
      <li><b>Don't</b> use a logo to suggest a partnership, sponsorship or endorsement that does not exist.</li>
      <li><b>Don't</b> alter a logo in a way that misrepresents the brand, or use it as your own product's mark.</li>
    </ul>

    <h2 id="sources">Where the logos come from</h2>
    <p><b>Brand tiles</b> are mostly the brand's official app icon on the Vietnamese App Store. Where there is no suitable icon, the brand's own logo file from its website, its group's website or Wikimedia Commons is set on a square tile in the brand colour. A few were redrawn as vector from the official file, and a handful are letter tiles because no official logo was found. Each source is listed in <code>extra/sources.json</code> in the repository.</p>
    <p><b>Bank logos</b> come from each bank's website or Wikimedia Commons. Very large PNGs were scaled down to 240 px high.</p>

    <h2 id="affiliation">No affiliation</h2>
    <p>vnlogos is an independent open-source project. It is not affiliated with, endorsed by or sponsored by any bank, card network or brand it includes, and none of them has reviewed this site.</p>

    <h2 id="accuracy">Accuracy of the data</h2>
    <p>Colours and statement spellings are collected from public sources and real statements. They can be incomplete or out of date. Use them for display, grouping and search.</p>
    <p>Everything is provided as is, without warranty of any kind, as the <a href="../license/">MIT license</a> says.</p>

    <h2 id="removal">Removal requests</h2>
    <p>If you own a brand and want its logo changed or removed, <a href="${removalUrl}">open a removal request</a>. Say which logo, what you would like done, and how you are connected to the brand. Requests from the owner are handled in the next release, and the logo is also removed from this website.</p>
    <p>Spotted a wrong colour, an outdated logo or a bad statement spelling? <a href="${REPO}/issues/new">Open an issue</a> instead; anyone can report those.</p>

    <h2 id="contact">Contact</h2>
    <p>vnlogos is run in the open on <a href="${REPO}">GitHub</a>. Issues are the fastest way to reach the maintainer, and every change is visible in the repository history.</p>`,
  },

  license: {
  slug: "license", title: "MIT license",
  description: "The MIT license for vnlogos: what it covers (code, data, dish drawings), what it does not (bank and brand logos), and the full license text.",
  intro: "vnlogos is free to use, copy, change and sell, in open-source and commercial projects alike, as long as the copyright notice comes along. The bank and brand logos are the exception.",
  body: `
    <h2 id="covers">What it covers</h2>
    ${tbl(["Covered by MIT", "Not covered"], [
      ["Source code, the CLI and build scripts", "Bank logos in <code>logos/banks/</code>"],
      ["The data in <code>data/*.json</code> and <code>dist/meta.json</code>", "Brand logos in <code>logos/brands/</code>"],
      ["The dish icons and seals in <code>logos/dishes/</code>", "Any bank or brand name used as a trademark"],
      ["The line icons in <code>logos/lines/</code>", ""],
      ["This website and its bronze-drum mark", ""],
    ])}
    <p>The logos are trademarks of their owners. See the <a href="../legal/#trademarks">legal notice</a> for how to use them.</p>

    <h2 id="you-can">What you can do</h2>
    <ul>
      <li>Use the package, the components and the data in personal, open-source and commercial projects.</li>
      <li>Copy, change and redistribute the code and data, alone or as part of something bigger.</li>
      <li>Ship the dish drawings and line icons in your own app, edited or not.</li>
    </ul>
    <p>The one condition: keep the copyright and license notice with substantial copies. Components written by <code>npx vnlogos add</code> are yours to edit and need no notice of their own.</p>

    <h2 id="text">License text</h2>
    ${blk("LICENSE", licenseText)}`,
  },

  privacy: {
  slug: "privacy", title: "Privacy",
  description: "vnlogos works without an account; signing in is optional. Its own counter sets no cookie; the ads from Google AdSense may. What the website counts (views, copies, downloads and searches that found no logo, nothing about you), what it stores in your browser, which third parties it loads, and what the npm package does on your machine.",
  intro: "You can use this website without an account, and its own counter sets no cookie. Signing in (see Accounts) is optional, and the pages where you order ask for your name and email. The pages carry a few banner ads, some served by Google AdSense (see Third parties). It counts page views, copies and downloads of each logo, and searches that found no logo, without knowing who did them. The npm package and the CLI make no network requests of their own.",
  body: `
    <h2 id="collect">What this site collects</h2>
    <p>To browse, copy and download, you give vnlogos nothing about yourself. Searching and filtering happen in your browser; only the text of a search that finds no logo is sent (see below). vnlogos keeps details you give it only when you sign in, order or send a request, as described below. Ads served by Google AdSense, if you allow them, are covered under Third parties.</p>

    <h2 id="counting">What this site counts</h2>
    <p>Since 29 November 2026, to learn which logos and icons are used most, vnlogos.com sends a short line to its own server (<code>vnlogos.com/e</code>) when you open a page, and when you press Copy or Download. Each line holds:</p>
    ${tbl(["Field", "Example"], [
      ["What happened", "page view, copy SVG, copy link, copy colour, copy code, download"],
      ["Which logo or icon", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["The page path", "<code>/logo/vcb/</code>"],
      ["The site that sent you, domain only", "<code>github.com</code>"],
      ["Country, as Cloudflare infers it", "<code>VN</code>"],
    ])}
    <p>The counter sets no cookie and no identifier and stores nothing in your browser, and your IP address and browser details are not written down, so the lines cannot be joined up into a person. The counts live in Cloudflare Workers Analytics Engine for about three months, and only the maintainer can see the lines. Only the totals per day (views, copies, downloads) are published, on <a href="../open/">Open numbers</a>. The old GitHub Pages address and copies of the site running on your own machine count nothing.</p>

    <p>When a search finds no logo, the page sends the text you searched for to <code>vnlogos.com/e/search</code>, so the maintainer knows which logos to add. A search holding an email address or six digits or more (such as a phone or card number) is not sent at all, and of a web address only the domain is. The server keeps the text in lower case without accents, the day, and how many times it came. It writes nothing about who searched: no IP address, browser details, country, page or time of day. The IP address serves only the per-minute limit, which Cloudflare counts for that minute; it is not stored. The data sits in a Cloudflare D1 database on the maintainer's account, only the maintainer can see it, and each day's searches are deleted after 180 days.</p>

    <h2 id="visits">Visits (minkview)</h2>
    <p>Since December 2026 the site also runs minkview, analytics written by the maintainer, to learn which sources bring visits and sponsor orders. Its script (<code>vnlogos.com/mv/s.js</code>) sends a line to <code>vnlogos.com/mv/e</code> when you open a page, when you press Copy or Download, and when you leave a page (how long it was in front of you). The line holds the page address with its <code>utm_</code> tags, the page that sent you, and the width of the window. The server adds:</p>
    ${tbl(["Field", "Example"], [
      ["A visitor number: a hash of your IP address and browser details with a random salt that changes every day. The IP address and browser details are not stored and the salt is deleted after two days, so the number cannot be traced back, and tomorrow it is a different one.", "<code>131687201191398</code>"],
      ["Device type, browser and operating system, read from the browser details", "Desktop, Chrome, macOS"],
      ["Country, region and city, as Cloudflare infers them", "Vietnam, Hanoi"],
    ])}
    <p>Pages opened by the same visitor number less than 30 minutes apart make one visit, so a visit can be followed for one day at most. Nothing is stored in your browser. When you order a sponsor card, the order code is tied to the first visit of that visitor number in the 48 hours before (where it came from and the pages it saw), so sponsor income can be counted per source. The data sits in a Cloudflare D1 database on the maintainer's account, and only the maintainer can see it.</p>
    <p>When you leave a page you opened directly (not a page change inside the site), the script also sends one line about how fast that page loaded: when the first content and the largest block appeared, how long the server took to answer, how much the layout moved, and the slowest answer to a tap or click. These are timings the browser measures itself, with nothing you typed or clicked on. The line carries the page address and the device type and is stored with the visits.</p>
    <h2 id="sponsor-counts">Sponsor cards</h2>
    <p>When a sponsor card is on your screen, and when you click it, the page sends that card's id to <code>vnlogos.com/api/sponsor/seen</code>, once per page. The server only adds one to the card's views or clicks for the day; nothing about you is kept: no IP address, no browser details, no cookie. The sponsor sees these daily totals on their card's manage page. A card's link carries <code>utm_source=vnlogos</code> so their site knows the visit came from vnlogos.</p>
    <p>When you buy a sponsor card or a Heritage pack, the page asks your name and email first. The server keeps them with the order (its code, amount, what you bought, page language, and the days it was made and paid) and mails them to the maintainer, to know whose transfer is whose and to reach you if needed. With VietQR no payment service sits in between: the money goes straight to the bank account shown on the page, and the maintainer confirms it by hand when it arrives. The QR image is drawn by VietQR (<code>img.vietqr.io</code>) from the account number, the amount and the order code; your name and email are not in it. If you choose to pay on Polar (<a href="https://polar.sh/legal/privacy">polar.sh</a>) instead, your name, email, the amount, the order code and the order's link go to Polar, which takes the payment and handles your card details under its own privacy policy; they never reach vnlogos. The data sits in a Cloudflare D1 database on the maintainer's account, and only the maintainer can see it. To have your name and email removed from an order, write to the maintainer.</p>
    <p>When an AI company's bot (such as GPTBot, ClaudeBot or PerplexityBot, recognised by the browser details it sends) fetches a page, the server counts it in minkview: only the bot's name, the page path, the day, and whether the page answered with an error. No IP address. Nothing extra is sent when a person opens a page.</p>

${COMMISSION.open ? COMMISSION_EN : ""}${CLAIM.open ? CLAIM_EN : ""}
    <h2 id="accounts">Accounts</h2>
    <p>You can sign in with Google or GitHub to keep the Heritage packs you buy in one place. Signing in is optional: buying without it works as before. When you sign in, the server keeps the account id that Google or GitHub gives vnlogos, your verified email, your display name (and your login, for GitHub), and the days you first and last signed in. No password, picture or Google or GitHub access token is kept; the token is used once, to ask who is signing in, then dropped. Two accounts with the same verified email are taken to be the same person.</p>
    <p>Under Settings on the Account page you can pick one of Winkfold's avatars or upload a photo. For an avatar the server keeps only its name; it is drawn in your browser and nothing is sent to Winkfold. A photo is cropped and shrunk on your device before it is sent, so where it was taken and the camera's details stay behind. It is kept in the maintainer's Cloudflare R2 storage, the site shows it only to you, and it is deleted when you switch to an avatar, go back to your initials or delete the account.</p>
    <p>When you sign in with GitHub you can tick <b>Also star vnlogos on GitHub</b> (it starts unticked). Only then does GitHub ask for the extra <code>public_repo</code> permission, and the server uses the token once to star <code>RinNguyens/vnlogos</code>, then drops it as usual. Without the tick no extra permission is asked for and nothing is starred. You can unstar the repo or revoke the permission on GitHub at any time.</p>
    <p>Signing in sets the <code>vn_sid</code> cookie (HttpOnly, sent only to vnlogos.com, 30 days, renewed while you use the site). The server keeps only a SHA-256 hash of it. While you sign in, the <code>vn_oauth</code> cookie holds a check value for 10 minutes, then is removed. Signing out ends the session at once. You can delete the account on the Account page: your name, email, picture and sign-ins go; the orders stay in the books and still open from their links. The data sits in the maintainer's Cloudflare D1 database, with the orders.</p>

    <h2 id="storage">Stored in your browser</h2>
    <p>A few small settings are saved in your browser's local storage so the site remembers them. They never leave your device.</p>
    ${tbl(["Key", "What it remembers"], [
      ["<code>vn-theme</code>", "Dark, light, or the device's theme, once you switch it"],
      ["<code>vnlogos:heritage-cart</code>", "The Heritage packs in your cart, until you order them"],
      ["<code>vn-pm</code>", "The package manager tab you picked: npm, pnpm, yarn or bun"],
      ["<code>vn-star-asked</code>", "That the site has asked you once for a GitHub star (after your first copy or download), so it doesn't ask again"],
      ["<code>vn-welcome</code>", "When you closed the home page's hello, which asks for a star or a sponsor, so it stays away for 30 days; or that you went to GitHub or the sponsor page from it, so it doesn't come back"],
      ["<code>vn-gift</code>", "The codes of the gifts for sponsors that have opened by themselves in this browser, so each one does it only once"],
      ["<code>vnlogos:ads-consent</code>", "Whether you allowed Google AdSense banners (yes or no), so it doesn't ask again"],
    ])}
    <p>The GitHub star count is kept in session storage under <code>vn-stars</code>, so it is not asked for again on every page. It goes when you close the tab.</p>
    <p>Clear your site data in the browser to remove them.</p>

    <h2 id="third-parties">Third parties</h2>
    <ul>
      <li><b>Cloudflare</b> hosts the site at vnlogos.com. Like any web server it receives your IP address and browser details when a page loads; see <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>. The old address, rinnguyens.github.io/vnlogos, is now only a redirect on <b>GitHub Pages</b> that sends you to vnlogos.com; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>.</li>
      <li><b>The GitHub API</b> gives the repository's star count for the GitHub button at the top. Your browser asks <code>api.github.com</code> at most once per session and sends nothing about you beyond what any web request carries. The <a href="../request/">Request</a> page also asks it for the public open requests, at most once every 10 minutes. The form on that page sends nothing: it only opens GitHub with what you typed, and you decide there whether to post it.</li>
      <li><b>Google AdSense</b> serves some of the banner ads, and only if you allow it. Until you press Allow, nothing from AdSense loads. After that, when a page has one of these banners, your browser contacts Google, which may set cookies or similar identifiers and use them to choose and measure ads. It also receives your IP address and browser details. You can change your choice <a href="#ad-choice">below this list</a> at any time. To limit this further, use <a href="https://myadcenter.google.com/">Google's ad settings</a> or block ads in your browser; the rest of the site works the same. See <a href="https://policies.google.com/technologies/ads">how Google uses data from sites that use its services</a>. Banners sold directly on vnlogos come from vnlogos.com and set nothing.</li>
      <li><b>Google Fonts</b> serves the Be Vietnam Pro and JetBrains Mono typefaces, so your browser contacts Google's font servers; see the <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy FAQ</a>.</li>
      <li><b>jsDelivr</b> serves most of the logos and icons on these pages, so your browser contacts its servers as a page loads; see <a href="https://www.jsdelivr.com/terms/privacy-policy">jsDelivr's privacy policy</a>.</li>
      <li><b>GitHub and npm</b> are only reached when you follow a link to them.</li>
    </ul>
    <div class="x-ads"></div>

    <h2 id="match-api">The statement-matching API</h2>
    <p><code>vnlogos.com/api/match</code> answers with the brand behind a card-statement line. For each call it counts, per API key (or "no key") and per day, how many lines came and how many matched. A line that matches no brand is kept so the brand can be added: in lower case, without accents, with every run of four digits or more (card, account and phone numbers) replaced by <code>#</code>, with how many times it came and the first and last day. Lines that look like a transfer between people, or that hold an email address, are not kept. Nothing about who sent a line is written: not the key, the IP address or the time. The data sits in a Cloudflare D1 database on the maintainer's account, and only the maintainer can see it.</p>
    <p><code>vnlogos.com/api/address</code> (provinces and wards) only counts calls made with an API key, per key and per day: the calls, the results it answered and how many found something. It does not write what was searched, the codes looked up, the IP address or the time. The IP address serves only the per-minute limit, which Cloudflare counts for that minute; it is not stored.</p>

    <h2 id="embeds">Other sites that show vnlogos files</h2>
    <p>When another site shows a logo straight from vnlogos.com (<code>/logos/</code>, <code>/svg/</code>, <code>/thumbs/</code>, <code>/r/</code>), the viewer's browser sends that page's address along (the Referer). Since 14 December 2026, the vnlogos.com server counts those requests: the host and path of that page (everything after a <code>?</code> dropped), the file fetched, and the country Cloudflare infers. The counts are kept in Cloudflare Workers Analytics Engine, for about three months. No IP address or browser details of the viewer, so nobody can tell who looked. Local machines (<code>localhost</code>, bare IP addresses) are skipped.</p>
    <p>vnlogos also searches GitHub for public repositories that name the vnlogos package or link its files, and keeps their public details (description, stars, homepage). Once a week the server opens the home page of each of those sites, with the user agent <code>vnlogos-usedby</code>, to note its title, description, icon, and whether it loads vnlogos. Only the maintainer sees the list. To keep your site out of it, set <code>referrerpolicy="no-referrer"</code> on the image, host the files yourself, or <a href="${REPO}/issues/new">open an issue</a>.</p>

    <h2 id="package">The package and the CLI</h2>
    <p>The <code>vnlogos</code> package is data, files and components. It has no dependencies, no telemetry and no network code. <code>npx vnlogos add</code> writes files into your project and does nothing else; npm, pnpm, yarn or bun download the package from the npm registry as for any other package.</p>

    <h2 id="changes">Changes</h2>
    <p>If this ever changes, this page will say so first, and the change will be in the <a href="${REPO}">repository history</a>. The counting above was added on 29 November 2026, minkview and the statement-matching counts and misses in December 2026, the sites that show vnlogos files on 14 December 2026.</p>`,
  },

  contributing: {
  slug: "contributing", title: "Contributing",
  description: "How to suggest a logo, add or update a bank or brand, draw a dish, and work on the vnlogos code.",
  intro: "vnlogos grows one logo at a time. If you saw a bank or shop on a statement and it is not here, it should be. You can suggest it in a minute, or add it yourself with a pull request.",
  body: `
    <h2 id="suggest">Suggest a logo</h2>
    <p>The quickest way: <a href="${addUrl}">open an issue</a> with the name of the bank, brand or dish, how it is printed on your statement, and a link to an official logo if you have one. That is all the maintainer needs.</p>

    <h2 id="add">Add or update a logo</h2>
    <ol>
      <li><b>Pick an id.</b> Lower case, kebab-case, no diacritics: <code>phuc-long</code>, <code>bach-hoa-xanh</code>. Banks use their short code: <code>vcb</code>, <code>tcb</code>.</li>
      <li><b>Add the file.</b> A brand is <code>logos/brands/&lt;id&gt;.png</code>, square and at least 512 px. A bank is <code>logos/banks/&lt;id&gt;.svg</code> (preferred) or a PNG at most 240 px high; if a one-colour fill would cover a detail, add a mask as <code>&lt;id&gt;-mono.svg</code>. SVGs must not contain scripts.</li>
      <li><b>Add the data</b> to <code>data/brands.json</code> or <code>data/banks.json</code>: name, colours, statement spellings and category for a brand; colours and the credit-card page for a bank.</li>
      <li><b>Run the checks.</b> The build fails on a missing file, a bad colour, a duplicate id or a tile that is not square.</li>
      <li><b>Open a pull request</b> with a link to where the logo came from.</li>
    </ol>
    ${blk("Terminal", "npm test\nnpm run readme")}

    <h2 id="sources">Sources we accept</h2>
    <ul>
      <li>The brand's own website or press kit.</li>
      <li>Its official App Store or Google Play icon.</li>
      <li>Wikimedia Commons.</li>
    </ul>
    <p>No redrawn, fan-made, AI-generated or seasonal versions. The <a href="../legal/#sources">legal notice</a> explains why.</p>

    <h2 id="dishes">Draw a dish</h2>
    <p>Dishes are drawn for vnlogos, so the rules are about style rather than sources. Each dish has two SVGs on a 200 × 200 view box: <code>logos/dishes/&lt;id&gt;.svg</code>, the dish in three-quarter view on a clear ground, and <code>&lt;id&gt;-seal.svg</code>, the same drawing in a round stamp with the region's colour, the name on top and the hometown below. Prefix every internal id with <code>&lt;id&gt;-</code> so drawings can share a page, then add the entry to <code>data/dishes.json</code>.</p>

    <h2 id="code">Work on the code</h2>
    <p>The package has no runtime dependencies; keep it that way. <code>scripts/build.mjs</code> turns <code>data/</code> and <code>logos/</code> into <code>dist/</code>, and <code>src/</code> holds the hand-written parts. The website lives in <code>site/</code>.</p>
    ${blk("Terminal", "npm run site\npython3 -m http.server -d _site")}
    <p>By contributing you agree that your code and data are released under the <a href="../license/">MIT license</a>.</p>`,
  },

  about: {
    slug: "about", title: "About vnlogos",
    description: "What vnlogos is, why it was made, where its logos and drawings come from, who runs it and how it is paid for.",
    intro: "vnlogos is a free, open-source library of Vietnamese and international logos and icons, for people who build apps, shops and slides. It is made in Vietnam.",
    body: `
    <h2 id="why">Why it exists</h2>
    <p>An app that shows a card, a payment or a delivery needs the right logo beside the right name. For Vietnamese banks and shops that file is often hard to find: the wordmark sits in an annual report, the square one in a press kit, and each comes in a different size. vnlogos puts them in one place, in one shape, with the colours and the spellings that card statements use.</p>

    <h2 id="inside">What is in it</h2>
    <ul>
      <li>{{BANKS}} banks and e-wallets, with their wordmarks and round icons</li>
      <li>{{BRANDS}} Vietnamese and international brands, sorted by what they sell</li>
      <li>{{DISHES}} Vietnamese dishes, each as an icon and a seal</li>
      <li>{{LINES}} line icons of places, crafts and customs, by province</li>
      <li>{{TECH}} tech and Web3 logos</li>
      <li>{{FLAGS}} country flags</li>
    </ul>
    <p>You can copy a file from its page, or use the npm package, the command line tool or the CDN; the <a href="../docs/">docs</a> show how. There are also small tools that run in the page, such as a <a href="../qr/">QR stand for shops</a> and a <a href="../payments/">payment logo strip</a>, and a guide to <a href="../vietnam/">building for Vietnam</a>.</p>

    <h2 id="sources">Where the logos and drawings come from</h2>
    <p>Bank and brand logos come from the owner: its app icon, its website or its press kit, or Wikimedia Commons. The <a href="../legal/#sources">legal notice</a> explains how each kind is prepared, and the repository lists the source of each brand logo.</p>
    <p>The dishes, the line icons and the <a href="../heritage/">Heritage</a> packs are made for vnlogos with AI, starting from real photos of the dish or the place. If one looks wrong to someone who knows the place, <a href="../contact/#wrong">tell us</a> and it gets redrawn.</p>

    <h2 id="who">Who runs it</h2>
    <p><a href="https://github.com/RinNguyens">Nguyễn Văn Rin</a> started vnlogos in November 2026 and maintains it, with help from people who send logos and fixes on <a href="${REPO}">GitHub</a>. The site opened on 29 November 2026. Each change to the logos is listed on the <a href="../changes/">changes page</a>, and the visit and download numbers are <a href="../open/">public</a>.</p>

    <h2 id="money">How it is paid for</h2>
    <p>The library is free, and the code and data are under the <a href="../license/">MIT license</a>. The costs are covered by the paid Heritage packs, <a href="../commission/">commissioned drawings</a>, <a href="../sponsor/">sponsor cards</a> and, at times, a banner ad. Sponsor cards and ads are marked as such.</p>

    <h2 id="independent">Independent of the brands</h2>
    <p>vnlogos is not affiliated with or endorsed by the banks and brands it shows. Their names and logos are trademarks of their owners and are here to identify them. An owner can <a href="../contact/#brand">ask for a change or a removal</a>.</p>`,
  },

  contact: {
    slug: "contact", title: "Contact",
    description: "How to reach vnlogos: ask for a missing logo, report a wrong one, change or remove a logo you own, or ask about an order.",
    intro: "Find the line that fits what you need. Most of it goes through GitHub, where others can see the answer too; you can also write to hello@vnlogos.com. Please write in Vietnamese or English.",
    body: `
    <h2 id="missing">A logo or icon is missing</h2>
    <p>Use the <a href="../request/">request page</a>. Name the bank, brand, dish or place, and add a link to the official logo if you have one.</p>

    <h2 id="wrong">A logo is wrong or out of date</h2>
    <p><a href="${REPO}/issues/new?template=outdated.yml">Report the logo</a> with its id, which is the last part of its page address, and a link to the right version.</p>

    <h2 id="brand">You own the brand</h2>
    <p>To have a logo changed or removed, <a href="${REPO}/issues/new?template=removal.yml">send a removal request</a>. To take over the page of your brand with official files and colours, <a href="../claim/">claim it</a>: you prove the domain is yours with a DNS record, and no GitHub account is needed.</p>

    <h2 id="order">Orders, sponsoring and commissions</h2>
    <p>The <a href="../sponsor/">sponsor page</a> and the <a href="../commission/">commission page</a> take orders and ask for your email, so the reply comes to you. If you have ordered and heard nothing, write to <a href="mailto:hello@vnlogos.com">hello@vnlogos.com</a> with your order code.</p>

    <h2 id="other">Anything else</h2>
    <p>For a bug, a question or an idea, <a href="${REPO}/issues/new">open an issue on GitHub</a>. Issues are public, so leave out anything private. If you have no GitHub account, or the matter is private, write to <a href="mailto:hello@vnlogos.com">hello@vnlogos.com</a>. Never send card numbers or passwords.</p>

    <h2 id="maintainer">Who answers</h2>
    <p>Nguyễn Văn Rin, the maintainer of vnlogos, in Vietnam: <a href="https://github.com/RinNguyens">github.com/RinNguyens</a>. There is more about the project on the <a href="../about/">about page</a>.</p>`,
  },
}

// The dictionary languages: src/content/text/<lang>.json, translated from text/en.json (written
// from TEXT_EN by scripts/text-en.mjs, with the counts as {{banks}}, {{brands}}, {{dishes}} and
// {{lines}}). Loaded before the page renders: in the layout route and in src/client.tsx.
type Translated = Record<Slug, Omit<Text, "slug">>
const files = import.meta.glob<Translated>(["./text/*.json", "!./text/en.json"], { import: "default" })
const TEXTS: Partial<Record<Lang, Record<Slug, Text>>> = { en: TEXT_EN, vi: TEXT_VI }
const COUNTS: Record<string, number> = { banks: banks.length, brands: brands.length, dishes: dishes.length, lines: lineCount, flags: flagCount }
export async function loadText(lang: Lang) {
  const file = files[`./text/${lang}.json`] as (() => Promise<Translated>) | undefined
  if (TEXTS[lang] || !file) return
  const j = await file()
  const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => (k in COUNTS ? String(COUNTS[k]) : m))
  TEXTS[lang] = Object.fromEntries(Object.entries(j).map(([slug, p]) => [slug, { slug, title: fill(p.title), description: fill(p.description), intro: fill(p.intro), body: fill(p.body) }])) as Record<Slug, Text>
}

export type TextPage = Text & { parts: Part[]; heads: Head[] }
const cache = new Map<string, TextPage>()
export function textPage(lang: Lang, slug: Slug): TextPage {
  const key = `${lang}:${slug}`
  let page = cache.get(key)
  if (!page) {
    const text = (TEXTS[lang] ?? TEXT_EN)[slug]
    const parts = parse(text.body, lang)
    page = { ...text, parts, heads: heads(parts) }
    cache.set(key, page)
  }
  return page
}
