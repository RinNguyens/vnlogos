import { VanGa } from "@/bits/van-ga"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 180, travel: 64, accent: "#d2332a", grip: "#1d1b19" }

const body: Body = {
  origin: ["Most people in Vietnam learn the right-hand twist of a throttle before they learn to drive anything else, and the motorbike is how the country gets around. A grip that springs back is a natural control for anything held open only while you keep your hand on it: a boost, a preview, a volume swell.", "Ở Việt Nam, hầu như ai cũng biết vặn ga trước khi biết lái thứ gì khác, vì xe máy là phương tiện đi lại chính. Tay ga buông ra là tự trả về, nên hợp với những thứ chỉ chạy khi tay còn giữ: tăng tốc, xem thử, đẩy âm lượng."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 120, max: 260, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "travel", type: "range", min: 30, max: 120, step: 2, unit: " px", label: ["Drag for full throttle", "Kéo bao xa thì hết ga"] },
    { k: "accent", type: "color", label: ["Needle", "Màu kim"], options: ["#d2332a", "#f08a1c", "#2f7dd1", "#3aa35b"] },
    { k: "grip", type: "color", label: ["Grip", "Màu tay nắm"], options: ["#1d1b19", "#4a2c1c", "#5c1f1a", "#263445"] },
  ],
  Demo: ({ v, small }) => <VanGa width={small ? 124 : num(v.width)} travel={small ? 44 : num(v.travel)} accent={str(v.accent)} grip={str(v.grip)} />,
  usage: (v) => code("VanGa", "van-ga", tag("VanGa", v, defaults, [], ["onChange={(throttle) => setSpeed(throttle)}"])),
  props: [
    ["onChange", "(throttle: number) => void", "", "Called with how far the grip is twisted, 0 to 1.", "Được gọi với độ vặn ga, từ 0 đến 1."],
    ["width", "number", "180", "Width in px.", "Bề ngang tính bằng px."],
    ["travel", "number", "64", "How many px of drag open the throttle fully.", "Kéo bao nhiêu px thì hết ga."],
    ["color", "string", '"currentColor"', "Colour of the dial.", "Màu mặt đồng hồ."],
    ["grip", "string", '"#1d1b19"', "Colour of the rubber grip.", "Màu cao su tay nắm."],
    ["accent", "string", '"#d2332a"', "Colour of the needle and the red zone.", "Màu kim và vạch đỏ."],
    ["ariaLabel", "string", '"Tay ga"', "What a screen reader calls the grip.", "Tên trình đọc màn hình đọc cho tay ga."],
  ],
}
export default body
