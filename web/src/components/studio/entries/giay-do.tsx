import { GiayDo } from "@/bits/giay-do"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { color: "#e9dfc8", fibres: 1, diep: false, seed: 8 }

const body: Body = {
  origin: ["Dó paper is made by hand from the bark of the dó tree: the bark is soaked, pounded to pulp, lifted from the vat on a screen and dried. The long fibres stay visible in the finished sheet. For Đông Hồ prints the sheet is then brushed with điệp, a paste of ground scallop shell, which leaves streaks that glint. It is a ground that makes text look written on something.", "Giấy dó làm thủ công từ vỏ cây dó: vỏ được ngâm, giã thành bột, xeo lên bằng liềm rồi phơi khô. Những sợi dó dài vẫn còn thấy rõ trên tờ giấy. Để in tranh Đông Hồ, người ta quét thêm điệp, thứ hồ trộn vỏ sò điệp nghiền, để lại những vệt lấp lánh. Một cái nền làm cho chữ trông như được viết lên một thứ có thật."],
  defaults,
  controls: [
    { k: "color", type: "color", label: ["Sheet", "Màu giấy"], options: ["#e9dfc8", "#f1ead9", "#dccba6", "#e6c9a8"] },
    { k: "fibres", type: "range", min: 0, max: 2.5, step: 0.1, label: ["Fibres", "Lượng sợi dó"] },
    { k: "diep", type: "check", label: ["Điệp shimmer", "Quét điệp"] },
    { k: "seed", type: "range", min: 1, max: 60, step: 1, label: ["Seed", "Hạt giống"] },
  ],
  Demo: ({ v, small }) => (
    <GiayDo color={str(v.color)} fibres={num(v.fibres)} diep={v.diep as boolean} seed={num(v.seed)} style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
      <div style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: small ? 15 : 26, fontStyle: "italic", textAlign: "center", padding: 16, lineHeight: 1.4 }}>
        Giấy dó xeo tay, quét điệp làng Hồ
      </div>
    </GiayDo>
  ),
  fill: true,
  usage: (v) => code("GiayDo", "giay-do", tag("GiayDo", v, defaults, [], ["style={{ minHeight: 360 }}"], "<p>Giấy dó xeo tay, quét điệp làng Hồ</p>")),
  props: [
    ["color", "string", '"#e9dfc8"', "Colour of the sheet.", "Màu tờ giấy."],
    ["fibres", "number", "1", "How many fibres show. 0 is smooth, 2 is coarse.", "Lượng sợi dó nhìn thấy. 0 là mịn, 2 là thô."],
    ["diep", "boolean", "false", "Brush the sheet with điệp: streaks of ground shell that glint.", "Quét điệp lên giấy: những vệt vỏ sò nghiền lấp lánh."],
    ["seed", "number", "8", "A different seed makes a different sheet.", "Đổi hạt giống là ra một tờ khác."],
    ["children", "ReactNode", "", "Content written on the paper.", "Nội dung viết trên giấy."],
  ],
}
export default body
