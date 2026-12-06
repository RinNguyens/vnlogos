import { DoiChe } from "@/bits/doi-che"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { hills: 6, light: 1, speed: 1, color: "#a5cf5e", seed: 2 }

const body: Body = {
  origin: ["On the tea plateaus of the north, Mộc Châu and the hills around Thái Nguyên, tea is planted in rows that run round each hill along its contours, so from a height every hill looks like a green fingerprint. The lines give a page texture that stays calm under text.", "Trên những vùng chè miền Bắc như Mộc Châu hay đồi chè Thái Nguyên, chè được trồng thành hàng chạy vòng quanh đồi theo đường đồng mức, nhìn từ trên cao quả đồi nào cũng như một dấu vân tay xanh. Những đường ấy cho trang một lớp nền có hoa văn mà chữ đặt lên vẫn dễ đọc."],
  defaults,
  fill: true,
  stage: "text-[#1f3a1c]",
  controls: [
    { k: "hills", type: "range", min: 2, max: 10, step: 1, label: ["Hills", "Số quả đồi"] },
    { k: "light", type: "range", min: 0, max: 1, step: 0.05, label: ["Passing sunlight", "Vệt nắng lướt qua"] },
    { k: "speed", type: "range", min: 0.2, max: 4, step: 0.1, label: ["How fast the light moves", "Nắng lướt nhanh cỡ nào"] },
    { k: "color", type: "color", label: ["Tea", "Màu chè"], options: ["#a5cf5e", "#8fc24a", "#b9d77a", "#6fa94a"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Lie of the land", "Dáng đồi"] },
  ],
  Demo: ({ v }) => <DoiChe hills={num(v.hills)} light={num(v.light)} speed={num(v.speed)} color={str(v.color)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("DoiChe", "doi-che", tag("DoiChe", v, defaults, [], ["className=\"min-h-96\""], "<h1>Mộc Châu</h1>")),
  props: [
    ["hills", "number", "6", "How many hills.", "Có bao nhiêu quả đồi."],
    ["color", "string", '"#a5cf5e"', "Colour of the rows of tea.", "Màu hàng chè."],
    ["ground", "string", '"#2d5527"', "Colour of the ground between the rows.", "Màu đất giữa các hàng chè."],
    ["sky", "string", '"#dfe7d3"', "Colour of the sky. Far hills fade into it.", "Màu trời. Đồi càng xa càng nhạt vào trời."],
    ["light", "number", "1", "How strong the passing sunlight is, 0 to 1.", "Vệt nắng lướt qua đậm cỡ nào, từ 0 đến 1."],
    ["speed", "number", "1", "How fast the light moves. At 1 it takes about twelve seconds to cross.", "Nắng lướt nhanh cỡ nào. Ở mức 1, mất chừng mười hai giây để đi hết bề ngang."],
    ["seed", "number", "2", "A different seed shapes the hills differently.", "Đổi số này là ra một dáng đồi khác."],
    ["children", "ReactNode", "", "Content shown in front of the hills.", "Nội dung hiện phía trước những quả đồi."],
  ],
}
export default body
