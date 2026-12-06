import { GioCanh } from "@/bits/gio-canh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 260, accent: "#c0261c", caption: true, _at: "now" }

const body: Body = {
  origin: ["Before clocks, the day in Vietnam was cut into twelve hours named after the twelve animals, each two clock hours long, and the night into five watches. The names are still in daily use: giờ Ngọ is noon, canh ba is the dead of night, and a birth hour is still given this way.", "Trước khi có đồng hồ, một ngày chia làm mười hai giờ gọi theo mười hai con giáp, mỗi giờ dài bằng hai tiếng bây giờ, còn đêm chia làm năm canh. Những cái tên ấy vẫn sống trong lời ăn tiếng nói: giờ Ngọ là giữa trưa, canh ba là nửa đêm, và giờ sinh vẫn được tính theo cách này."],
  defaults,
  controls: [
    { k: "_at", type: "chips", label: ["Time shown", "Giờ đang xem"], options: [["now", "Now", "Bây giờ"], ["0", "00:30"], ["6", "06:30"], ["12", "12:30"], ["20", "20:30"]] },
    { k: "size", type: "range", min: 160, max: 360, step: 10, unit: " px", label: ["Size", "Đường kính"] },
    { k: "accent", type: "color", label: ["Accent", "Màu nhấn"], options: ["#c0261c", "#d9871a", "#1f7a5a", "#2f5fb3"] },
    { k: "caption", type: "check", label: ["Name underneath", "Gọi tên bên dưới"] },
  ],
  Demo: ({ v, small }) => (
    <GioCanh date={v._at === "now" ? undefined : new Date(2026, 0, 1, Number(v._at), 30)} size={small ? 150 : num(v.size)} accent={str(v.accent)} caption={small ? false : v.caption === true} />
  ),
  usage: (v) => code("GioCanh", "gio-canh", tag("GioCanh", v, defaults, [])),
  props: [
    ["date", "Date", "", "Show this moment instead of the clock on the wall.", "Xem một thời điểm cho trước thay vì giờ hiện tại."],
    ["size", "number", "260", "Diameter of the dial in px.", "Đường kính mặt đồng hồ tính bằng px."],
    ["accent", "string", '"#c0261c"', "Colour of the current hour and of the hand.", "Màu của giờ hiện tại và của kim."],
    ["color", "string", '"currentColor"', "Colour of the lines and the names.", "Màu nét vẽ và tên giờ."],
    ["caption", "boolean", "true", "Show the name of the hour and its span under the dial.", "Hiện tên giờ và khoảng giờ bên dưới."],
  ],
}
export default body
