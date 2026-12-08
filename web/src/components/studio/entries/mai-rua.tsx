import { MaiRua } from "@/bits/mai-rua"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 46, reach: 110, weight: 1, idle: true, glow: "#e8b649" }

const body: Body = {
  origin: ["The turtle is one of the four sacred animals (tứ linh) and stands for long life; at the Temple of Literature in Hà Nội the stelae of the doctors stand on stone turtles. The hexagons of its shell, kim quy, are an old ground pattern on temple woodwork, lacquer and embroidery, and they fill a page the same quiet way.", "Rùa là một trong tứ linh, tượng trưng cho sự trường thọ; ở Văn Miếu, bia tiến sĩ đặt trên lưng rùa đá. Những ô lục giác trên mai rùa, gọi là văn kim quy, là hoa văn nền quen thuộc trên gỗ chạm đình chùa, đồ sơn mài và đồ thêu, và nó phủ một trang web cũng lặng lẽ y như vậy."],
  defaults,
  fill: true,
  stage: "bg-[#1b120c] text-[#c9a46a]",
  controls: [
    { k: "size", type: "range", min: 24, max: 96, step: 2, unit: " px", label: ["Size of a cell", "Cỡ một ô"] },
    { k: "reach", type: "range", min: 40, max: 240, step: 10, unit: " px", label: ["How far the light reaches", "Ánh sáng lan bao xa"] },
    { k: "weight", type: "range", min: 0.5, max: 3, step: 0.25, unit: " px", label: ["Line", "Nét"] },
    { k: "idle", type: "check", label: ["A light wanders when the pointer is away", "Có đốm sáng tự đi khi con trỏ vắng"] },
    { k: "glow", type: "color", label: ["Light", "Màu sáng"], options: ["#e8b649", "#d0442c", "#7fb58f", "#f3ead8"] },
  ],
  Demo: ({ v, small }) => <MaiRua size={small ? 30 : num(v.size)} reach={small ? 70 : num(v.reach)} weight={num(v.weight)} idle={!!v.idle} glow={str(v.glow)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("MaiRua", "mai-rua", tag("MaiRua", v, defaults, [], ["className=\"min-h-96 text-amber-300\""], "<h1>Trường thọ</h1>")),
  props: [
    ["size", "number", "46", "Width of one hexagon from corner to corner, in px.", "Bề ngang một ô lục giác, từ góc này sang góc kia, tính bằng px."],
    ["color", "string", "", "Colour of the lattice. Defaults to the text colour.", "Màu nét hoa văn. Mặc định theo màu chữ."],
    ["glow", "string", '"#e8b649"', "Colour of the cells that light up.", "Màu của những ô sáng lên."],
    ["reach", "number", "110", "How far from the pointer cells still light, in px.", "Ô cách con trỏ bao xa thì vẫn còn sáng, tính bằng px."],
    ["weight", "number", "1", "Thickness of the lines, in px.", "Độ dày nét, tính bằng px."],
    ["idle", "boolean", "true", "Let a light wander across while no pointer is over it.", "Cho một đốm sáng tự đi khi không có con trỏ."],
    ["children", "ReactNode", "", "Content laid over the lattice.", "Nội dung đặt lên trên hoa văn."],
  ],
}
export default body
