import { RemHat } from "@/bits/rem-hat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const PALETTES: Record<string, string[]> = {
  go: ["#8a5a33", "#d2b48a", "#a8321f", "#2f5a4d"],
  tre: ["#d2b48a", "#b08d57", "#e6d2a6", "#8f6a3c"],
  do: ["#a8321f", "#d9a441", "#6e1d14", "#e8d3a2"],
  bien: ["#e9e1cf", "#5d8aa8", "#c7b299", "#2f5f7a"],
}

const defaults: Vals = { gap: 15, bead: 8, reach: 70, drop: 0.94, _palette: "go" }

const body: Body = {
  origin: ["A curtain of wooden beads and bamboo tubes hangs in the doorway of many houses and small shops, letting the breeze in and keeping the flies and the sun out. You push through it without a hand, it clicks, and it swings shut behind you.", "Tấm rèm hạt bằng gỗ và ống tre treo ở cửa nhiều nhà và nhiều tiệm nhỏ, để gió lọt vào mà ruồi với nắng thì không. Người ta đi xuyên qua chẳng cần vén tay, hạt kêu lách cách rồi đung đưa khép lại sau lưng."],
  defaults,
  stage: "bg-[#efe4d0] text-[#2a1c12]",
  controls: [
    { k: "gap", type: "range", min: 9, max: 30, step: 1, unit: " px", label: ["Space between strands", "Khoảng cách giữa các dây"] },
    { k: "bead", type: "range", min: 5, max: 14, step: 1, unit: " px", label: ["Bead", "Cỡ hạt"] },
    { k: "reach", type: "range", min: 30, max: 140, step: 5, unit: " px", label: ["How wide the pointer parts it", "Con trỏ rẽ rộng cỡ nào"] },
    { k: "drop", type: "range", min: 0.5, max: 1, step: 0.02, label: ["Length", "Độ dài"] },
    { k: "_palette", type: "chips", label: ["Beads", "Loại hạt"], options: [["go", "Wood and lacquer", "Gỗ và sơn"], ["tre", "Bamboo", "Tre"], ["do", "Red and gold", "Đỏ vàng"], ["bien", "Shell and blue", "Vỏ sò và xanh"]] },
  ],
  Demo: ({ v, small }) => (
    // A doorway: a dark wooden frame, the room behind it lit from a window you cannot see.
    <RemHat
      gap={small ? Math.max(9, num(v.gap) - 3) : num(v.gap)}
      bead={small ? Math.max(5, num(v.bead) - 2) : num(v.bead)}
      reach={small ? 45 : num(v.reach)}
      drop={num(v.drop)}
      colors={PALETTES[str(v._palette)]}
      style={{ width: "100%", maxWidth: small ? 210 : 420, height: small ? 168 : 380, border: `${small ? 6 : 12}px solid #3b2416`, borderBottom: "none", borderRadius: "4px 4px 0 0", background: "radial-gradient(ellipse 80% 70% at 30% 75%, #8a6a46, #3a2618 70%, #24170e)", color: "#f3e6cc" }}
    >
      <div style={{ paddingTop: small ? 70 : 170, textAlign: "center", fontFamily: "Georgia, serif", fontSize: small ? 15 : 26, opacity: 0.85 }}>Mời vào</div>
    </RemHat>
  ),
  usage: (v) => {
    const pal = str(v._palette)
    return code("RemHat", "rem-hat", tag("RemHat", v, defaults, [], [...(pal === "go" ? [] : [`colors={${JSON.stringify(PALETTES[pal])}}`]), "className=\"h-96\""], "<p>Mời vào</p>"))
  },
  props: [
    ["gap", "number", "15", "Distance between strands, in px.", "Khoảng cách giữa hai dây, tính bằng px."],
    ["bead", "number", "8", "Diameter of a round bead, in px. The bamboo tubes are sized from it.", "Đường kính một hạt tròn, tính bằng px. Ống tre to nhỏ theo nó."],
    ["colors", "string[]", "wood, bamboo, red, green", "Colours of the beads. They run in slanted bands across the curtain.", "Màu các hạt. Chúng xếp thành những dải chéo trên tấm rèm."],
    ["reach", "number", "70", "How far from the pointer a strand is pushed aside, in px.", "Dây cách con trỏ bao xa thì bị đẩy dạt ra, tính bằng px."],
    ["drop", "number", "0.94", "How far down the strands hang, as a share of the height.", "Dây buông xuống tới đâu, tính theo phần chiều cao."],
    ["children", "ReactNode", "", "What is behind the curtain.", "Thứ nằm phía sau tấm rèm."],
  ],
}
export default body
