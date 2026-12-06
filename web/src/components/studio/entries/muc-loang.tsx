import { useState } from "react"
import { MucLoang } from "@/bits/muc-loang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { duration: 1600, ink: "#16110d", seed: 1, _from: "c" }
const FROM: Record<string, [number, number]> = { c: [0.5, 0.5], tl: [0.2, 0.25], br: [0.8, 0.75] }

// The demo can drop the ink again, since a reveal only happens once.
function MucLoangDemo({ v, small }: { v: Vals; small?: boolean }) {
  const [run, setRun] = useState(0)
  return (
    <div className="grid justify-items-center gap-2">
      <MucLoang key={`${run}-${str(v._from)}-${num(v.seed)}`} origin={FROM[str(v._from)]} duration={num(v.duration)} ink={str(v.ink)} seed={num(v.seed)}
        style={{ width: small ? 190 : "min(100%, 380px)", padding: small ? "14px 12px" : "30px 26px", background: "#f4ecdb", color: "#2a1f17", borderRadius: 4, textAlign: "center", fontFamily: "Georgia, 'Times New Roman', serif" }}>
        <div style={{ fontSize: small ? 34 : 64, fontWeight: 700, lineHeight: 1, color: "#1d1611" }}>Tâm</div>
        <div style={{ marginTop: small ? 6 : 12, fontSize: small ? 11 : 15, fontStyle: "italic", opacity: 0.8 }}>Nét mực chậm, lòng người thong thả.</div>
      </MucLoang>
      {!small && <button type="button" onClick={() => setRun(run + 1)} className="text-xs underline underline-offset-4 opacity-60 hover:opacity-100">Nhỏ mực lại</button>}
    </div>
  )
}

const body: Body = {
  origin: ["Calligraphy at Tết and old letters were written in ink ground on a stone, with a brush, on paper that drinks it in. A drop that falls on thin paper spreads unevenly along the fibres before it dries, and that slow bleed is what this reveal copies.", "Câu đối ngày Tết hay thư từ ngày trước đều viết bằng mực mài trên nghiên, chấm bút lông, trên thứ giấy hút mực. Một giọt mực rơi xuống giấy mỏng sẽ loang không đều theo thớ giấy rồi mới khô, và hiệu ứng này bắt chước đúng cái loang chậm ấy."],
  defaults,
  controls: [
    { k: "_from", type: "chips", label: ["Where the ink lands", "Mực rơi ở đâu"], options: [["c", "Centre", "Giữa"], ["tl", "Top left", "Góc trên"], ["br", "Bottom right", "Góc dưới"]] },
    { k: "duration", type: "range", min: 800, max: 3200, step: 100, unit: " ms", label: ["Time to spread", "Thời gian loang"] },
    { k: "ink", type: "color", label: ["Ink", "Màu mực"], options: ["#16110d", "#1d2a4a", "#8e1b14", "#3a4a2a"] },
    { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Shape of the blot", "Dáng vết mực"] },
  ],
  Demo: MucLoangDemo,
  stage: "bg-[#e9dfcb] text-[#2a1f17]",
  usage: (v) => code("MucLoang", "muc-loang", tag("MucLoang", v, defaults, [], v._from === "c" ? [] : [`origin={[${FROM[str(v._from)].join(", ")}]}`], "<h2>Tâm</h2>\n<p>Nét mực chậm, lòng người thong thả.</p>")),
  props: [
    ["children", "ReactNode", "", "What the ink reveals.", "Nội dung hiện ra dưới vết mực."],
    ["origin", "[number, number]", "[0.5, 0.5]", "Where the first blot lands, as fractions of the width and height.", "Chỗ giọt mực đầu tiên rơi, tính theo tỉ lệ bề ngang và bề cao."],
    ["duration", "number", "1600", "Milliseconds for the ink to cover everything.", "Số ms để mực loang kín cả khối."],
    ["delay", "number", "0", "Milliseconds to wait before the ink lands.", "Số ms chờ trước khi mực rơi."],
    ["ink", "string", '"#16110d"', 'Colour of the ink. "transparent" reveals without showing ink.', 'Màu mực. Để "transparent" thì chỉ hiện nội dung, không thấy mực.'],
    ["seed", "number", "1", "A different seed gives blots of a different shape.", "Đổi số này là đổi dáng vết mực."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu khi cuộn tới, hay chạy ngay."],
    ["onDone", "() => void", "", "Called when everything is revealed.", "Được gọi khi nội dung đã hiện hết."],
  ],
}
export default body
