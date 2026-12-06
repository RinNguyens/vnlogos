import { SuongMu } from "@/bits/suong-mu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { density: 1, speed: 1, clear: 170, sky: "#aebfbd", seed: 4 }

const body: Body = {
  origin: ["Đà Lạt sits on a plateau of pine hills, and on most mornings fog lies in the valleys between the ridges until the sun burns it off. A layered, moving landscape gives a page depth without asking for attention.", "Đà Lạt nằm trên cao nguyên phủ đồi thông, sáng nào sương cũng nằm đọng trong thung giữa các triền đồi cho tới khi nắng lên. Một khung cảnh nhiều lớp, trôi chầm chậm, cho trang có chiều sâu mà không giành sự chú ý."],
  defaults,
  fill: true,
  stage: "text-[#1c2a25]",
  controls: [
    { k: "density", type: "range", min: 0, max: 1.5, step: 0.05, label: ["Fog", "Độ dày sương"] },
    { k: "speed", type: "range", min: 0, max: 4, step: 0.1, label: ["Drift", "Sương trôi nhanh cỡ nào"] },
    { k: "clear", type: "range", min: 0, max: 320, step: 10, unit: " px", label: ["Clears round the pointer", "Vùng sương tan quanh con trỏ"] },
    { k: "sky", type: "color", label: ["Sky", "Màu trời"], options: ["#aebfbd", "#c8cfc6", "#d9c9b6", "#9fb0bd"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Hillside", "Triền đồi"] },
  ],
  Demo: ({ v, small }) => <SuongMu density={num(v.density)} speed={num(v.speed)} clear={small ? num(v.clear) * 0.5 : num(v.clear)} sky={str(v.sky)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("SuongMu", "suong-mu", tag("SuongMu", v, defaults, [], ["className=\"min-h-96\""], "<h1>Đà Lạt</h1>")),
  props: [
    ["density", "number", "1", "How much fog. 0 is a clear morning, 1.5 a white-out.", "Sương dày cỡ nào. 0 là sáng trong, 1.5 là trắng xoá."],
    ["speed", "number", "1", "How fast the fog drifts.", "Sương trôi nhanh cỡ nào."],
    ["color", "string", '"#1c2a25"', "Colour of the nearest pines. Further ridges fade towards the sky.", "Màu hàng thông gần nhất. Các triền xa hơn nhạt dần vào trời."],
    ["fog", "string", '"#e6ecea"', "Colour of the fog.", "Màu sương."],
    ["sky", "string", '"#aebfbd"', "Colour of the sky.", "Màu trời."],
    ["clear", "number", "170", "How far round the pointer the fog thins, in px. 0 turns it off.", "Sương thưa ra trong bán kính bao nhiêu px quanh con trỏ. Đặt 0 để tắt."],
    ["seed", "number", "4", "A different seed grows a different hillside.", "Đổi số này là ra một triền đồi khác."],
    ["children", "ReactNode", "", "Content shown in front of the hills.", "Nội dung hiện phía trước khung cảnh."],
  ],
}
export default body
