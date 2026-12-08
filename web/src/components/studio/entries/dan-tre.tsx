import { DanTre } from "@/bits/dan-tre"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { weave: "nong-mot", size: 22, color: "#d8b676" }

const body: Body = {
  origin: ["Winnowing trays, baskets and wall panels are plaited from split bamboo, and the weaves have names. Nong mốt lifts one strip and presses one, nong đôi lifts two and presses two, and mắt cáo crosses three sets of strips to leave six-sided holes. It is a warm ground for a menu, a shop page or anything about the countryside.", "Nong, nia, rổ rá, phên vách đều đan từ nan tre chẻ, và mỗi kiểu đan có tên. Nong mốt là cất một đè một, nong đôi là cất hai đè hai, còn mắt cáo đan ba hướng nan để chừa ra những lỗ sáu cạnh. Một cái nền ấm cho thực đơn, trang bán hàng hay bất cứ thứ gì nói về làng quê."],
  defaults,
  controls: [
    { k: "weave", type: "chips", label: ["Weave", "Kiểu đan"], options: [["nong-mot", "Nong mốt"], ["nong-doi", "Nong đôi"], ["mat-cao", "Mắt cáo"]] },
    { k: "size", type: "range", min: 8, max: 44, step: 1, unit: " px", label: ["Width of a strip", "Bề rộng nan"] },
    { k: "color", type: "color", label: ["Bamboo", "Màu tre"], options: ["#d8b676", "#c9a05a", "#a9b46a", "#8f6a3c"] },
  ],
  Demo: ({ v, small }) => (
    <DanTre weave={v.weave as "nong-mot" | "nong-doi" | "mat-cao"} size={small ? (v.weave === "mat-cao" ? 7 : 12) : num(v.size)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("DanTre", "dan-tre", tag("DanTre", v, defaults, [], ["style={{ minHeight: 360 }}"])),
  props: [
    ["weave", '"nong-mot" | "nong-doi" | "mat-cao"', '"nong-mot"', "One over one, two over two, or the open hexagonal weave.", "Cất một đè một, cất hai đè hai, hoặc đan mắt cáo sáu cạnh."],
    ["size", "number", "22", "Width of one bamboo strip, in px.", "Bề rộng một nan tre, tính bằng px."],
    ["color", "string", '"#d8b676"', "Colour of the bamboo.", "Màu tre."],
    ["ground", "string", '"#2a1c10"', 'What shows between the strips. "transparent" lets the page through.', 'Màu lộ ra giữa các nan. Đặt "transparent" để thấy nền trang.'],
    ["children", "ReactNode", "", "Content laid over the weave.", "Nội dung đặt trên mặt đan."],
  ],
}
export default body
