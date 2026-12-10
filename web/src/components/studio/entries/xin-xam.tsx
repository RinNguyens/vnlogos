import { XinXam } from "@/bits/xin-xam"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 290, sticks: 15, accent: "#c8201a", label: "Quẻ số" }

const body: Body = {
  origin: ["At the start of the year people go to a temple, kneel with a bamboo cup of numbered sticks and shake it until one falls out. The number on that stick points to a verse that tells the year ahead. It is a random pick that people already trust, so it suits a daily tip, a lucky draw or a random quote.", "Đầu năm đi lễ, người ta quỳ trước ban, lắc ống thẻ tre cho tới khi một thẻ rơi ra. Số trên thẻ ứng với một quẻ nói chuyện cả năm. Đây là kiểu bốc ngẫu nhiên mà ai cũng sẵn lòng tin, hợp cho lời khuyên mỗi ngày, bốc thăm may mắn hay một câu trích dẫn."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 240, max: 360, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "sticks", type: "range", min: 7, max: 21, step: 1, label: ["Sticks", "Số thẻ"] },
    { k: "accent", type: "color", label: ["Paint", "Màu sơn"], options: ["#c8201a", "#a3161f", "#d9571a", "#1f6f54"] },
    { k: "label", type: "text", label: ["Words before the number", "Chữ trước số quẻ"] },
  ],
  Demo: ({ v, small }) => <XinXam width={small ? 240 : num(v.width)} sticks={num(v.sticks)} accent={str(v.accent)} label={str(v.label)} />,
  usage: (v) => code("XinXam", "xin-xam", tag("XinXam", v, defaults, [], ["onDraw={(fortune, index) => console.log(index, fortune)}"])),
  props: [
    ["fortunes", "string[]", "XIN_XAM_FORTUNES", "The fortunes, one per stick number. Eight made-up ones are built in.", "Danh sách lời quẻ, mỗi số một quẻ. Có sẵn tám quẻ tự đặt."],
    ["onDraw", "(fortune: string, index: number) => void", "", "Called once the stick has landed.", "Được gọi khi thẻ đã rơi xuống."],
    ["width", "number", "290", "Width in px. The height is about two thirds of it.", "Bề ngang tính bằng px. Chiều cao bằng khoảng hai phần ba."],
    ["sticks", "number", "15", "How many sticks stand in the cup.", "Số thẻ cắm trong ống."],
    ["bamboo", "string", '"#d7b06a"', "Colour of the bamboo cup.", "Màu ống tre."],
    ["accent", "string", '"#c8201a"', "Colour of the stick tips and of the label on the cup.", "Màu đầu thẻ và miếng giấy dán trên ống."],
    ["hint", "string", '"Bấm vào ống xăm để xin một quẻ"', "Shown before the first draw.", "Dòng chữ hiện khi chưa xin quẻ."],
    ["label", "string", '"Quẻ số"', "The words before the stick number.", "Chữ đứng trước số quẻ."],
    ["ariaLabel", "string", '"Xin xăm"', "What a screen reader says for the cup.", "Câu trình đọc màn hình đọc cho ống xăm."],
  ],
}
export default body
