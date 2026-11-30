// The text pages (legal, license, privacy, contributing, sponsor), in English and Vietnamese, word for
// word from the old scripts/site.mjs. Bodies are HTML; blk() and tbl() mark code blocks and tables
// for parse(), and "../x/" links point into the page's language.
import licenseRaw from "../../../LICENSE?raw"
import { blk, esc, heads, parse, tbl, type Head, type Part } from "@/components/text/parse"
import { SPONSOR, hasMoney, sponsorUrl } from "@/content/sponsor"
import { REPO, banks, brands, dishes, lines } from "@/lib/data"
import type { Lang } from "@/lib/i18n"

export type Slug = "legal" | "license" | "privacy" | "contributing" | "sponsor"
type Text = { slug: Slug; title: string; description: string; intro: string; body: string }

export const UPDATED: Record<Lang, string> = { en: "29 November 2026", vi: "29/11/2026" }
export const PAGES: [Slug, Record<Lang, string>][] = [
  ["legal", { en: "Legal notice", vi: "Thông tin pháp lý" }],
  ["license", { en: "MIT license", vi: "Giấy phép MIT" }],
  ["privacy", { en: "Privacy", vi: "Quyền riêng tư" }],
  ["contributing", { en: "Contributing", vi: "Đóng góp" }],
  ["sponsor", { en: "Support vnlogos", vi: "Ủng hộ vnlogos" }],
]

const removalUrl = `${REPO}/issues/new?template=removal.yml`
const addUrl = `${REPO}/issues/new?template=add-logo.yml`
const licenseText = licenseRaw.trim()

/** The ways to give money that are set in content/sponsor.ts, or a note that they are coming. */
function money(lang: Lang) {
  const vi = lang === "vi"
  if (!hasMoney()) return vi
    ? `<p>Kênh ủng hộ bằng tiền đang được mở. Trong lúc chờ, những cách bên dưới giúp dự án nhiều nhất.</p>`
    : `<p>Ways to give money are being set up. Until then, the free ways below help the most.</p>`
  const out: string[] = []
  if (SPONSOR.github) out.push(vi
    ? `<h3 id="github-sponsors">GitHub Sponsors</h3><p>Hằng tháng hoặc một lần, bằng thẻ, qua <a href="${sponsorUrl(SPONSOR.github)}">GitHub Sponsors</a>. GitHub không thu phí phần ủng hộ từ tài khoản cá nhân.</p>`
    : `<h3 id="github-sponsors">GitHub Sponsors</h3><p>Monthly or once, by card, through <a href="${sponsorUrl(SPONSOR.github)}">GitHub Sponsors</a>. GitHub takes no fee on sponsorships from personal accounts.</p>`)
  const qr = SPONSOR.qr
  if (qr) {
    const w = 260, h = Math.round((qr.height / qr.width) * w)
    const img = (alt: string) => `<img src="${esc(qr.src)}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="border-radius:12px;background:#fff">`
    const note = esc(SPONSOR.qrNote[lang] || SPONSOR.qrNote.en)
    out.push(vi
      ? `<h3 id="vietqr">Chuyển khoản VietQR</h3><p>Quét bằng app ngân hàng hoặc ví bất kỳ ở Việt Nam. Số tiền tuỳ bạn.</p><p>${img("Mã VietQR để ủng hộ vnlogos")}</p>${note ? `<p>${note}</p>` : ""}`
      : `<h3 id="vietqr">Bank transfer (VietQR)</h3><p>Scan with any Vietnamese bank or wallet app. Any amount.</p><p>${img("VietQR code to support vnlogos")}</p>${note ? `<p>${note}</p>` : ""}`)
  }
  return out.join("\n")
}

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
      ["Dữ liệu: tên, màu, cách in trên sao kê, mã MCC", "Nguyễn Văn Rin và những người đóng góp", `<a href="../license/">MIT</a>`],
      [`Icon và con dấu món ăn (${dishes.length})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icon địa danh và văn hoá (${lines.length})`, "Tranh vẽ riêng cho vnlogos", `<a href="../license/">MIT</a>`],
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
    <p>Màu, cách in trên sao kê và mã ngành hàng được gom từ nguồn công khai và sao kê thật. Chúng có thể thiếu hoặc đã cũ, và một cửa hàng có thể tính tiền dưới mã MCC khác ở máy POS khác. Hãy dùng chúng để hiển thị, phân nhóm và tìm kiếm, và hỏi lại ngân hàng hay đơn vị chấp nhận thẻ trước khi dựa vào MCC cho thanh toán, ưu đãi hay tuân thủ.</p>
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
    description: "vnlogos không có tài khoản, cookie hay quảng cáo. Website đếm gì (lượt xem, Copy, Tải, không gì về bạn), lưu gì trong trình duyệt, tải gì từ bên thứ ba, và gói npm làm gì trên máy bạn.",
    intro: "Website này không có tài khoản, không có form, không cookie và không quảng cáo. Nó đếm lượt xem trang và lượt Copy, Tải cho từng logo, mà không biết ai đã làm. Gói npm và CLI không tự gửi yêu cầu mạng nào.",
    body: `
    <h2 id="collect">Website thu thập gì</h2>
    <p>Không gì về bạn. Không đăng nhập, không quảng cáo và không có gì để bạn gửi đi. Tìm kiếm và lọc chạy trong trình duyệt của bạn.</p>

    <h2 id="counting">Website đếm gì</h2>
    <p>Từ ngày 29/11/2026, để biết logo và icon nào được dùng nhiều, vnlogos.com gửi một dòng ngắn về máy chủ của chính nó (<code>vnlogos.com/e</code>) khi bạn mở một trang, và khi bạn bấm Copy hay Tải. Mỗi dòng gồm:</p>
    ${tbl(["Mục", "Ví dụ"], [
      ["Việc vừa làm", "xem trang, copy SVG, copy link, copy mã màu, copy đoạn mã, tải về"],
      ["Logo hay icon đó", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["Đường dẫn trang", "<code>/logo/vcb/</code>"],
      ["Trang dẫn bạn tới, chỉ tên miền", "<code>github.com</code>"],
      ["Quốc gia, do Cloudflare suy ra", "<code>VN</code>"],
    ])}
    <p>Không có cookie, không có mã định danh, không gì được lưu trong trình duyệt, và địa chỉ IP cùng thông tin trình duyệt không được ghi lại, nên không thể ghép các dòng thành một người. Số liệu nằm trong Cloudflare Workers Analytics Engine, giữ khoảng ba tháng, và chỉ người duy trì xem được. Địa chỉ cũ trên GitHub Pages và bản chạy trên máy bạn không đếm gì.</p>

    <h2 id="storage">Lưu trong trình duyệt</h2>
    <p>Hai cài đặt nhỏ được lưu trong local storage của trình duyệt để website nhớ. Chúng không bao giờ rời khỏi máy bạn.</p>
    ${tbl(["Khoá", "Ghi nhớ điều gì"], [
      ["<code>vn-theme</code>", "Nền tối hay sáng, khi bạn đã đổi"],
      ["<code>vn-pm</code>", "Tab trình quản lý gói bạn chọn: npm, pnpm, yarn hay bun"],
    ])}
    <p>Số sao GitHub được giữ trong session storage dưới khoá <code>vn-stars</code> để không phải hỏi lại trên mỗi trang. Nó mất khi bạn đóng tab.</p>
    <p>Xoá dữ liệu trang web trong trình duyệt để xoá chúng.</p>

    <h2 id="third-parties">Bên thứ ba</h2>
    <ul>
      <li><b>Cloudflare</b> lưu trữ website ở vnlogos.com. Như mọi máy chủ web, nó nhận địa chỉ IP và thông tin trình duyệt khi trang tải; xem <a href="https://www.cloudflare.com/privacypolicy/">chính sách quyền riêng tư của Cloudflare</a>. Địa chỉ cũ rinnguyens.github.io/vnlogos chỉ còn là trang chuyển hướng trên <b>GitHub Pages</b>, đưa bạn sang vnlogos.com; xem <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">chính sách quyền riêng tư của GitHub</a>.</li>
      <li><b>GitHub API</b> trả về số sao của repo cho nút GitHub ở đầu trang. Trình duyệt hỏi <code>api.github.com</code> tối đa một lần mỗi phiên và không gửi gì về bạn ngoài những gì mọi yêu cầu web đều gửi. Trang <a href="../request/">Yêu cầu</a> cũng hỏi API này để lấy các yêu cầu công khai đang mở, tối đa một lần mỗi 10 phút. Form trên trang đó không gửi gì: nó chỉ mở GitHub với nội dung bạn điền, và bạn tự quyết có đăng hay không.</li>
      <li><b>Google Fonts</b> cung cấp phông Be Vietnam Pro và JetBrains Mono, nên trình duyệt của bạn kết nối tới máy chủ phông của Google; xem <a href="https://developers.google.com/fonts/faq/privacy">hỏi đáp quyền riêng tư của Google Fonts</a>.</li>
      <li><b>GitHub, npm và jsDelivr</b> chỉ được kết nối khi bạn bấm link tới đó, hoặc khi app của bạn tải logo từ CDN jsDelivr.</li>
    </ul>

    <h2 id="package">Gói npm và CLI</h2>
    <p>Gói <code>vnlogos</code> chỉ có dữ liệu, file và component. Nó không có thư viện phụ thuộc, không thu thập dữ liệu sử dụng và không có mã mạng. <code>npx vnlogos add</code> ghi file vào dự án của bạn và không làm gì khác; npm, pnpm, yarn hay bun tải gói từ npm registry như mọi gói khác.</p>

    <h2 id="changes">Thay đổi</h2>
    <p>Nếu điều này thay đổi, trang này sẽ ghi trước, và thay đổi sẽ có trong <a href="${REPO}">lịch sử repository</a>. Phần đếm ở trên được thêm ngày 29/11/2026.</p>`,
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
      <li><b>Thêm dữ liệu</b> vào <code>data/brands.json</code> hoặc <code>data/banks.json</code>: tên, màu, cách in trên sao kê, nhóm và mã MCC cho thương hiệu; màu và trang thẻ tín dụng cho ngân hàng.</li>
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
  sponsor: {
    slug: "sponsor", title: "Ủng hộ vnlogos",
    description: "vnlogos miễn phí và mã nguồn mở. Ủng hộ để có thêm line icon, món ăn và logo cho mọi tỉnh, hoặc giúp bằng một ngôi sao, một lượt chia sẻ hay một yêu cầu logo.",
    intro: "vnlogos miễn phí, không quảng cáo, và sẽ tiếp tục như vậy. Mỗi line icon và món ăn đều được vẽ tay, và phần ủng hộ trả cho thời gian đó.",
    body: `
    <h2 id="why">Tiền ủng hộ dùng vào đâu</h2>
    <ul>
      <li>Vẽ thêm line icon và món ăn cho các tỉnh còn ít hình, theo thứ tự trên <a href="../request/">trang yêu cầu</a>.</li>
      <li>Thêm logo ngân hàng và thương hiệu, giữ màu và cách in trên sao kê luôn đúng.</li>
      <li>Tên miền, và thời gian trả lời issue và pull request.</li>
    </ul>
    <p>Ủng hộ không mua thêm quyền gì: mọi thứ miễn phí hôm nay vẫn miễn phí cho tất cả mọi người, dù có ủng hộ hay không.</p>

    <h2 id="money">Ủng hộ bằng tiền</h2>
    ${money("vi")}

    <h2 id="free">Giúp mà không tốn tiền</h2>
    <ul>
      <li><b>Thả một ngôi sao</b> cho <a href="${REPO}">repository trên GitHub</a>. Đó là cách người khác tìm ra dự án.</li>
      <li><b>Chia sẻ</b> vnlogos với người đang làm app, website hay thiết kế có yếu tố Việt Nam.</li>
      <li><b>Yêu cầu</b> logo hay icon còn thiếu, và thả 👍 cho yêu cầu bạn cũng cần, trên <a href="../request/">trang yêu cầu</a>.</li>
      <li><b>Báo lỗi</b> khi thấy màu sai, logo cũ hay cách in sao kê sai: <a href="${REPO}/issues/new">mở một issue</a>.</li>
      <li><b>Đóng góp</b> logo hay mã nguồn theo <a href="../contributing/">hướng dẫn đóng góp</a>.</li>
    </ul>

    <h2 id="brands">Về logo của ngân hàng và thương hiệu</h2>
    <p>Tiền ủng hộ không trả cho logo ngân hàng hay thương hiệu nào, và không cho người ủng hộ quyền gì với chúng. Các logo đó vẫn là nhãn hiệu của chủ sở hữu (xem <a href="../legal/#trademarks">thông tin pháp lý</a>). Không ngân hàng hay thương hiệu nào tài trợ vnlogos.</p>`,
  },
};

const TEXT_EN: Record<Slug, Text> = {
  legal: {
  slug: "legal", title: "Legal notice",
  description: "What the MIT license covers in vnlogos, how bank and brand logos may be used, where they come from, and how owners can ask for a change or removal.",
  intro: "The short version: the code, the data and the dish drawings are MIT licensed. Every bank and brand logo belongs to its owner and is here only so apps can show which bank or shop they mean.",
  body: `
    <h2 id="summary">What is covered by what</h2>
    ${tbl(["Part", "Belongs to", "Terms"], [
      ["Code, CLI, build scripts and this website", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      ["Data: names, colours, statement spellings, MCCs", "Nguyễn Văn Rin and contributors", `<a href="../license/">MIT</a>`],
      [`Dish icons and seals (${dishes.length})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
      [`Line icons of places and culture (${lines.length})`, "Original artwork made for vnlogos", `<a href="../license/">MIT</a>`],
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
    <p>Colours, statement spellings and merchant category codes are collected from public sources and real statements. They can be incomplete or out of date, and a merchant may charge under a different MCC at a different terminal. Use them for display, grouping and search, and check with your bank or acquirer before you rely on an MCC for payments, rewards or compliance.</p>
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
  description: "vnlogos has no accounts, cookies or ads. What the website counts (views, copies and downloads, nothing about you), what it stores in your browser, which third parties it loads, and what the npm package does on your machine.",
  intro: "This website has no accounts, no forms, no cookies and no ads. It counts page views, and copies and downloads of each logo, without knowing who did them. The npm package and the CLI make no network requests of their own.",
  body: `
    <h2 id="collect">What this site collects</h2>
    <p>Nothing about you. There is no sign-in, no advertising and nothing you can submit. Searching and filtering happen in your browser.</p>

    <h2 id="counting">What this site counts</h2>
    <p>Since 29 November 2026, to learn which logos and icons are used most, vnlogos.com sends a short line to its own server (<code>vnlogos.com/e</code>) when you open a page, and when you press Copy or Download. Each line holds:</p>
    ${tbl(["Field", "Example"], [
      ["What happened", "page view, copy SVG, copy link, copy colour, copy code, download"],
      ["Which logo or icon", "<code>vcb</code>, <code>line:trang-an</code>"],
      ["The page path", "<code>/logo/vcb/</code>"],
      ["The site that sent you, domain only", "<code>github.com</code>"],
      ["Country, as Cloudflare infers it", "<code>VN</code>"],
    ])}
    <p>There is no cookie, no identifier and nothing stored in your browser, and your IP address and browser details are not written down, so the lines cannot be joined up into a person. The counts live in Cloudflare Workers Analytics Engine for about three months, and only the maintainer can see them. The old GitHub Pages address and copies of the site running on your own machine count nothing.</p>

    <h2 id="storage">Stored in your browser</h2>
    <p>Two small settings are saved in your browser's local storage so the site remembers them. They never leave your device.</p>
    ${tbl(["Key", "What it remembers"], [
      ["<code>vn-theme</code>", "Dark or light theme, once you switch it"],
      ["<code>vn-pm</code>", "The package manager tab you picked: npm, pnpm, yarn or bun"],
    ])}
    <p>The GitHub star count is kept in session storage under <code>vn-stars</code>, so it is not asked for again on every page. It goes when you close the tab.</p>
    <p>Clear your site data in the browser to remove them.</p>

    <h2 id="third-parties">Third parties</h2>
    <ul>
      <li><b>Cloudflare</b> hosts the site at vnlogos.com. Like any web server it receives your IP address and browser details when a page loads; see <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>. The old address, rinnguyens.github.io/vnlogos, is now only a redirect on <b>GitHub Pages</b> that sends you to vnlogos.com; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>.</li>
      <li><b>The GitHub API</b> gives the repository's star count for the GitHub button at the top. Your browser asks <code>api.github.com</code> at most once per session and sends nothing about you beyond what any web request carries. The <a href="../request/">Request</a> page also asks it for the public open requests, at most once every 10 minutes. The form on that page sends nothing: it only opens GitHub with what you typed, and you decide there whether to post it.</li>
      <li><b>Google Fonts</b> serves the Be Vietnam Pro and JetBrains Mono typefaces, so your browser contacts Google's font servers; see the <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy FAQ</a>.</li>
      <li><b>GitHub, npm and jsDelivr</b> are only reached when you follow a link to them, or when your own app loads a logo from the jsDelivr CDN.</li>
    </ul>

    <h2 id="package">The package and the CLI</h2>
    <p>The <code>vnlogos</code> package is data, files and components. It has no dependencies, no telemetry and no network code. <code>npx vnlogos add</code> writes files into your project and does nothing else; npm, pnpm, yarn or bun download the package from the npm registry as for any other package.</p>

    <h2 id="changes">Changes</h2>
    <p>If this ever changes, this page will say so first, and the change will be in the <a href="${REPO}">repository history</a>. The counting above was added on 29 November 2026.</p>`,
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
      <li><b>Add the data</b> to <code>data/brands.json</code> or <code>data/banks.json</code>: name, colours, statement spellings, category and MCCs for a brand; colours and the credit-card page for a bank.</li>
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
  sponsor: {
  slug: "sponsor", title: "Support vnlogos",
  description: "vnlogos is free and open source. Support it to get more line icons, dishes and logos for every province, or help with a star, a share or a logo request.",
  intro: "vnlogos is free, has no ads, and will stay that way. Every line icon and dish is drawn by hand, and support pays for that time.",
  body: `
    <h2 id="why">Where the money goes</h2>
    <ul>
      <li>More line icons and dishes for the provinces that have few, in the order of the <a href="../request/">requests page</a>.</li>
      <li>More bank and brand logos, with their colours and statement spellings kept right.</li>
      <li>The domain, and time to answer issues and pull requests.</li>
    </ul>
    <p>Support buys no extra rights: everything that is free today stays free for everyone, sponsor or not.</p>

    <h2 id="money">Give money</h2>
    ${money("en")}

    <h2 id="free">Help for free</h2>
    <ul>
      <li><b>Star</b> the <a href="${REPO}">repository on GitHub</a>. That is how other people find it.</li>
      <li><b>Share</b> vnlogos with people building Vietnamese apps, websites or designs.</li>
      <li><b>Ask</b> for a missing logo or icon, and add a 👍 to the requests you need too, on the <a href="../request/">requests page</a>.</li>
      <li><b>Report</b> a wrong colour, an old logo or a wrong statement spelling: <a href="${REPO}/issues/new">open an issue</a>.</li>
      <li><b>Contribute</b> logos or code, as the <a href="../contributing/">contributing guide</a> explains.</li>
    </ul>

    <h2 id="brands">About bank and brand logos</h2>
    <p>Support does not pay for any bank or brand logo and gives sponsors no rights to them. Those logos stay trademarks of their owners (see the <a href="../legal/#trademarks">legal notice</a>). No bank or brand sponsors vnlogos.</p>`,
  },
}

export type TextPage = Text & { parts: Part[]; heads: Head[] }
const cache = new Map<string, TextPage>()
export function textPage(lang: Lang, slug: Slug): TextPage {
  const key = `${lang}:${slug}`
  let page = cache.get(key)
  if (!page) {
    const text = (lang === "vi" ? TEXT_VI : TEXT_EN)[slug]
    const parts = parse(text.body, lang)
    page = { ...text, parts, heads: heads(parts) }
    cache.set(key, page)
  }
  return page
}
