import { QuatTran } from "@/bits/quat-tran"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultValue: 2, size: 200, color: "#e4ddca", knob: "#3a2a22" }

const body: Body = {
  origin: ["Before air conditioning, the ceiling fan was the coolest thing in a Vietnamese house, and the little plate by the door with its numbered knob was how you ran it. Everyone knows the feel of clicking it up to 5 in June and the long slow coast after turning it off.", "Trước khi có điều hoà, quạt trần là thứ mát nhất trong nhà, và cái hộp số nhỏ cạnh cửa với núm vặn đánh số là cách điều khiển nó. Ai cũng quen cảm giác vặn lên số 5 giữa trưa tháng Sáu, và lúc tắt rồi quạt còn quay chậm dần mãi mới dừng."],
  defaults,
  controls: [
    { k: "defaultValue", type: "range", min: 0, max: 5, step: 1, label: ["Start at", "Số ban đầu"] },
    { k: "size", type: "range", min: 140, max: 280, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "color", type: "color", label: ["Fan colour", "Màu quạt"], options: ["#e4ddca", "#c8d9c6", "#f2f1ec", "#b8c6d3"] },
    { k: "knob", type: "color", label: ["Knob", "Núm vặn"], options: ["#3a2a22", "#1d1d1d", "#7a1f1a", "#e8e2d4"] },
  ],
  // The key makes a new starting number take effect in the demo.
  Demo: ({ v, small }) => <QuatTran key={num(v.defaultValue)} defaultValue={num(v.defaultValue)} size={small ? 120 : num(v.size)} color={str(v.color)} knob={str(v.knob)} />,
  stage: "bg-[#a9bfb9] text-[#2b2b2b]",
  usage: (v) => code("QuatTran", "quat-tran", tag("QuatTran", v, defaults, [], ["onChange={(n) => setSpeed(n)}"])),
  props: [
    ["value", "number", "", "Controlled speed, 0 (off) to steps.", "Số quạt do bạn giữ, từ 0 (tắt) tới steps."],
    ["defaultValue", "number", "2", "Speed to start at when uncontrolled.", "Số ban đầu khi để quạt tự nhớ."],
    ["onChange", "(value: number) => void", "", "Called with the new speed when the knob is turned.", "Được gọi với số mới mỗi khi vặn núm."],
    ["steps", "number", "5", "Highest number on the dial.", "Số lớn nhất trên mặt hộp số."],
    ["size", "number", "200", "Width in px. The height is a little more than the width.", "Bề ngang tính bằng px. Chiều cao nhỉnh hơn bề ngang một chút."],
    ["color", "string", '"#e4ddca"', "Colour of the fan: blades, motor and rod.", "Màu quạt: cánh, bầu động cơ và ty treo."],
    ["plate", "string", '"#f1ece0"', "Colour of the wall plate.", "Màu mặt hộp số."],
    ["knob", "string", '"#3a2a22"', "Colour of the knob.", "Màu núm vặn."],
    ["ariaLabel", "string", '"Số quạt trần"', "What a screen reader calls the dial.", "Tên trình đọc màn hình đọc cho núm vặn."],
  ],
}
export default body
