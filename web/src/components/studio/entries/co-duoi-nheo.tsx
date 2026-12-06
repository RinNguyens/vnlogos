import { CoDuoiNheo } from "@/bits/co-duoi-nheo"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { rows: 2, wind: 1, size: 26, sag: 30 }

const body: Body = {
  origin: ["When a village has a festival, a wedding or a school opening day, strings of small triangular flags in many colours go up across the lane and around the yard. They cost almost nothing and they are the clearest sign that something is being celebrated today. Across the top of a section they say the same thing about a launch or a sale.", "Làng có hội, nhà có đám cưới hay trường vào ngày khai giảng, người ta lại chăng những dây cờ tam giác nhỏ đủ màu ngang đường làng và quanh sân. Cờ rẻ thôi, nhưng nhìn thấy là biết hôm nay có chuyện vui. Chăng ngang phía trên một khối nội dung, nó báo đúng điều đó cho một đợt ra mắt hay khuyến mãi."],
  defaults,
  controls: [
    { k: "rows", type: "range", min: 1, max: 4, step: 1, label: ["Strings", "Số dây cờ"] },
    { k: "wind", type: "range", min: 0, max: 2.5, step: 0.1, label: ["Wind", "Gió"] },
    { k: "size", type: "range", min: 14, max: 44, step: 2, unit: " px", label: ["Flag width", "Bề ngang lá cờ"] },
    { k: "sag", type: "range", min: 6, max: 70, step: 2, unit: " px", label: ["Sag", "Độ võng"] },
  ],
  Demo: ({ v, small }) => (
    <CoDuoiNheo rows={num(v.rows)} wind={num(v.wind)} size={small ? 15 : num(v.size)} sag={small ? Math.min(18, num(v.sag)) : num(v.sag)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("CoDuoiNheo", "co-duoi-nheo", tag("CoDuoiNheo", v, defaults, [], [], '<section className="pt-28">…</section>')),
  props: [
    ["rows", "number", "2", "How many strings.", "Số dây cờ."],
    ["colors", "string[]", "five colours", "Flag colours, used in turn along each string.", "Màu cờ, lần lượt dọc theo mỗi dây."],
    ["wind", "number", "1", "0 hangs still, 1 is a breeze, 2 a windy day.", "0 là cờ rủ yên, 1 là gió nhẹ, 2 là ngày lộng gió."],
    ["size", "number", "26", "Width of a flag in px.", "Bề ngang một lá cờ, tính bằng px."],
    ["sag", "number", "30", "How far a string dips in the middle, in px.", "Dây võng xuống bao nhiêu ở giữa, tính bằng px."],
    ["string", "string", '"currentColor"', "Colour of the strings. Defaults to the text colour.", "Màu sợi dây. Mặc định lấy màu chữ."],
    ["children", "ReactNode", "", "Content shown under the bunting.", "Nội dung nằm bên dưới dây cờ."],
  ],
}
export default body
