import { ThanHong } from "@/bits/than-hong"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 34, sparks: 1, fan: true, color: "#ff6a1a" }

const body: Body = {
  origin: ["Grilled pork for bún chả, dried squid, corn and sweet potato on a winter evening are all cooked over a small charcoal stove on the pavement, and the cook keeps a hand fan going so the coals stay red. The glow sits at the bottom of the block, so a title above it stays readable.", "Chả nướng cho bún chả, mực khô, ngô với khoai nướng tối mùa đông đều chín trên cái bếp than hoa đặt ngay vỉa hè, người nướng tay lúc nào cũng phe phẩy cái quạt cho than đỏ. Ánh lửa nằm ở mép dưới nên tiêu đề đặt phía trên vẫn dễ đọc."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 20, max: 56, step: 2, unit: " px", label: ["Lump size", "Cỡ cục than"] },
    { k: "sparks", type: "range", min: 0, max: 3, step: 0.1, label: ["Sparks", "Tàn lửa"] },
    { k: "fan", type: "check", label: ["Pointer fans the coals", "Rê chuột để quạt"] },
    { k: "color", type: "color", label: ["Glow", "Màu lửa"], options: ["#ff6a1a", "#ff8a1f", "#ff4a2a", "#ffa726"] },
  ],
  Demo: ({ v, small }) => <ThanHong size={small ? 22 : num(v.size)} sparks={num(v.sparks)} fan={!!v.fan} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  stage: "bg-[#140c09] text-[#f5e6d3]",
  fill: true,
  usage: (v) => code("ThanHong", "than-hong", tag("ThanHong", v, defaults, [], ['className="absolute inset-0"'])),
  props: [
    ["color", "string", '"#ff6a1a"', "Colour of the glow and the sparks.", "Màu lửa và tàn lửa."],
    ["background", "string", '"#140c09"', 'Colour behind the coals. Use "transparent" to keep your own.', 'Màu nền sau lớp than. Đặt "transparent" nếu muốn giữ nền của bạn.'],
    ["size", "number", "34", "Size of one lump of charcoal in px.", "Cỡ một cục than, tính bằng px."],
    ["sparks", "number", "1", "How many sparks fly: 0 is none, 1 is a steady fire.", "Lượng tàn lửa: 0 là không có, 1 là lửa đều."],
    ["fan", "boolean", "true", "Let the pointer fan the coals.", "Cho con trỏ quạt than."],
    ["seed", "number", "5", "A different seed piles the coals differently.", "Đổi seed thì than xếp kiểu khác."],
    ["children", "ReactNode", "", "Content shown in front of the fire.", "Nội dung nằm phía trước."],
  ],
}
export default body
