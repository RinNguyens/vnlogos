import { MuaSap } from "@/bits/mua-sap"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { bpm: 132, pairs: 3, size: 180, color: "#c9a55c" }

const body: Body = {
  origin: ["Múa sạp is a dance of the Thái and Mường people of the north-west. Pairs of bamboo poles are beaten on two long poles laid on the ground, apart and then together, and the dancers step in while they are open and out before they close. It is about timing and nothing else, which is what a loader is too.", "Múa sạp là điệu múa của người Thái, người Mường vùng Tây Bắc. Từng cặp sào tre gõ lên hai cây sào cái đặt dưới đất, lúc tách ra lúc chụm vào, còn người múa bước vào khi sào mở và rút chân trước khi sào khép. Tất cả chỉ là chuyện canh nhịp, mà loader thì cũng vậy."],
  defaults,
  controls: [
    { k: "bpm", type: "range", min: 70, max: 200, step: 2, unit: " bpm", label: ["Tempo", "Nhịp độ"] },
    { k: "pairs", type: "range", min: 1, max: 6, step: 1, label: ["Pairs of poles", "Số cặp sào"] },
    { k: "size", type: "range", min: 100, max: 320, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "color", type: "color", label: ["Bamboo", "Màu tre"], options: ["#c9a55c", "#e3d3a4", "#a8743a", "#8f9b52"] },
  ],
  Demo: ({ v, small }) => <MuaSap bpm={num(v.bpm)} pairs={small ? Math.min(3, num(v.pairs)) : num(v.pairs)} size={small ? 150 : num(v.size)} color={str(v.color)} />,
  usage: (v) => code("MuaSap", "mua-sap", tag("MuaSap", v, defaults, [])),
  props: [
    ["bpm", "number", "132", "Beats per minute. The poles are apart for two beats and together on the third.", "Số nhịp mỗi phút. Sào tách ra hai nhịp rồi chụm lại ở nhịp thứ ba."],
    ["pairs", "number", "3", "How many pairs of clapping poles.", "Số cặp sào gõ."],
    ["size", "number", "180", "Width in px.", "Bề ngang tính bằng px."],
    ["color", "string", '"#c9a55c"', "Colour of the bamboo.", "Màu tre."],
    ["dot", "string", '"currentColor"', "Colour of the dancer.", "Màu của người múa."],
    ["playing", "boolean", "true", "Set to false to stop with the poles apart.", "Đặt false để dừng lại lúc sào đang mở."],
    ["label", "string", '"Đang tải"', "What a screen reader announces.", "Câu trình đọc màn hình đọc lên."],
  ],
}
export default body
