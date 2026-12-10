import { ChongChong } from "@/bits/chong-chong"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 160, speed: 0.12, drag: 0.7, stick: true }

const body: Body = {
  origin: ["Paper pinwheels are sold on bamboo sticks at Tết fairs and village festivals, and a child holding one starts running to make it turn. Here the pointer is the wind: sweep across it and it spins up, then slows by itself.", "Chong chóng giấy cắm trên que tre được bán ở chợ Tết và hội làng; đứa trẻ nào cầm trên tay cũng chạy thật nhanh cho nó quay. Ở đây con trỏ là gió: lướt qua thì chong chóng quay tít, rồi tự chậm dần."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 80, max: 220, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "speed", type: "range", min: -1, max: 1, step: 0.02, label: ["Breeze (turns per second)", "Gió (vòng mỗi giây)"] },
    { k: "drag", type: "range", min: 0.2, max: 3, step: 0.1, label: ["Drag", "Độ ì"] },
    { k: "stick", type: "check", label: ["Stick", "Que tre"] },
  ],
  Demo: ({ v, small }) => <ChongChong size={small ? 96 : num(v.size)} speed={num(v.speed)} drag={num(v.drag)} stick={v.stick === true} />,
  usage: (v) => code("ChongChong", "chong-chong", tag("ChongChong", v, defaults, [])),
  props: [
    ["size", "number", "160", "Width in px. With the stick it is about one and a third times as tall.", "Bề ngang tính bằng px. Có que thì cao gấp khoảng một phần ba nữa."],
    ["colors", "string[]", "red, yellow, green, blue", "One colour per blade, taken in turn.", "Màu của từng cánh, lấy lần lượt."],
    ["speed", "number", "0.12", "Turns per second it settles at when nobody touches it. Negative turns it the other way.", "Số vòng mỗi giây khi không ai chạm vào. Số âm thì quay ngược lại."],
    ["drag", "number", "0.7", "How quickly it coasts down after a push. Higher stops sooner.", "Chong chóng chậm lại nhanh hay lâu sau một cú đẩy. Số lớn thì dừng sớm."],
    ["stick", "boolean", "true", "Draw the bamboo stick.", "Vẽ que tre."],
    ["wood", "string", '"#b98a4a"', "Colour of the stick.", "Màu que."],
  ],
}
export default body
