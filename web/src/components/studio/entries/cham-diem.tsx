import { ChamDiem } from "@/bits/cham-diem"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { score: 100, size: 64, color: "#ffd84a", accent: "#ff4d8d" }

const body: Body = {
  origin: ["Every karaoke machine in Vietnam ends the song the same way: the numbers race, stop on a score, and a voice says something kind about it. Nobody believes the score and everybody waits for it. Use it wherever a result deserves a drum roll.", "Dàn karaoke nào ở Việt Nam cũng kết bài hát theo một kiểu: mấy con số chạy loạn lên, dừng ở một số điểm, rồi một giọng nói khen vài câu. Chẳng ai tin điểm đó, nhưng ai cũng ngồi chờ. Dùng nó ở chỗ nào kết quả xứng đáng có một hồi trống."],
  defaults,
  controls: [
    { k: "score", type: "range", min: 0, max: 100, step: 1, label: ["Score", "Điểm"] },
    { k: "size", type: "range", min: 36, max: 96, step: 4, unit: " px", label: ["Digit height", "Chiều cao chữ số"] },
    { k: "color", type: "color", label: ["Digits", "Màu chữ số"], options: ["#ffd84a", "#5cf2c8", "#ffffff", "#ff9a3d"] },
    { k: "accent", type: "color", label: ["Second colour", "Màu phụ"], options: ["#ff4d8d", "#4da6ff", "#b46bff", "#ff5a3d"] },
  ],
  Demo: ({ v, small }) => <ChamDiem score={num(v.score)} size={small ? 38 : num(v.size)} color={str(v.color)} accent={str(v.accent)} />,
  usage: (v) => code("ChamDiem", "cham-diem", tag("ChamDiem", v, defaults, ["score"])),
  props: [
    ["score", "number", "", "The score, from 0 to 100.", "Số điểm, từ 0 đến 100."],
    ["size", "number", "64", "Height of a digit in px.", "Chiều cao một chữ số, tính bằng px."],
    ["color", "string", '"#ffd84a"', "Colour of the digits.", "Màu chữ số."],
    ["accent", "string", '"#ff4d8d"', "The second colour of the lights and of the line of text.", "Màu thứ hai của dãy đèn và của câu nhận xét."],
    ["ground", "string", '"#150f2e"', "Colour of the screen.", "Màu màn hình."],
    ["unit", "string", '"điểm"', "The word after the digits.", "Chữ đứng sau con số."],
    ["line", "(score: number) => string", "verdict", "The line shown once the digits have landed.", "Câu hiện ra sau khi các con số dừng lại."],
    ["onDone", "(score: number) => void", "", "Called with the score when the last digit lands.", "Được gọi kèm số điểm khi chữ số cuối cùng dừng lại."],
  ],
}
export default body
