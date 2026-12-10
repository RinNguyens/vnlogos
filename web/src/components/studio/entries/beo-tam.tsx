import { BeoTam } from "@/bits/beo-tam"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { density: 1, radius: 52, heal: 1, fish: true, color: "#86b83c" }

const body: Body = {
  origin: ["Village ponds are green from bank to bank with bèo tấm, the smallest of the floating plants, once scooped up to feed ducks and pigs. A stick, a duck or a fish opens a dark path through it, and a minute later the path is gone.", "Ao làng xanh kín từ bờ này sang bờ kia vì bèo tấm, loài bèo nhỏ nhất, ngày trước vẫn được vớt về cho vịt cho lợn. Một cây sào, một con vịt hay con cá quẫy là rẽ ra một lối nước đen, và lát sau lối ấy lại liền như cũ."],
  defaults,
  fill: true,
  stage: "text-[#f3f7e4]",
  controls: [
    { k: "density", type: "range", min: 0.3, max: 1.3, step: 0.05, label: ["Cover", "Độ phủ"] },
    { k: "radius", type: "range", min: 20, max: 120, step: 2, unit: " px", label: ["Width of the gap", "Độ rộng lối rẽ"] },
    { k: "heal", type: "range", min: 0.2, max: 4, step: 0.1, label: ["How fast it closes", "Bèo khép lại nhanh cỡ nào"] },
    { k: "fish", type: "check", label: ["A fish when the pointer is away", "Có cá bơi khi con trỏ đi vắng"] },
    { k: "color", type: "color", label: ["Leaves", "Màu bèo"], options: ["#86b83c", "#a4c639", "#5f9e45", "#b9c95a"] },
  ],
  Demo: ({ v, small }) => <BeoTam density={num(v.density)} radius={small ? 30 : num(v.radius)} heal={num(v.heal)} fish={!!v.fish} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("BeoTam", "beo-tam", tag("BeoTam", v, defaults, [], ["className=\"min-h-96\""], "<h1>Ao làng</h1>")),
  props: [
    ["density", "number", "1", "How thickly the pond is covered.", "Bèo phủ dày cỡ nào."],
    ["color", "string", '"#86b83c"', "Colour of the leaves.", "Màu bèo."],
    ["water", "string", '"#0f271f"', "Colour of the water underneath.", "Màu nước bên dưới."],
    ["radius", "number", "52", "How wide a gap the pointer opens, in px.", "Con trỏ rẽ ra lối rộng bao nhiêu, tính bằng px."],
    ["heal", "number", "1", "How fast the leaves drift back.", "Bèo trôi về chỗ cũ nhanh cỡ nào."],
    ["fish", "boolean", "true", "While the pointer is away, a fish swims under the leaves and parts them.", "Khi con trỏ đi vắng, có một con cá bơi bên dưới làm bèo rẽ ra."],
    ["children", "ReactNode", "", "Content shown in front of the pond.", "Nội dung hiện phía trước mặt ao."],
  ],
}
export default body
