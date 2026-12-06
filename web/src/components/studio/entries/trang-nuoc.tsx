import { TrangNuoc } from "@/bits/trang-nuoc"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { ripple: 1, moonX: 0.62, horizon: 0.5, shore: true, moon: "#f4e7c4" }

const body: Body = {
  origin: ["The moon is full on the fifteenth of every lunar month, the night of rằm, and a moon over a river or a lake is one of the oldest pictures in Vietnamese poetry and song. A dark, slow background like this suits a night sale, a Mid-Autumn page or anything meant to be read late.", "Đêm rằm nào trăng cũng tròn, và trăng trên sông trên hồ là một trong những hình ảnh xưa nhất của thơ ca Việt. Một nền tối, chậm như thế này hợp với chương trình bán đêm, trang Trung thu, hay bất cứ thứ gì người ta đọc lúc khuya."],
  defaults,
  fill: true,
  stage: "text-[#f4e7c4]",
  controls: [
    { k: "ripple", type: "range", min: 0.3, max: 2, step: 0.05, label: ["Choppy water", "Mặt nước gợn"] },
    { k: "moonX", type: "range", min: 0.1, max: 0.9, step: 0.01, label: ["Where the moon is", "Vị trí vầng trăng"] },
    { k: "horizon", type: "range", min: 0.3, max: 0.7, step: 0.01, label: ["Horizon", "Đường chân trời"] },
    { k: "shore", type: "check", label: ["Far shore", "Bờ bên kia"] },
    { k: "moon", type: "color", label: ["Moonlight", "Màu trăng"], options: ["#f4e7c4", "#fff6dc", "#f2d48a", "#dfe8f2"] },
  ],
  Demo: ({ v }) => <TrangNuoc ripple={num(v.ripple)} moonX={num(v.moonX)} horizon={num(v.horizon)} shore={!!v.shore} moon={str(v.moon)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("TrangNuoc", "trang-nuoc", tag("TrangNuoc", v, defaults, [], ["className=\"min-h-96\""], "<h1>Đêm rằm</h1>")),
  props: [
    ["moon", "string", '"#f4e7c4"', "Colour of the moon and its light.", "Màu trăng và ánh trăng."],
    ["sky", "string", '"#0d1828"', "Colour of the night sky.", "Màu trời đêm."],
    ["water", "string", '"#060d17"', "Colour of the water.", "Màu mặt nước."],
    ["horizon", "number", "0.5", "Where the horizon is, as a share of the height from the top.", "Đường chân trời nằm ở đâu, tính theo phần chiều cao kể từ mép trên."],
    ["moonX", "number", "0.62", "Where the moon is, as a share of the width from the left.", "Vầng trăng nằm ở đâu, tính theo phần bề ngang kể từ mép trái."],
    ["ripple", "number", "1", "How choppy the water is. 0.3 is a mirror, 2 is a windy night.", "Mặt nước gợn cỡ nào. 0.3 là phẳng như gương, 2 là đêm có gió."],
    ["speed", "number", "1", "How fast the glints flicker.", "Ánh trăng lấp lánh nhanh cỡ nào."],
    ["shore", "boolean", "true", "A low dark shore along the horizon.", "Một dải bờ thấp, tối chạy dọc chân trời."],
    ["children", "ReactNode", "", "Content shown in front.", "Nội dung hiện phía trước."],
  ],
}
export default body
