import { GiayKhen } from "@/bits/giay-khen"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { name: "Nguyễn Văn A", title: "GIẤY KHEN", width: 560, accent: "#c8201a", _seal: true }

// An invented round seal for the demo: two rings and a monogram, nothing official.
const seal = (
  <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", transform: "rotate(-8deg)", mixBlendMode: "multiply", opacity: 0.82 }} fill="none" stroke="#c8231c">
    <circle cx="50" cy="50" r="46" strokeWidth="4" />
    <circle cx="50" cy="50" r="33" strokeWidth="1.5" />
    <path id="vnl-gk-demo-ring" d="M50 50m-39.5 0a39.5 39.5 0 1 1 79 0a39.5 39.5 0 1 1-79 0" stroke="none" />
    <text fill="#c8231c" stroke="none" fontSize="8.5" fontWeight="700" letterSpacing="1.6" fontFamily="system-ui, sans-serif"><textPath href="#vnl-gk-demo-ring" startOffset="2%">XƯỞNG VẼ VNLOGOS · STUDIO ·</textPath></text>
    <text x="50" y="61" textAnchor="middle" fill="#c8231c" stroke="none" fontSize="30" fontWeight="800" fontFamily="Georgia, serif">vn</text>
  </svg>
)

const body: Body = {
  origin: ["At the end of every school year pupils carry home a giấy khen, and families frame them or keep them in a drawer for decades. The sheet has barely changed: a patterned border, the title in red capitals, the name on a dotted line, the head's signature under a red seal. It is the ready-made form for a completion badge, a thank-you to a contributor or a course certificate.", "Cứ cuối năm học là học trò mang giấy khen về nhà, có nhà lồng khung treo tường, có nhà cất trong ngăn kéo cả mấy chục năm. Tờ giấy gần như không đổi: khung hoa văn, tiêu đề chữ đỏ in hoa, họ tên viết trên dòng chấm, chữ ký hiệu trưởng dưới con dấu đỏ. Muốn ghi nhận ai hoàn thành khoá học, cảm ơn người đóng góp, cứ lấy đúng mẫu ấy mà dùng."],
  defaults,
  controls: [
    { k: "name", type: "text", label: ["Name", "Họ tên"] },
    { k: "title", type: "chips", label: ["Title", "Tiêu đề"], options: [["GIẤY KHEN", "GIẤY KHEN"], ["BẰNG KHEN", "BẰNG KHEN"], ["CHỨNG NHẬN", "CHỨNG NHẬN"]] },
    { k: "width", type: "range", min: 320, max: 720, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "accent", type: "color", label: ["Title colour", "Màu tiêu đề"], options: ["#c8201a", "#a3161f", "#1b3a8a", "#1c6b3c"] },
    { k: "_seal", type: "check", label: ["Stamped", "Đã đóng dấu"] },
  ],
  Demo: ({ v, small }) => (
    <GiayKhen name={str(v.name)} title={str(v.title)} width={small ? 250 : num(v.width)} accent={str(v.accent)} issuer="Xưởng vẽ vnlogos" dated="Ngày 5 tháng 12 năm 2026" signer="Trưởng xưởng" signerName="Trần Thị B" seal={v._seal ? seal : undefined}>
      Đã hoàn thành xuất sắc khoá học <b>Vẽ biểu tượng Việt Nam</b>,<br />đạt danh hiệu Học viên tiêu biểu năm 2026.
    </GiayKhen>
  ),
  usage: (v) => code("GiayKhen", "giay-khen", tag("GiayKhen", v, defaults, ["name"], ['issuer="Xưởng vẽ vnlogos"', 'dated="Ngày 5 tháng 12 năm 2026"', 'signer="Trưởng xưởng"', 'signerName="Trần Thị B"', ...(v._seal ? ['seal={<img src="/seal.svg" alt="" />}'] : [])], "Đã hoàn thành xuất sắc khoá học <b>Vẽ biểu tượng Việt Nam</b>,\nđạt danh hiệu Học viên tiêu biểu năm 2026.")),
  props: [
    ["children", "ReactNode", "", "The citation: what the certificate is given for.", "Nội dung khen: khen về việc gì."],
    ["name", "ReactNode", "", "Who receives it. Written on the dotted line.", "Người được khen. Viết trên dòng chấm."],
    ["title", "string", '"GIẤY KHEN"', "The red title.", "Tiêu đề màu đỏ."],
    ["lead", "string", '"Tặng cho"', "The words before the name.", "Chữ dẫn trước họ tên."],
    ["issuer", "ReactNode", "", "Who gives it, in small capitals at the top.", "Đơn vị khen, in hoa nhỏ ở trên cùng."],
    ["dated", "ReactNode", "", "The place and date line above the signature.", "Dòng địa danh, ngày tháng phía trên chữ ký."],
    ["signer", "ReactNode", "", "The signer's position, in capitals.", "Chức danh người ký, in hoa."],
    ["signerName", "ReactNode", "", "The signer's name, under the seal.", "Họ tên người ký, nằm dưới con dấu."],
    ["seal", "ReactNode", "", "The seal. Leave it out for a dashed circle marking the place; pass null for nothing.", "Con dấu. Bỏ trống thì hiện vòng nét đứt chỉ chỗ đóng dấu; truyền null thì không hiện gì."],
    ["width", "number | string", "560", "Width. The sheet keeps the shape of A4 on its side and the text scales with it.", "Bề ngang. Tờ giấy giữ tỉ lệ A4 nằm ngang, chữ co giãn theo."],
    ["paper", "string", '"#fbf0cf"', "Colour of the paper.", "Màu giấy."],
    ["gold", "string", '"#c2902a"', "Colour of the border.", "Màu khung."],
    ["accent", "string", '"#c8201a"', "Colour of the title.", "Màu tiêu đề."],
    ["ink", "string", '"#2c2118"', "Colour of the text.", "Màu chữ."],
  ],
}
export default body
