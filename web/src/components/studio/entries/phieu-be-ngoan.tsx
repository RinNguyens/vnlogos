import { PhieuBeNgoan } from "@/bits/phieu-be-ngoan"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { earned: 3, total: 10, columns: 5, color: "#d3261c" }

const body: Body = {
  origin: ["Vietnamese nursery schools reward a good week with a phiếu bé ngoan, and a red flower is the mark every child wants to take home. A card that fills up with flowers is a loyalty card that needs no explaining.", "Ở trường mầm non, bé ngoan cả tuần thì được phát phiếu bé ngoan, và bông hoa đỏ là thứ đứa trẻ nào cũng muốn mang về khoe. Một tấm phiếu đầy dần những bông hoa là tấm thẻ tích điểm không cần giải thích."],
  defaults,
  controls: [
    { k: "earned", type: "range", min: 0, max: 12, step: 1, label: ["Flowers earned", "Số hoa đã có"] },
    { k: "total", type: "range", min: 4, max: 12, step: 1, label: ["Slots", "Số ô"] },
    { k: "columns", type: "range", min: 3, max: 6, step: 1, label: ["Slots in a row", "Số ô mỗi hàng"] },
    { k: "color", type: "color", label: ["Ink", "Màu mực"], options: ["#d3261c", "#c2185b", "#1e7a4f", "#1f5fae"] },
  ],
  Demo: ({ v, small }) => small
    ? <PhieuBeNgoan earned={num(v.earned)} total={num(v.total)} columns={num(v.columns)} color={str(v.color)} width={196} />
    : <PhieuBeNgoan earned={num(v.earned)} total={num(v.total)} columns={num(v.columns)} color={str(v.color)} width={300} name="Na">Đủ {num(v.total)} hoa đổi một phần quà</PhieuBeNgoan>,
  usage: (v) => code("PhieuBeNgoan", "phieu-be-ngoan", tag("PhieuBeNgoan", v, defaults, ["earned"], ['name="Na"'], `Đủ ${num(v.total)} hoa đổi một phần quà`)),
  props: [
    ["earned", "number", "3", "How many flowers have been earned.", "Số hoa đã đạt được."],
    ["total", "number", "10", "How many slots the card has.", "Số ô trên phiếu."],
    ["columns", "number", "5", "Slots in a row.", "Số ô mỗi hàng."],
    ["title", "string", '"Phiếu bé ngoan"', "The heading.", "Tiêu đề phiếu."],
    ["name", "string", "", "Whose card it is, written on the dotted line.", "Tên người giữ phiếu, viết trên dòng chấm."],
    ["children", "ReactNode", "", "A line under the grid: what a full card is worth.", "Dòng chữ dưới lưới ô: đủ hoa thì được gì."],
    ["color", "string", '"#d3261c"', "Colour of the flowers, the heading and the border.", "Màu hoa, tiêu đề và đường viền."],
    ["paper", "string", '"#fff8e6"', "Colour of the card.", "Màu giấy."],
    ["width", "number", "280", "The widest the card gets, in px.", "Bề ngang tối đa tính bằng px."],
  ],
}
export default body
