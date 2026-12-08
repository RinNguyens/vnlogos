import { MenRan } from "@/bits/men-ran"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { color: "#b4ccb8", size: 44, seed: 5, interactive: true }

const body: Body = {
  origin: ["Crackle glaze happens when the glaze shrinks more than the clay as a pot cools, and potters at Bát Tràng learned to make it on purpose. The cracks are rubbed with tea or ink so they stand out. It gives a quiet page a surface with some age in it.", "Men rạn sinh ra khi lớp men co nhiều hơn xương đất lúc nguội lò, và thợ Bát Tràng đã biết cách chủ động làm ra nó. Vết rạn được xoa nước chè hay mực cho nổi lên. Nó cho một trang tĩnh lặng một bề mặt có tuổi."],
  defaults,
  controls: [
    { k: "color", type: "color", label: ["Glaze", "Màu men"], options: ["#b4ccb8", "#eef0e6", "#d9e3e6", "#e7d9b4"] },
    { k: "size", type: "range", min: 20, max: 90, step: 2, unit: " px", label: ["Size of a piece", "Cỡ mảnh rạn"] },
    { k: "seed", type: "range", min: 1, max: 60, step: 1, label: ["Seed", "Hạt giống"] },
    { k: "interactive", type: "check", label: ["Click to crack", "Bấm để rạn thêm"] },
  ],
  Demo: ({ v, small }) => (
    <MenRan color={str(v.color)} size={small ? 26 : num(v.size)} seed={num(v.seed)} interactive={v.interactive as boolean} style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "text-[#22312b]",
  fill: true,
  usage: (v) => code("MenRan", "men-ran", tag("MenRan", v, defaults, [], ["style={{ minHeight: 360 }}"], "<h1>Gốm men rạn</h1>")),
  props: [
    ["color", "string", '"#b4ccb8"', "Colour of the glaze.", "Màu men."],
    ["crack", "string", '"#4f3f2a"', "Colour of the cracks.", "Màu vết rạn."],
    ["size", "number", "44", "Average size of one piece of glaze, in px.", "Cỡ trung bình của một mảnh men, tính bằng px."],
    ["seed", "number", "5", "A different seed cracks differently.", "Đổi hạt giống thì rạn kiểu khác."],
    ["interactive", "boolean", "true", "A click sends new cracks out from that point.", "Bấm vào thì vết rạn mới chạy ra từ điểm đó."],
    ["children", "ReactNode", "", "Content shown over the glaze.", "Nội dung nằm trên lớp men."],
  ],
}
export default body
