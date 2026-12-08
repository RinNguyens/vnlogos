import { ThuyBa } from "@/bits/thuy-ba"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 56, tiers: 7, tide: 6, crests: true, ground: "#16335a" }

const body: Body = {
  origin: ["Thủy ba, literally water and waves, is the band embroidered along the hem of court robes: layers of arcs in several colours with crests breaking above them. It belongs at the bottom edge of something, so here it stands on the foot of its box and leaves the cloth above it clear for your content.", "Thủy ba là dải sóng nước thêu ở gấu áo triều phục: nhiều lớp vòng cung đủ màu chồng lên nhau, phía trên là ngọn sóng vỗ. Hoa văn này vốn nằm ở mép dưới, nên ở đây nó đứng sát chân khung và để trống phần vải phía trên cho nội dung của bạn."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 32, max: 96, step: 4, unit: " px", label: ["Width of a scale", "Bề ngang một vảy sóng"] },
    { k: "tiers", type: "range", min: 3, max: 14, label: ["Tiers", "Số lớp sóng"] },
    { k: "tide", type: "range", min: 0, max: 12, unit: " s", label: ["Seconds per swell", "Số giây một nhịp sóng"] },
    { k: "crests", type: "check", label: ["Crests on top", "Ngọn sóng phía trên"] },
    { k: "ground", type: "color", label: ["Cloth", "Màu vải"], options: ["#16335a", "#5a1420", "#1d3b2f", "#2a1a40"] },
  ],
  fill: true,
  Demo: ({ v, small }) => <ThuyBa size={small ? 30 : num(v.size)} tiers={small ? Math.min(6, num(v.tiers)) : num(v.tiers)} tide={num(v.tide)} crests={v.crests as boolean} ground={str(v.ground)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("ThuyBa", "thuy-ba", tag("ThuyBa", v, defaults, [], ['className="min-h-96"'], "<h1>Sơn hà xã tắc</h1>")),
  props: [
    ["size", "number", "56", "Width of one scale in px.", "Bề ngang một vảy sóng, tính bằng px."],
    ["tiers", "number", "7", "How many tiers of scales stand on the bottom edge.", "Số lớp sóng xếp từ mép dưới lên."],
    ["colors", "string[]", '["#f1e6c8", "#2f7f8f", "#e3b341", "#c2412d"]', "The bands of one scale, from the rim to the centre. The first is also the colour of the crests.", "Các dải màu của một vảy, từ viền vào tâm. Màu đầu tiên cũng là màu ngọn sóng."],
    ["ground", "string", '"#16335a"', "The cloth behind the waves, and the fine line between bands.", "Màu vải nền, cũng là đường chỉ mảnh giữa các dải màu."],
    ["crests", "boolean", "true", "Draw the curling crests above the top tier.", "Vẽ ngọn sóng cuộn trên lớp cao nhất."],
    ["tide", "number", "6", "Seconds for one swell. 0 keeps the water still.", "Số giây một nhịp sóng. 0 là nước lặng."],
    ["children", "ReactNode", "", "Content laid over the cloth.", "Nội dung đặt trên nền."],
  ],
}
export default body
