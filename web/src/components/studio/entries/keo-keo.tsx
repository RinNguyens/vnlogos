import { KeoKeo } from "@/bits/keo-keo"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { stretch: 1.2, give: 140, bounce: 3 }

const body: Body = {
  origin: ["Kẹo kéo is a taffy of sugar and peanuts. The seller carries it as one pale block and pulls a length off for each buyer, and the candy thins as it goes. Dragging an element that behaves the same way is a small pleasure for a button or a sticker.", "Kẹo kéo làm từ đường và đậu phộng. Người bán mang theo cả một khối kẹo trắng ngà, ai mua thì kéo ra một đoạn, càng kéo kẹo càng thon lại. Một cái nút hay một nhãn dán mà kéo ra được như thế thì bấm vào cũng thấy vui tay."],
  defaults,
  controls: [
    { k: "stretch", type: "range", min: 0.3, max: 3, step: 0.1, label: ["How far it stretches", "Kéo dài được bao nhiêu"] },
    { k: "give", type: "range", min: 40, max: 320, step: 10, unit: " px", label: ["Softness", "Độ mềm"] },
    { k: "bounce", type: "range", min: 1, max: 6, step: 1, label: ["Wobbles on release", "Số lần rung khi thả"] },
  ],
  Demo: ({ v, small }) => (
    <KeoKeo stretch={num(v.stretch)} give={num(v.give)} bounce={num(v.bounce)}>
      <span style={{ display: "block", padding: small ? "9px 18px" : "14px 30px", borderRadius: 999, background: "linear-gradient(#fbf1d8, #ecd7a8)", color: "#5a3a16", fontWeight: 700, fontSize: small ? 13 : 17, boxShadow: "inset 0 -3px 0 rgb(120 80 20 / .18), 0 6px 14px -8px rgb(0 0 0 / .5)" }}>Kẹo kéo đây!</span>
    </KeoKeo>
  ),
  usage: (v) => code("KeoKeo", "keo-keo", tag("KeoKeo", v, defaults, [], [], "<button>Kẹo kéo đây!</button>")),
  props: [
    ["children", "ReactNode", "", "What gets pulled: a button, a word, a picture.", "Thứ được kéo: một cái nút, một chữ, một tấm hình."],
    ["stretch", "number", "1.2", "The most it can lengthen, as a share of its own size.", "Mức dài thêm tối đa, tính theo kích thước của chính nó."],
    ["give", "number", "140", "Pixels of pull that bring it half way there. Lower is softer.", "Kéo bao nhiêu px thì dãn được một nửa. Số nhỏ thì kẹo mềm."],
    ["bounce", "number", "3", "How many times it wobbles on the way back.", "Số lần rung khi co về."],
    ["disabled", "boolean", "false", "Turn the effect off.", "Tắt hiệu ứng."],
    ["onRelease", "(stretched: number) => void", "", "Called when it is let go, with how far it was stretched (1 is not at all).", "Được gọi khi thả tay, kèm mức đã kéo dãn (1 là chưa kéo)."],
  ],
}
export default body
