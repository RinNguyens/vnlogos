import { PhuongRoi } from "@/bits/phuong-roi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { petals: 30, spots: 16, speed: 1, wind: 0.4, color: "#e2341f" }

const body: Body = {
  origin: ["Flamboyant trees stand in almost every schoolyard, and they flower just as the school year ends, so the red petals mean summer, exams and goodbyes. It suits a graduation page, a class reunion or a summer campaign.", "Sân trường nào cũng có cây phượng, và phượng nở đúng lúc năm học kết thúc, nên cánh phượng đỏ là mùa hè, mùa thi và mùa chia tay. Hợp với trang kỷ yếu, họp lớp hay một chiến dịch mùa hè."],
  defaults,
  fill: true,
  stage: "bg-[#3e4d3c] text-[#fdf6e3]",
  controls: [
    { k: "petals", type: "range", min: 4, max: 90, step: 2, label: ["Petals", "Số cánh hoa"] },
    { k: "spots", type: "range", min: 0, max: 40, step: 1, label: ["Patches of sunlight", "Số đốm nắng"] },
    { k: "speed", type: "range", min: 0.2, max: 3, step: 0.1, label: ["Speed", "Tốc độ rơi"] },
    { k: "wind", type: "range", min: -2, max: 2, step: 0.1, label: ["Wind", "Gió"] },
    { k: "color", type: "color", label: ["Petals", "Màu cánh hoa"], options: ["#e2341f", "#f0562a", "#c91f2e", "#f29a1f"] },
  ],
  Demo: ({ v, small }) => <PhuongRoi petals={small ? Math.round(num(v.petals) / 2) : num(v.petals)} spots={small ? Math.round(num(v.spots) / 2) : num(v.spots)} size={small ? 7 : 11} speed={num(v.speed)} wind={num(v.wind)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("PhuongRoi", "phuong-roi", tag("PhuongRoi", v, defaults, [], ["className=\"min-h-96 bg-emerald-950\""], "<h1>Hè về</h1>")),
  props: [
    ["petals", "number", "30", "How many petals are falling at once.", "Số cánh hoa rơi cùng lúc."],
    ["color", "string", '"#e2341f"', "Colour of the petals.", "Màu cánh hoa."],
    ["light", "string", '"#fff0b3"', "Colour of the sunlight on the ground.", "Màu nắng trên mặt sân."],
    ["spots", "number", "16", "How many patches of sunlight. 0 leaves only the petals.", "Số đốm nắng. 0 thì chỉ còn cánh hoa."],
    ["size", "number", "11", "Size of a petal in px.", "Cỡ cánh hoa, tính bằng px."],
    ["speed", "number", "1", "How fast they fall.", "Hoa rơi nhanh cỡ nào."],
    ["wind", "number", "0.4", "Sideways push of the wind. Negative blows to the left.", "Gió đẩy ngang. Số âm là thổi sang trái."],
    ["children", "ReactNode", "", "Content shown in front.", "Nội dung hiện phía trước."],
  ],
}
export default body
