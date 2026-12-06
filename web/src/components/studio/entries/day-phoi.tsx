import { DayPhoi } from "@/bits/day-phoi"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { sag: 26, wind: 1, gap: 16, _count: 4 }
const CARDS: [string, string][] = [["Hà Nội", "#d9c7a3"], ["Huế", "#b9c9a8"], ["Hội An", "#e3b96a"], ["Sài Gòn", "#c9a6a0"], ["Cần Thơ", "#a9c3cf"], ["Đà Lạt", "#c7b3d6"]]

const body: Body = {
  origin: ["In Vietnamese cities the laundry dries in plain sight: on balcony rails, across alleys, on lines strung between the windows of old apartment blocks. A row of shirts moving together is how you see the wind on a hot afternoon. Hanging a row of tags or photos the same way gives a flat list a little weather.", "Ở thành phố Việt Nam, quần áo được phơi ngay trước mắt mọi người: trên lan can ban công, vắt ngang con ngõ, trên những sợi dây căng giữa các ô cửa sổ khu tập thể cũ. Buổi trưa nắng, nhìn hàng áo cùng lay là biết có gió. Treo một dãy thẻ hay ảnh theo kiểu đó, cái danh sách phẳng lì có thêm chút nắng gió."],
  defaults,
  controls: [
    { k: "_count", type: "range", min: 2, max: 6, step: 1, label: ["Things on the line", "Số món trên dây"] },
    { k: "sag", type: "range", min: 0, max: 60, step: 2, unit: " px", label: ["Sag", "Độ võng"] },
    { k: "wind", type: "range", min: 0, max: 3, step: 0.1, label: ["Wind", "Gió"] },
    { k: "gap", type: "range", min: 4, max: 40, step: 2, unit: " px", label: ["Gap", "Khoảng cách"] },
  ],
  Demo: ({ v, small }) => (
    <DayPhoi sag={small ? Math.min(14, num(v.sag)) : num(v.sag)} wind={num(v.wind)} gap={small ? 6 : num(v.gap)} style={{ width: "100%", maxWidth: 560 }}>
      {CARDS.slice(0, small ? 3 : num(v._count)).map(([name, tone]) => (
        <div key={name} className="rounded-sm p-1.5 pb-0 text-center shadow-md" style={{ background: "#fbf7ec", color: "#3a2c20", width: small ? 52 : 84, maxWidth: "100%" }}>
          <div style={{ background: tone, aspectRatio: "1" }} />
          <div className="truncate font-medium" style={{ fontSize: small ? 9 : 12, lineHeight: 2 }}>{name}</div>
        </div>
      ))}
    </DayPhoi>
  ),
  usage: (v) => code("DayPhoi", "day-phoi", tag("DayPhoi", v, defaults, [], [], '<img src="/ha-noi.jpg" alt="Hà Nội" width={84} />\n<img src="/hue.jpg" alt="Huế" width={84} />\n<img src="/hoi-an.jpg" alt="Hội An" width={84} />')),
  props: [
    ["children", "ReactNode", "", "The things on the line, one per child.", "Những thứ treo trên dây, mỗi phần tử con là một món."],
    ["sag", "number", "26", "How far the line dips in the middle, in px.", "Dây võng xuống bao nhiêu ở giữa, tính bằng px."],
    ["wind", "number", "1", "0 is a still day, 1 a breeze, 2 a gusty afternoon.", "0 là trời đứng gió, 1 là gió hiu hiu, 2 là chiều lộng gió."],
    ["gap", "number", "16", "Space between neighbours in px.", "Khoảng cách giữa hai món cạnh nhau, tính bằng px."],
    ["line", "string", '"currentColor"', "Colour of the line. Defaults to the text colour.", "Màu sợi dây. Mặc định lấy màu chữ."],
    ["peg", "string", '"#c9a15f"', "Colour of the pegs.", "Màu kẹp phơi đồ."],
  ],
}
export default body
