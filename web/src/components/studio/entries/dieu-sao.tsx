import { DieuSao } from "@/bits/dieu-sao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 72, ribbons: 2, lag: 1, anchor: "left", color: "#d6402c" }

const body: Body = {
  origin: ["In the Red River delta, summer afternoons after the harvest are for flying kites from the dykes. The diều sáo is a wide boat-shaped wing that carries a set of bamboo flutes, so it hums as it flies. The old ones have no tail; the ribbons here are the modern habit and can be switched off.", "Ở đồng bằng Bắc Bộ, chiều hè sau vụ gặt là lúc ra đê thả diều. Diều sáo có cánh rộng hình con thuyền, mang trên lưng một bộ sáo trúc nên vừa bay vừa vi vu. Diều cổ không có đuôi; mấy dải đuôi ở đây là kiểu diều bây giờ, muốn bỏ thì bỏ được."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 40, max: 120, step: 4, unit: " px", label: ["Wingspan", "Sải cánh"] },
    { k: "ribbons", type: "range", min: 0, max: 4, step: 1, label: ["Ribbons", "Số dải đuôi"] },
    { k: "lag", type: "range", min: 0.5, max: 3, step: 0.1, label: ["Lag", "Độ trễ"] },
    { k: "anchor", type: "chips", label: ["String held at", "Dây cầm ở"], options: [["left", "Left", "Góc trái"], ["right", "Right", "Góc phải"]] },
    { k: "color", type: "color", label: ["Colour of the wing", "Màu cánh"], options: ["#d6402c", "#1f6f8b", "#e9a23b", "#3d7a4a"] },
  ],
  Demo: ({ v, small }) => (
    <DieuSao size={small ? 44 : num(v.size)} ribbons={num(v.ribbons)} tail={small ? 56 : 110} lag={num(v.lag)} anchor={str(v.anchor) as "left" | "right"} color={str(v.color)} height="auto" style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "bg-[#cfe4ee] text-[#33454f]",
  fill: true,
  usage: (v) => code("DieuSao", "dieu-sao", tag("DieuSao", v, defaults, [], ["height={360}"])),
  props: [
    ["size", "number", "72", "Wingspan of the kite in px.", "Sải cánh diều, tính bằng px."],
    ["color", "string", '"#d6402c"', "Colour of the wing.", "Màu cánh diều."],
    ["accent", "string", '"#f2c462"', "Colour of the band on the wing and of every other ribbon.", "Màu dải giữa cánh và của các dải đuôi xen kẽ."],
    ["ribbons", "number", "2", "How many ribbons trail from the wing. A traditional flute kite has none.", "Số dải đuôi. Diều sáo cổ truyền không có đuôi, để 0."],
    ["tail", "number", "110", "Length of the ribbons in px.", "Chiều dài dải đuôi, tính bằng px."],
    ["anchor", '"left" | "right"', '"left"', "The corner the string is held at.", "Góc dưới nơi cầm dây."],
    ["lag", "number", "1", "How far behind the pointer it flies. Higher is slower.", "Diều chậm hơn con trỏ bao nhiêu. Số càng lớn càng trễ."],
    ["height", "number | string", "320", 'Height of the sky. "auto" lets the children decide.', 'Chiều cao khoảng trời. Để "auto" thì theo nội dung bên trong.'],
    ["children", "ReactNode", "", "Content under the kite.", "Nội dung nằm dưới cánh diều."],
  ],
}
export default body
