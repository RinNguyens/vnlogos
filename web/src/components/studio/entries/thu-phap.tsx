import { ThuPhap } from "@/bits/thu-phap"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Phúc", circle: true, size: 220, bleed: 1.3, loop: true }

const body: Body = {
  origin: ["In the days before Tết, calligraphers called ông đồ sit on the pavement with ink and red paper and write a single word to hang in the house for the year: Phúc, Lộc, Thọ, An, Tâm. Today most of them write Vietnamese in Latin letters with the same brush. One word, one stroke and a seal is a quiet way to open a page for the new year.", "Những ngày giáp Tết, các ông đồ ngồi bên hè phố với mực tàu giấy đỏ, viết một chữ để người ta treo trong nhà cả năm: Phúc, Lộc, Thọ, An, Tâm. Bây giờ phần lớn viết chữ quốc ngữ bằng chính cây bút lông ấy. Một chữ, một nhát bút và một con triện là cách mở đầu trang rất tĩnh cho năm mới."],
  defaults,
  controls: [
    { k: "text", type: "chips", label: ["Word", "Chữ"], options: [["Phúc", "Phúc"], ["Lộc", "Lộc"], ["Thọ", "Thọ"], ["Tâm", "Tâm"], ["An khang", "An khang"]] },
    { k: "circle", type: "check", label: ["Red paper", "Giấy đỏ"] },
    { k: "size", type: "range", min: 140, max: 300, step: 10, unit: " px", label: ["Paper size", "Cỡ giấy"] },
    { k: "bleed", type: "range", min: 0, max: 3, step: 0.1, unit: " px", label: ["Ink bleed", "Độ loang mực"] },
    { k: "loop", type: "check", label: ["Write again", "Viết lại"] },
  ],
  Demo: ({ v, small }) => (
    <ThuPhap text={str(v.text)} circle={v.circle === true} size={small ? 124 : num(v.size)} bleed={small ? Math.min(0.8, num(v.bleed)) : num(v.bleed)} loop={v.loop === true}
      style={v.circle === true ? undefined : { fontSize: small ? 52 : 110 }} />
  ),
  usage: (v) => code("ThuPhap", "thu-phap", tag("ThuPhap", v, defaults, ["text"])),
  props: [
    ["text", "string", "", "The word to write. One to three syllables suit it best.", "Chữ cần viết. Hợp nhất là một đến ba tiếng."],
    ["circle", "boolean", "true", "Put it on a round sheet of red paper.", "Đặt chữ lên tờ giấy đỏ hình tròn."],
    ["size", "number", "220", "Diameter of the paper in px. Without the paper, the size follows the font size.", "Đường kính tờ giấy, tính bằng px. Không có giấy thì chữ theo cỡ chữ xung quanh."],
    ["ink", "string", "", "Colour of the ink. Black on the paper, the text colour without it.", "Màu mực. Trên giấy đỏ là đen, không có giấy thì theo màu chữ."],
    ["paper", "string", '"#c8201a"', "Colour of the paper.", "Màu giấy."],
    ["seal", "string", '"An"', 'One or two letters in the seal. "" leaves the seal out.', 'Một hai chữ trong con triện. Để "" thì không đóng triện.'],
    ["sealColor", "string", '"#a3140e"', "Colour of the seal.", "Màu con triện."],
    ["bleed", "number", "1.3", "How far the ink spreads into the paper, in px.", "Mực loang ra giấy bao nhiêu, tính bằng px."],
    ["duration", "number", "1300", "Milliseconds the stroke takes.", "Số mili giây cho một nhát bút."],
    ["loop", "boolean", "false", "Write it again once it is done.", "Viết xong thì viết lại."],
  ],
}
export default body
