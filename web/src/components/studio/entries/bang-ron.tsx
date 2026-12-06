import { BangRon } from "@/bits/bang-ron"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "CHÀO MỪNG NĂM MỚI 2027", height: 170, wind: 1, sag: 0.5, color: "#d3201c" }

const body: Body = {
  origin: ["Before a holiday, a school opening or a shop's first day, a red banner with yellow capitals goes up across the street, tied by its corners to lamp posts and trees. It never hangs flat: the middle sags and the wind keeps the cloth moving. For a page it is a headline that announces something the way a neighbourhood does.", "Sắp đến ngày lễ, ngày khai giảng hay hôm cửa hàng khai trương là băng rôn đỏ chữ vàng lại giăng ngang đường, bốn góc buộc vào cột đèn, gốc cây. Nó chẳng bao giờ phẳng: giữa thì võng, gió thổi là vải rung liên hồi. Đưa lên trang web, đó là một dòng tít báo tin theo đúng kiểu khu phố vẫn làm."],
  defaults,
  controls: [
    { k: "_text", type: "text", label: ["Slogan", "Khẩu hiệu"] },
    { k: "wind", type: "range", min: 0, max: 2, step: 0.1, label: ["Wind", "Gió"] },
    { k: "sag", type: "range", min: 0, max: 1, step: 0.05, label: ["Sag", "Độ võng"] },
    { k: "height", type: "range", min: 110, max: 260, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "color", type: "color", label: ["Cloth", "Màu vải"], options: ["#d3201c", "#a3161f", "#1552b8", "#0b7a5c"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ width: "100%" }}>
      <BangRon height={small ? 104 : num(v.height)} wind={num(v.wind)} sag={num(v.sag)} color={str(v.color)}>{small ? "CHÀO MỪNG 2027" : str(v._text) || " "}</BangRon>
    </div>
  ),
  usage: (v) => code("BangRon", "bang-ron", tag("BangRon", v, defaults, [], [], str(v._text))),
  props: [
    ["children", "string", "", "The slogan. Banners are lettered in capitals.", "Câu khẩu hiệu. Băng rôn thường viết chữ in hoa."],
    ["height", "number", "170", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["wind", "number", "1", "0 is a still day, 1 a breeze, 2 a gusty one.", "0 là trời lặng, 1 là gió nhẹ, 2 là gió giật."],
    ["sag", "number", "0.5", "How far the middle hangs below the ends, 0 to 1.", "Giữa băng rôn võng xuống bao nhiêu, từ 0 đến 1."],
    ["color", "string", '"#d3201c"', "Colour of the cloth.", "Màu vải."],
    ["ink", "string", '"#ffe24a"', "Colour of the lettering.", "Màu chữ."],
    ["rope", "string", '"currentColor"', "Colour of the strings.", "Màu dây buộc."],
    ["font", "string", '"Arial Black", …', "Font of the lettering.", "Phông chữ."],
  ],
}
export default body
