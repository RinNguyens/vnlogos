import { LongCau } from "@/bits/long-cau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 10, size: 240, spin: 1900, accent: "#d8321f" }

const body: Body = {
  origin: ["The afternoon lottery draw is done in public with wire cages, one cage for each digit, each holding balls numbered 0 to 9. The cage is also what a company brings on stage for the lucky draw at its year-end party, which makes it a natural picker for a giveaway or a raffle on a page.", "Buổi quay số mở thưởng mỗi chiều diễn ra công khai với những chiếc lồng cầu, mỗi lồng ứng với một chữ số, bên trong là các quả bóng đánh số từ 0 đến 9. Tiệc tất niên công ty muốn bốc thăm trúng thưởng cũng mang đúng cái lồng ấy lên sân khấu, nên nó hợp để chọn người trúng quà hay bốc thăm ngay trên web."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 4, max: 24, step: 1, label: ["Balls", "Số bóng"] },
    { k: "size", type: "range", min: 160, max: 340, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "spin", type: "range", min: 600, max: 4000, step: 100, unit: " ms", label: ["Spin time", "Thời gian quay"] },
    { k: "accent", type: "color", label: ["Drawn ball", "Màu bóng ra"], options: ["#d8321f", "#1f6fd8", "#1c8a4b", "#c98a0a"] },
  ],
  Demo: ({ v, small }) => (
    <LongCau count={num(v.count)} size={small ? 112 : num(v.size)} spin={num(v.spin)} accent={str(v.accent)} />
  ),
  usage: (v) => code("LongCau", "long-cau", tag("LongCau", v, defaults, [], ["onDraw={(n) => console.log(n)}"])),
  props: [
    ["count", "number", "10", "How many balls go in the cage.", "Số bóng trong lồng."],
    ["from", "number", "0", "The number on the first ball; the rest count up from it.", "Số trên quả bóng đầu tiên; các quả sau đếm tiếp lên."],
    ["size", "number", "240", "Width in px. It shrinks to fit a narrower container.", "Bề ngang tính bằng px. Gặp khung hẹp hơn thì tự co lại."],
    ["spin", "number", "1900", "How long the drum spins before a ball comes out, in milliseconds.", "Lồng quay bao lâu thì bóng ra, tính bằng mili giây."],
    ["color", "string", "", "Colour of the cage and its stand. Defaults to the text colour.", "Màu lồng và chân đế. Mặc định theo màu chữ."],
    ["ball", "string", '"#fbf3dc"', "Colour of the balls.", "Màu bóng."],
    ["ink", "string", '"#2a211a"', "Colour of the numbers.", "Màu chữ số."],
    ["accent", "string", '"#d8321f"', "Colour of the ball that was drawn and of the button.", "Màu quả bóng vừa ra và màu nút bấm."],
    ["seed", "number", "7", "A different seed drops the balls in differently.", "Đổi seed thì bóng rơi vào lồng theo kiểu khác."],
    ["label", "string", '"Quay số"', "Label of the button.", "Chữ trên nút."],
    ["onDraw", "(n: number) => void", "", "Called with the number on the ball that came out.", "Được gọi kèm số trên quả bóng vừa ra."],
  ],
}
export default body
