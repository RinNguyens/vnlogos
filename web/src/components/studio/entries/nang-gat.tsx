import { NangGat } from "@/bits/nang-gat"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { strength: 6, from: 0.3, speed: 1, ripple: 16 }

const body: Body = {
  origin: ["At noon in the dry season the asphalt gets hot enough that the air just above it bends the light, and the far end of the road swims. Anyone who has waited at a red light at midday knows the look.", "Trưa mùa nắng, mặt đường nhựa nóng tới mức lớp không khí sát mặt đường làm cong cả ánh sáng, cuối con đường nhìn như đang dập dềnh. Ai từng đứng chờ đèn đỏ giữa trưa đều quen cảnh ấy."],
  defaults,
  controls: [
    { k: "strength", type: "range", min: 0, max: 16, step: 0.5, unit: " px", label: ["How far it wavers", "Độ chao"] },
    { k: "from", type: "range", min: 0, max: 0.9, step: 0.05, label: ["Where it starts", "Bắt đầu chao từ đâu"] },
    { k: "speed", type: "range", min: 0.2, max: 3, step: 0.1, label: ["How fast the air rises", "Hơi nóng bốc nhanh cỡ nào"] },
    { k: "ripple", type: "range", min: 6, max: 40, step: 1, unit: " px", label: ["Size of the ripples", "Cỡ gợn sóng"] },
  ],
  Demo: ({ v, small }) => {
    const H = small ? 150 : 300
    return (
      <NangGat strength={num(v.strength)} from={num(v.from)} speed={num(v.speed)} ripple={num(v.ripple)} style={{ width: small ? 230 : 500, maxWidth: "100%", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ height: H, position: "relative", background: "linear-gradient(#f7dc98, #efb35a 55%, #4a4440 55%, #2f2b28)" }}>
          <div style={{ position: "absolute", left: "6%", top: H * 0.08, fontSize: H * 0.26, fontWeight: 800, letterSpacing: "-.03em", color: "#7a2e12" }}>38°C</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.68, height: Math.max(3, H * 0.02), background: `repeating-linear-gradient(90deg, #f3eee2 0 ${H * 0.13}px, transparent ${H * 0.13}px ${H * 0.26}px)` }} />
          <div style={{ position: "absolute", left: "6%", bottom: H * 0.1, fontSize: H * 0.07, color: "#f3eee2" }}>Trưa hè, mặt đường nhựa bốc hơi</div>
        </div>
      </NangGat>
    )
  },
  usage: (v) => code("NangGat", "nang-gat", tag("NangGat", v, defaults, [], [], "<img src=\"/duong.jpg\" alt=\"Con đường giữa trưa\" />")),
  props: [
    ["children", "ReactNode", "", "What shimmers. It stays sharp and readable for screen readers and search.", "Thứ bị chao. Với trình đọc màn hình và công cụ tìm kiếm, nó vẫn nguyên vẹn."],
    ["strength", "number", "6", "How far the picture wavers at the bottom edge, in px.", "Ở mép dưới, hình chao xa bao nhiêu px."],
    ["from", "number", "0.3", "Where the shimmer begins, as a share of the height from the top.", "Bắt đầu chao từ đâu, tính theo phần chiều cao kể từ mép trên."],
    ["speed", "number", "1", "How fast the hot air rises.", "Hơi nóng bốc lên nhanh cỡ nào."],
    ["ripple", "number", "16", "Height of one ripple in px. Bigger is lazier.", "Chiều cao một gợn sóng, tính bằng px. Càng lớn càng lững lờ."],
    ["glare", "string", '"rgb(255 220 160 / .16)"', "A faint glare over the lower part, as the road throws back the sun. Empty for none.", "Một lớp chói nhẹ ở phần dưới, như mặt đường hắt nắng lên. Để trống nếu không cần."],
  ],
}
export default body
