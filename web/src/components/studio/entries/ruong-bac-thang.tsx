import { RuongBacThang } from "@/bits/ruong-bac-thang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { season: "nuoc", steps: 14, speed: 1, seed: 4 }

const body: Body = {
  origin: ["In the northern mountains, rice is grown on narrow steps cut along the contour of the hill. Around May and June the terraces are flooded for planting and the whole slope turns into mirrors; in September and October it turns gold. The bands make a calm ground for a heading.", "Ở vùng núi phía Bắc, người ta xẻ sườn đồi thành từng bậc hẹp theo đường đồng mức để cấy lúa. Khoảng tháng năm, tháng sáu là mùa nước đổ, cả sườn đồi loang loáng như gương; sang tháng chín, tháng mười thì lúa chín vàng. Những dải ruộng ấy làm nền cho một dòng tiêu đề rất êm."],
  defaults,
  controls: [
    { k: "season", type: "chips", label: ["Season", "Mùa"], options: [["nuoc", "Water", "Mùa nước đổ"], ["lua", "Harvest", "Mùa lúa chín"]] },
    { k: "steps", type: "range", min: 8, max: 22, step: 1, label: ["Terraces", "Số bậc"] },
    { k: "speed", type: "range", min: 0, max: 3, step: 0.25, label: ["Speed of the light", "Tốc độ ánh sáng"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Hillside", "Dáng đồi"] },
  ],
  Demo: ({ v, small }) => (
    <RuongBacThang season={str(v.season) as "nuoc" | "lua"} steps={small ? Math.min(10, num(v.steps)) : num(v.steps)} speed={num(v.speed)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("RuongBacThang", "ruong-bac-thang", tag("RuongBacThang", v, defaults, [], ['className="h-96"'])),
  props: [
    ["season", '"nuoc" | "lua"', '"nuoc"', "Flooded paddies that mirror the sky, or ripe rice.", "Mùa nước đổ soi bóng trời, hoặc mùa lúa chín."],
    ["steps", "number", "14", "How many terraces from the top of the hill to the foot.", "Số bậc ruộng từ đỉnh đồi xuống chân đồi."],
    ["speed", "number", "1", "How fast the light moves over the fields. 0 holds it still.", "Ánh sáng lướt trên ruộng nhanh hay chậm. 0 là đứng yên."],
    ["seed", "number", "4", "A different seed folds the hillside differently.", "Đổi số này là đổi dáng sườn đồi."],
    ["children", "ReactNode", "", "Content shown in front of the fields.", "Nội dung nằm phía trước."],
  ],
}
export default body
