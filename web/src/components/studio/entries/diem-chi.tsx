import { useState } from "react"
import { DiemChi } from "@/bits/diem-chi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { duration: 1300, size: 84, ink: "#b3261e", label: "Giữ để điểm chỉ" }

// The demo wipes the print a moment after it is made, so it can be tried again.
function DiemChiDemo({ v, small }: { v: Vals; small?: boolean }) {
  const [done, setDone] = useState(false)
  return (
    <div className="grid justify-items-center gap-1">
      <DiemChi confirmed={done} onConfirm={() => setDone(true)} duration={num(v.duration)} size={small ? 62 : num(v.size)} ink={str(v.ink)} label={str(v.label)} style={small ? { fontSize: 13 } : undefined} />
      {!small && <button type="button" onClick={() => setDone(false)} className="text-xs underline underline-offset-4 opacity-60 hover:opacity-100" style={{ visibility: done ? "visible" : "hidden" }}>Làm lại</button>}
    </div>
  )
}

const body: Body = {
  origin: ["Where a signature is not enough, or the person cannot sign, Vietnamese paperwork takes a fingerprint: the index finger rolled on a red ink pad and pressed onto the page, at the notary, on a will, on a land sale. Holding to confirm borrows that weight for actions that should not happen by accident.", "Chỗ nào chữ ký chưa đủ, hoặc người ta không ký được, giấy tờ ở Việt Nam dùng điểm chỉ: lăn ngón trỏ vào hộp mực đỏ rồi ấn lên giấy, ở phòng công chứng, trên di chúc, trên giấy bán đất. Nhấn giữ để xác nhận mượn cái sức nặng ấy cho những thao tác không nên lỡ tay."],
  defaults,
  controls: [
    { k: "duration", type: "range", min: 600, max: 3000, step: 100, unit: " ms", label: ["Hold time", "Thời gian giữ"] },
    { k: "size", type: "range", min: 56, max: 140, step: 4, unit: " px", label: ["Size", "Cỡ"] },
    { k: "ink", type: "color", label: ["Ink", "Màu mực"], options: ["#b3261e", "#d1422f", "#1f3a8a", "#2b2622"] },
    { k: "label", type: "text", label: ["Caption", "Dòng nhắc"] },
  ],
  Demo: DiemChiDemo,
  usage: (v) => code("DiemChi", "diem-chi", tag("DiemChi", v, defaults, [], ["onConfirm={() => deleteAccount()}"])),
  props: [
    ["onConfirm", "() => void", "", "Called once, when the print is complete.", "Được gọi một lần, khi dấu vân tay đã đủ."],
    ["confirmed", "boolean", "", "Controlled state. Leave it out and the print keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì component tự nhớ."],
    ["duration", "number", "1300", "How long to hold, in ms.", "Phải giữ bao lâu, tính bằng ms."],
    ["size", "number", "84", "Width of the print in px.", "Bề ngang dấu vân tay, tính bằng px."],
    ["ink", "string", '"#b3261e"', "Colour of the ink.", "Màu mực."],
    ["label", "string", '"Giữ để điểm chỉ"', "The caption while waiting.", "Dòng nhắc lúc chưa điểm chỉ."],
    ["doneLabel", "string", '"Đã điểm chỉ"', "The caption once the print is made.", "Dòng chữ sau khi đã điểm chỉ."],
    ["disabled", "boolean", "false", "No pressing.", "Khoá, không nhấn được."],
  ],
}
export default body
