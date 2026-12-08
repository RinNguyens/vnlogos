import { DomDom } from "@/bits/dom-dom"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 40, sync: 1, speed: 1, color: "#d8f56a" }

const body: Body = {
  origin: ["Along the canals of the Mekong delta, fireflies gather at night on the bần trees by the water, and a whole tree of them can blink together. Nobody leads: each one only shifts its own timing a little when it sees a flash. Here the same rule runs on a page, so the swarm starts scattered and ends in step.", "Dọc các con rạch miền Tây, ban đêm đom đóm đậu kín những cây bần ven sông, và có khi cả cây chớp tắt cùng một lúc. Không con nào cầm trịch: mỗi con chỉ chỉnh nhịp của mình một chút khi thấy con khác loé sáng. Ở đây cũng đúng luật ấy, nên lúc đầu đàn đóm chớp lộn xộn, một lát sau thì đều tăm tắp."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 10, max: 120, step: 5, label: ["Fireflies", "Số đom đóm"] },
    { k: "sync", type: "range", min: 0, max: 3, step: 0.25, label: ["Pull towards one beat", "Độ bắt nhịp"] },
    { k: "speed", type: "range", min: 0.5, max: 2, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "color", type: "color", label: ["Colour of the light", "Màu sáng"], options: ["#d8f56a", "#f6e27a", "#9cf0c2", "#ffd08a"] },
  ],
  Demo: ({ v, small }) => (
    <DomDom count={small ? Math.min(22, num(v.count)) : num(v.count)} sync={num(v.sync)} speed={num(v.speed)} color={str(v.color)} size={small ? 0.8 : 1} style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "bg-[#07100c] text-[#e8dcc6]",
  fill: true,
  usage: (v) => code("DomDom", "dom-dom", tag("DomDom", v, defaults, [], ['className="h-96 bg-[#07100c]"'])),
  props: [
    ["count", "number", "40", "How many fireflies.", "Số đom đóm."],
    ["color", "string", '"#d8f56a"', "Colour of the light.", "Màu của đốm sáng."],
    ["sync", "number", "1", "How strongly one flash pulls the others towards it. 0 and they never agree; 1 takes about half a minute.", "Một lần chớp kéo những con khác theo mạnh đến đâu. 0 thì không bao giờ đều; 1 thì chừng nửa phút là đều."],
    ["speed", "number", "1", "Speed of flight and of blinking.", "Tốc độ bay và chớp."],
    ["size", "number", "1", "Size of the lights.", "Độ to của đốm sáng."],
    ["seed", "number", "5", "A different seed starts the swarm differently.", "Đổi số này là đổi cách cả đàn bắt đầu."],
    ["children", "ReactNode", "", "Content shown in front of the fireflies.", "Nội dung nằm phía trước."],
  ],
}
export default body
