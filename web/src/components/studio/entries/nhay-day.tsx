import { NhayDay } from "@/bits/nhay-day"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 120, speed: 1.5, dress: "#d9442b", rope: "#c79a3c" }

const body: Body = {
  origin: ["Skipping rope fills the schoolyard at every break: one rope, a steady count, and whoever trips is out. The rhythm never changes, which is what a loader needs.", "Giờ ra chơi nào sân trường cũng có nhảy dây: một sợi dây, tiếng đếm đều đều, ai vướng dây thì ra. Nhịp nhảy không đổi, đúng thứ một biểu tượng đang tải cần."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 60, max: 200, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "speed", type: "range", min: 0.6, max: 2.6, step: 0.1, label: ["Jumps per second", "Số lần nhảy mỗi giây"] },
    { k: "dress", type: "color", label: ["Dress", "Màu váy"], options: ["#d9442b", "#2b7fc4", "#2f9e6e", "#f2b632"] },
    { k: "rope", type: "color", label: ["Rope", "Màu dây"], options: ["#c79a3c", "#e8e2d2", "#e87aa4", "#6fb7d9"] },
  ],
  Demo: ({ v, small }) => <NhayDay size={small ? 110 : num(v.size)} speed={num(v.speed)} dress={str(v.dress)} rope={str(v.rope)} />,
  usage: (v) => code("NhayDay", "nhay-day", tag("NhayDay", v, defaults, [])),
  props: [
    ["size", "number", "120", "Width in px. It is about as tall as it is wide.", "Bề ngang tính bằng px. Chiều cao gần bằng bề ngang."],
    ["color", "string", '"currentColor"', "Colour of the figure.", "Màu hình em bé."],
    ["dress", "string", '"#d9442b"', "Colour of the dress.", "Màu váy."],
    ["rope", "string", '"#c79a3c"', "Colour of the rope.", "Màu dây."],
    ["speed", "number", "1.5", "Jumps per second.", "Số lần nhảy mỗi giây."],
    ["label", "string", '"Đang tải"', "What a screen reader says while she skips.", "Câu trình đọc màn hình đọc khi em bé đang nhảy."],
  ],
}
export default body
