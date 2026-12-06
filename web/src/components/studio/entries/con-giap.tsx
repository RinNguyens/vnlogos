import { ConGiap } from "@/bits/con-giap"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { year: 2026, size: 280, accent: "#c0261c", duration: 1.1 }

const body: Body = {
  origin: ["Ask a Vietnamese person their age and you may well get an animal for an answer: tuổi Ngọ, tuổi Mùi. The twelve come round every twelve years and pair with ten stems to name each year, and the Vietnamese set has a cat where the Chinese one has a rabbit.", "Hỏi tuổi một người Việt, nhiều khi câu trả lời là một con vật: tuổi Ngọ, tuổi Mùi. Mười hai con giáp cứ mười hai năm quay lại một vòng, ghép với mười thiên can thành tên từng năm, và ở Việt Nam con thứ tư là con mèo chứ không phải con thỏ."],
  defaults,
  controls: [
    { k: "year", type: "range", min: 1960, max: 2040, step: 1, label: ["Year", "Năm"] },
    { k: "size", type: "range", min: 180, max: 380, step: 10, unit: " px", label: ["Size", "Đường kính"] },
    { k: "accent", type: "color", label: ["Accent", "Màu nhấn"], options: ["#c0261c", "#d9871a", "#1f7a5a", "#2f5fb3"] },
    { k: "duration", type: "range", min: 0.3, max: 3, step: 0.1, unit: " s", label: ["Turning time", "Thời gian quay"] },
  ],
  Demo: ({ v, small }) => <ConGiap year={num(v.year)} size={small ? 164 : num(v.size)} accent={str(v.accent)} duration={num(v.duration)} />,
  usage: (v) => code("ConGiap", "con-giap", tag("ConGiap", v, defaults, ["year"])),
  props: [
    ["year", "number", "", "The lunar year. It changes at Tết, not on 1 January.", "Năm âm lịch. Sang năm mới là từ Tết chứ không phải từ 1 tháng 1."],
    ["size", "number", "280", "Diameter in px.", "Đường kính tính bằng px."],
    ["accent", "string", '"#c0261c"', "Colour of the window the year's animal stops in.", "Màu của ô mà con giáp của năm dừng lại."],
    ["color", "string", '"currentColor"', "Colour of the lines and the names.", "Màu nét vẽ và tên."],
    ["duration", "number", "1.1", "Seconds the wheel takes to turn.", "Số giây vòng quay mất để tới nơi."],
  ],
}
export default body
