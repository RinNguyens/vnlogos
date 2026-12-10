import { useState } from "react"
import { TheuTay, type TheuTayStitch } from "@/bits/theu-tay"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { stitch: "running", color: "#c23a52", size: 4, hoop: true }

function TheuTayDemo({ v, small }: { v: Vals; small?: boolean }) {
  // The catalogue card keeps sewing; the big stage sews once and offers to start over.
  const [run, setRun] = useState(0)
  return (
    <div className="grid justify-items-center gap-2">
      <TheuTay key={`${run}-${str(v.stitch)}`} stitch={str(v.stitch) as TheuTayStitch} color={str(v.color)} size={num(v.size)} hoop={v.hoop === true} width={small ? 150 : 300} loop={small} />
      {!small && <button type="button" onClick={() => setRun(run + 1)} className="text-xs underline underline-offset-4 opacity-60 hover:opacity-100">Thêu lại</button>}
    </div>
  )
}

const body: Body = {
  origin: ["Hand embroidery is an old craft in the villages around Hà Nội, Quất Động the best known among them, and embroidered lotus, cranes and bamboo still hang in homes and shops across the country. A design that appears one stitch at a time is a patient way to bring a mark or an icon onto the page.", "Thêu tay là nghề lâu đời ở các làng quanh Hà Nội, nổi tiếng nhất là Quất Động, và tranh thêu hoa sen, chim hạc, khóm tre vẫn treo trong nhà, trong tiệm khắp nơi. Cho một hình hiện ra từng mũi kim là cách đưa logo hay biểu tượng lên trang một cách chậm rãi, kỹ lưỡng."],
  defaults,
  controls: [
    { k: "stitch", type: "chips", label: ["Stitch", "Mũi thêu"], options: [["running", "Running", "Mũi chạy"], ["cross", "Cross", "Chữ thập"], ["satin", "Satin", "Sa tanh"]] },
    { k: "color", type: "color", label: ["Thread", "Màu chỉ"], options: ["#c23a52", "#1f4e8c", "#2f6b3a", "#b8862b"] },
    { k: "size", type: "range", min: 2.5, max: 6, step: 0.5, label: ["Stitch length", "Độ dài mũi"] },
    { k: "hoop", type: "check", label: ["Linen in a hoop", "Vải căng trong khung"] },
  ],
  Demo: TheuTayDemo,
  stage: "bg-[#2a211b] text-[#efe6d3]",
  usage: (v) => code("TheuTay", "theu-tay", tag("TheuTay", v, defaults, [])),
  props: [
    ["d", "string", "THEU_TAY_LOTUS", "The design, as SVG path data. Several shapes in one path are sewn one after another.", "Hình cần thêu, viết bằng dữ liệu path của SVG. Nhiều hình trong một path thì thêu lần lượt từng hình."],
    ["viewBox", "string", '"0 0 120 100"', "The coordinate box of the path.", "Khung toạ độ của path."],
    ["stitch", '"running" | "cross" | "satin"', '"running"', "Which stitch to sew with.", "Kiểu mũi thêu."],
    ["size", "number", "viewBox width / 30", "Length of one stitch in viewBox units. For satin, the width of the band.", "Độ dài một mũi, tính theo đơn vị của viewBox. Với mũi sa tanh là bề rộng dải chỉ."],
    ["color", "string", '"#c23a52"', "Colour of the thread.", "Màu chỉ."],
    ["duration", "number", "6000 or 8000", "Milliseconds for the whole design. Defaults to a pace that suits the stitch.", "Số ms để thêu xong cả hình. Mặc định theo nhịp hợp với từng kiểu mũi."],
    ["loop", "boolean", "false", "Unpick it and sew it again, for ever.", "Thêu xong thì gỡ ra thêu lại, không dừng."],
    ["hoop", "boolean", "true", "Stretch linen in a wooden hoop behind the design.", "Căng một mảnh vải trong khung gỗ phía sau hình thêu."],
    ["fabric", "string", '"#efe6d3"', "Colour of the linen.", "Màu vải."],
    ["width", "number", "280", "Width in px. The height follows.", "Bề ngang tính bằng px. Bề cao tự theo."],
    ["label", "string", '"Hình thêu tay"', "What a screen reader says for the finished piece.", "Câu trình đọc màn hình đọc cho bức thêu."],
    ["onDone", "() => void", "", "Called once the last stitch is in.", "Được gọi khi mũi cuối cùng đã xong."],
  ],
}
export default body
