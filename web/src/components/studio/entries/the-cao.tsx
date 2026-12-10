import { useState } from "react"
import { TheCao } from "@/bits/the-cao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "CÀO NHẸ", brush: 14, threshold: 0.55, color: "#b9bcc3", _value: "50000" }

// A card colour for each value, so the demo reads as a stack of different cards.
const FACE: Record<string, string> = { "10000": "#3f7d4e", "20000": "#2f6c8f", "50000": "#b2342a", "100000": "#7a3e8f", "200000": "#b87a1e", "500000": "#1f2b44" }
const money = (n: string) => `${Number(n).toLocaleString("vi-VN")}đ`

// A top-up card with no telco on it: the value, the code under the silver, a serial number.
function Card({ v, small }: { v: Vals; small?: boolean }) {
  const [round, setRound] = useState(0)
  const [open, setOpen] = useState(false)
  const w = small ? 200 : 320
  const face = FACE[str(v._value)] ?? "#b2342a"
  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ width: w, aspectRatio: "1.586", borderRadius: w * 0.05, padding: w * 0.055, color: "#fff", background: `radial-gradient(120% 90% at 90% 0%, color-mix(in srgb, ${face} 60%, #fff 14%), ${face} 55%, color-mix(in srgb, ${face} 70%, #000))`, boxShadow: "0 14px 30px -14px rgb(0 0 0 / .6)", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "system-ui, sans-serif" }}>
        <div className="flex items-start justify-between">
          <div style={{ fontSize: w * 0.036, fontWeight: 700, letterSpacing: ".12em", opacity: 0.85 }}>THẺ NẠP<br />ĐIỆN THOẠI</div>
          <div style={{ fontSize: w * 0.085, fontWeight: 800, letterSpacing: "-.02em" }}>{money(str(v._value))}</div>
        </div>
        <div>
          <div style={{ fontSize: w * 0.032, opacity: 0.8, marginBottom: w * 0.015 }}>Mã số nạp tiền</div>
          <TheCao key={round} label={str(v.label)} brush={small ? Math.round(num(v.brush) * 0.75) : num(v.brush)} threshold={num(v.threshold)} color={str(v.color)} onReveal={() => setOpen(true)} style={{ display: "block" }}>
            <div style={{ padding: `${w * 0.022}px ${w * 0.04}px`, background: "#fbf8ef", color: "#1b1b1b", fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 700, fontSize: w * 0.062, letterSpacing: ".08em", textAlign: "center" }}>4187 2093 5561 08</div>
          </TheCao>
        </div>
        <div className="flex justify-between" style={{ fontSize: w * 0.03, opacity: 0.8 }}>
          <span>Seri 1000 2738 1445</span><span>HSD 31/12/2029</span>
        </div>
      </div>
      {!small && (
        <button type="button" onClick={() => { setRound(round + 1); setOpen(false) }} className="rounded-full border border-current/25 px-4 py-1.5 text-sm opacity-80 hover:opacity-100">
          {open ? "Đã lộ mã. Cào thẻ khác" : "Thay thẻ mới"}
        </button>
      )}
    </div>
  )
}

const body: Body = {
  origin: ["For years every phone in Vietnam was topped up with a scratch card bought from the shop on the corner: scratch the silver strip with a coin or a fingernail, then key in the code. The same silver panel turns up on lottery tickets and in-store prizes, so the gesture needs no explaining.", "Suốt nhiều năm, điện thoại ở Việt Nam được nạp tiền bằng thẻ cào mua ở tiệm đầu ngõ: lấy đồng xu hay móng tay cào lớp bạc rồi bấm mã. Lớp bạc ấy còn có trên vé số cào và phiếu trúng thưởng, nên chẳng ai cần giải thích cách dùng."],
  defaults,
  controls: [
    { k: "_value", type: "chips", label: ["Card value", "Mệnh giá"], options: [["10000", "10k"], ["20000", "20k"], ["50000", "50k"], ["100000", "100k"], ["200000", "200k"], ["500000", "500k"]] },
    { k: "label", type: "chips", label: ["Words on the silver", "Chữ trên lớp bạc"], options: [["CÀO NHẸ", "CÀO NHẸ"], ["CÀO TẠI ĐÂY", "CÀO TẠI ĐÂY"], ["MAY MẮN", "MAY MẮN"]] },
    { k: "brush", type: "range", min: 6, max: 26, step: 2, unit: " px", label: ["Scratch size", "Cỡ vết cào"] },
    { k: "threshold", type: "range", min: 0.3, max: 0.9, step: 0.05, label: ["Scratch before it falls away", "Cào bao nhiêu thì bong hết"] },
    { k: "color", type: "color", label: ["Silver", "Màu lớp bạc"], options: ["#b9bcc3", "#c9a95a", "#9a9ea6", "#c2a08a"] },
  ],
  Demo: ({ v, small }) => <Card v={v} small={small} />,
  usage: (v) => code("TheCao", "the-cao", tag("TheCao", v, defaults, [], ["onReveal={() => setShown(true)}"], "<code>4187 2093 5561 08</code>")),
  props: [
    ["children", "ReactNode", "", "What is under the silver: a code, a prize, a message.", "Thứ nằm dưới lớp bạc: mã thẻ, giải thưởng, lời nhắn."],
    ["onReveal", "() => void", "", "Called once, when enough is scratched off and the rest falls away.", "Được gọi một lần, khi đã cào đủ và phần còn lại bong ra."],
    ["threshold", "number", "0.55", "Share of the panel to scratch off before the rest goes, from 0 to 1.", "Phải cào bao nhiêu phần lớp bạc thì phần còn lại tự bong, từ 0 tới 1."],
    ["brush", "number", "14", "Radius of the scratch in px.", "Bán kính vết cào, tính bằng px."],
    ["color", "string", '"#b9bcc3"', "Colour of the silver.", "Màu lớp bạc."],
    ["label", "string", '"CÀO NHẸ"', "Words printed over the silver. Empty for none.", "Chữ in trên lớp bạc. Để trống nếu không cần."],
    ["radius", "number", "6", "Corner radius of the panel in px.", "Độ bo góc của ô cào, tính bằng px."],
    ["ariaLabel", "string", '"Cào lớp bạc để xem"', "What a screen reader says for the panel. Enter or Space scratches it all off.", "Câu trình đọc màn hình đọc cho ô cào. Bấm Enter hoặc Space là cào hết."],
  ],
}
export default body
