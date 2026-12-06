import { LoTo } from "@/bits/lo-to"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { max: "90", width: 360, accent: "#d6281f", callLabel: "Kêu số" }

const body: Body = {
  origin: ["Lô tô is the bingo of the South: a caller pulls numbered balls from 1 to 90, often singing a rhyme before each one, and players cover the numbers on their paper cards. Fairs and families play it at Tết. The caller is a draw without repeats, which is also what a raffle or a team picker needs.", "Lô tô là trò quen của miền Nam: người kêu bốc từng quả số từ 1 đến 90, thường hò một câu vè trước khi xướng, người chơi dò trên tờ vé của mình. Hội chợ có, mà Tết nhà nào đông người cũng bày ra chơi. Kêu số chính là bốc không trùng, đúng thứ một buổi rút thăm hay chia đội cần."],
  defaults,
  controls: [
    { k: "max", type: "chips", label: ["Numbers", "Số quả"], options: [["90", "90"], ["60", "60"], ["30", "30"]] },
    { k: "width", type: "range", min: 260, max: 460, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "accent", type: "color", label: ["Colour", "Màu"], options: ["#d6281f", "#1c7ed6", "#2f9e44", "#a61e4d"] },
    { k: "callLabel", type: "text", label: ["Button", "Chữ trên nút"] },
  ],
  Demo: ({ v, small }) => <LoTo key={str(v.max)} max={Number(v.max)} width={small ? 250 : num(v.width)} accent={str(v.accent)} callLabel={str(v.callLabel)} />,
  usage: (v) => code("LoTo", "lo-to", tag("LoTo", { ...v, max: Number(v.max) }, { ...defaults, max: 90 }, [], ["onCall={(number, called) => console.log(number, called)}"])),
  props: [
    ["max", "number", "90", "The highest number.", "Số lớn nhất."],
    ["onCall", "(number: number, called: number[]) => void", "", "Called with the new number and everything called so far, in order.", "Được gọi kèm số vừa kêu và toàn bộ các số đã kêu, theo thứ tự."],
    ["width", "number", "360", "Width in px: the ball takes a third of it, the board the rest.", "Bề ngang tính bằng px: quả bóng chiếm một phần ba, bảng số chiếm phần còn lại."],
    ["accent", "string", '"#d6281f"', "Colour of the button and of the called numbers on the board.", "Màu nút bấm và các ô số đã kêu."],
    ["callLabel", "string", '"Kêu số"', "The words on the button.", "Chữ trên nút."],
    ["resetLabel", "string", '"Ván mới"', "The words on the button once every number is out.", "Chữ trên nút khi đã kêu hết số."],
    ["drawLoTo", "(called: number[], max?: number, random?: () => number) => number | null", "", "Exported helper: a number that has not been called yet.", "Hàm xuất kèm: bốc một số chưa kêu."],
  ],
}
export default body
