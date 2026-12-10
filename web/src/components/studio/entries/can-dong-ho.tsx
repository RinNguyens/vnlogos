import { CanDongHo } from "@/bits/can-dong-ho"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 2.35, max: 5, size: 200, color: "#2f7f6d", readout: true }

const body: Body = {
  origin: ["Every stall in a Vietnamese market has one: a spring scale with a round face and a steel pan on top. The seller drops the fish on, the needle jumps past the weight and comes back, and both sides read it together. A number shown this way is trusted because everyone has watched that needle.", "Sạp nào ngoài chợ cũng có một cái: cân lò xo mặt tròn, bên trên là cái đĩa inox. Người bán đặt con cá lên, kim vọt quá số cân rồi quay lại, người mua người bán cùng nhìn. Con số hiện ra kiểu này dễ tin, vì ai cũng từng dõi theo cây kim đó."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 5, step: 0.05, unit: " kg", label: ["Weight", "Số cân"] },
    { k: "size", type: "range", min: 140, max: 280, step: 10, unit: " px", label: ["Size", "Cỡ"] },
    { k: "readout", type: "check", label: ["Print the value", "In số dưới kim"] },
    { k: "color", type: "color", label: ["Housing", "Màu vỏ cân"], options: ["#2f7f6d", "#2f6fae", "#c8201a", "#3b3b40"] },
  ],
  Demo: ({ v, small }) => <CanDongHo value={num(v.value)} max={num(v.max)} size={small ? 132 : num(v.size)} color={str(v.color)} readout={!!v.readout} />,
  usage: (v) => code("CanDongHo", "can-dong-ho", tag("CanDongHo", v, defaults, ["value"])),
  props: [
    ["value", "number", "", "What is on the pan.", "Số cân đang đặt trên đĩa."],
    ["max", "number", "5", "One full turn of the dial.", "Kim quay hết một vòng là bao nhiêu."],
    ["unit", "string", '"kg"', "The unit printed on the face.", "Đơn vị in trên mặt cân."],
    ["size", "number", "200", "Width in px. The scale is a little taller than it is wide.", "Bề ngang tính bằng px. Cân cao hơn bề ngang một chút."],
    ["color", "string", '"#2f7f6d"', "Colour of the housing.", "Màu vỏ cân."],
    ["face", "string", '"#fbf7ea"', "Colour of the dial face.", "Màu mặt số."],
    ["needle", "string", '"#d3271f"', "Colour of the needle.", "Màu kim."],
    ["readout", "boolean", "true", "Print the value under the needle.", "In con số dưới kim."],
    ["ariaLabel", "string", "", "What a screen reader says. Defaults to the value and the unit.", "Câu trình đọc màn hình đọc. Mặc định là số cân kèm đơn vị."],
  ],
}
export default body
