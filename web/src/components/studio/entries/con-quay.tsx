import { ConQuay } from "@/bits/con-quay"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 120, period: 4.6, lean: 24, color: "#b4602f", whip: true }

const body: Body = {
  origin: ["Con quay, called bông vụ in the south, is a top turned from wood with an iron nail for a tip, set spinning with a cord. Everyone who has played knows the moment it starts to stagger and has to be saved. That moment, repeated, is a loader with some suspense in it.", "Con quay, miền Nam gọi là bông vụ, tiện bằng gỗ, mũi đóng đinh sắt, quấn dây rồi giật cho quay. Ai từng chơi cũng nhớ lúc nó bắt đầu lảo đảo và phải cứu kịp. Lặp lại khoảnh khắc ấy, ta có một biểu tượng đang tải có chút hồi hộp."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 60, max: 200, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "period", type: "range", min: 2, max: 8, step: 0.2, unit: " s", label: ["Time between whips", "Bao lâu quất một lần"] },
    { k: "lean", type: "range", min: 6, max: 34, step: 1, unit: "°", label: ["Widest wobble", "Độ nghiêng lớn nhất"] },
    { k: "color", type: "color", label: ["Wood", "Màu gỗ"], options: ["#b4602f", "#8a4a2a", "#d19a55", "#c8201a"] },
    { k: "whip", type: "check", label: ["Show the cord", "Hiện sợi dây"] },
  ],
  Demo: ({ v, small }) => <ConQuay size={small ? 96 : num(v.size)} period={num(v.period)} lean={num(v.lean)} color={str(v.color)} whip={v.whip === true} />,
  usage: (v) => code("ConQuay", "con-quay", tag("ConQuay", v, defaults, [])),
  props: [
    ["size", "number", "120", "Width in px. It is a little less tall than wide.", "Bề ngang tính bằng px. Chiều cao nhỏ hơn một chút."],
    ["color", "string", '"#b4602f"', "Colour of the wood.", "Màu gỗ."],
    ["band", "string", '"#f2c462"', "Colour of the painted rings.", "Màu các vòng sơn."],
    ["period", "number", "4.6", "Seconds from one whip to the next.", "Số giây giữa hai lần quất."],
    ["lean", "number", "24", "How far it leans, in degrees, just before the whip.", "Độ nghiêng, tính bằng độ, ngay trước khi được quất."],
    ["whip", "boolean", "true", "Draw the cord that whips it.", "Vẽ sợi dây quất."],
    ["label", "string", '"Đang tải"', "What a screen reader says while it spins.", "Câu trình đọc màn hình đọc khi con quay đang quay."],
  ],
}
export default body
