import { Phach } from "@/bits/phach"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { bpm: 100, pattern: "x.xx.xX.", size: 140, color: "#c9a55c" }

const body: Body = {
  origin: ["In ca trù the singer keeps her own time with the phách: a small bamboo block struck with two sticks, one round and one split so the two strokes sound different. Waiting is easier to bear when it has a beat.", "Trong ca trù, ca nương tự giữ nhịp bằng cỗ phách: một bàn phách nhỏ bằng tre, gõ bằng hai dùi, một dùi tròn và một dùi chẻ đôi để hai tiếng nghe khác nhau. Chờ đợi mà có nhịp thì cũng đỡ sốt ruột."],
  defaults,
  controls: [
    { k: "bpm", type: "range", min: 50, max: 180, step: 5, unit: " bpm", label: ["Tempo", "Nhịp độ"] },
    { k: "pattern", type: "chips", label: ["Pattern", "Mẫu tiết tấu"], options: [["x.xx.xX.", "x.xx.xX."], ["x.x.x.X.", "x.x.x.X."], ["xxx.xxX.", "xxx.xxX."], ["x..x..X.", "x..x..X."]] },
    { k: "size", type: "range", min: 80, max: 220, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "color", type: "color", label: ["Bamboo", "Màu tre"], options: ["#c9a55c", "#e3d3a4", "#a8743a", "#8f9b52"] },
  ],
  Demo: ({ v, small }) => <Phach bpm={num(v.bpm)} pattern={str(v.pattern)} size={small ? 110 : num(v.size)} color={str(v.color)} />,
  usage: (v) => code("Phach", "phach", tag("Phach", v, defaults, [])),
  props: [
    ["bpm", "number", "100", "Beats per minute. A step of the pattern is half a beat.", "Số phách mỗi phút. Mỗi bước trong mẫu dài nửa phách."],
    ["pattern", "string", '"x.xx.xX."', 'The rhythm: "x" a stroke, "X" both sticks, "." a rest.', 'Mẫu tiết tấu: "x" là một tiếng gõ, "X" là hai dùi cùng gõ, "." là nghỉ.'],
    ["size", "number", "140", "Width in px. The height is six tenths of it.", "Bề ngang tính bằng px. Chiều cao bằng sáu phần mười."],
    ["color", "string", '"#c9a55c"', "Colour of the bamboo.", "Màu tre."],
    ["dot", "string", '"currentColor"', "Colour of the beat dots.", "Màu các chấm đánh dấu phách."],
    ["playing", "boolean", "true", "Set to false to hold the sticks up.", "Đặt false để hai dùi dừng trên cao."],
    ["label", "string", '"Đang tải"', "What a screen reader announces.", "Câu trình đọc màn hình đọc lên."],
  ],
}
export default body
