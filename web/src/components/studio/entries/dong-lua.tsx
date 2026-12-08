import { DongLua } from "@/bits/dong-lua"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { wind: 1, density: 1, color: "#6ea63f", seed: 7 }

const body: Body = {
  origin: ["When the wind crosses a field of young rice you can see it coming: a pale band runs over the green as the blades lie down and stand up again. People call it sóng lúa, rice waves. It gives a page a slow, wide movement that never repeats exactly.", "Gió đi qua đồng lúa đang thì con gái là nhìn thấy được: một vệt sáng chạy trên nền xanh khi lá lúa rạp xuống rồi lại đứng lên. Người ta gọi đó là sóng lúa. Đặt làm nền, nó cho trang web một chuyển động chậm, rộng và không lúc nào lặp lại y hệt."],
  defaults,
  controls: [
    { k: "wind", type: "range", min: 0, max: 2, step: 0.1, label: ["Wind", "Sức gió"] },
    { k: "density", type: "range", min: 0.4, max: 1.6, step: 0.1, label: ["Density", "Độ dày"] },
    { k: "color", type: "color", label: ["Colour of the rice", "Màu lúa"], options: ["#6ea63f", "#8fb845", "#c9a83a", "#4c8a4a"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Field", "Thửa ruộng"] },
  ],
  Demo: ({ v, small }) => (
    <DongLua wind={num(v.wind)} density={num(v.density) * (small ? 1.5 : 1)} color={str(v.color)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />
  ),
  stage: "bg-[#0f1d10] text-[#e8dcc6]",
  fill: true,
  usage: (v) => code("DongLua", "dong-lua", tag("DongLua", v, defaults, [], ['className="h-96 bg-[#0f1d10]"'])),
  props: [
    ["color", "string", '"#6ea63f"', "Colour of the blades.", "Màu lá lúa."],
    ["light", "string", '"#d9eb9c"', "Colour of a blade when the wind lays it over.", "Màu lá lúa lúc bị gió đè rạp, bắt nắng."],
    ["density", "number", "1", "How thickly the field is planted. 1 is about 3,000 blades on a wide screen.", "Lúa dày hay thưa. 1 là khoảng 3.000 lá trên màn hình rộng."],
    ["wind", "number", "1", "Strength of the wind. 0 is a still afternoon.", "Sức gió. 0 là một buổi trưa đứng gió."],
    ["seed", "number", "7", "A different seed plants the field differently.", "Đổi số này là đổi cách lúa mọc."],
    ["children", "ReactNode", "", "Content shown in front of the field.", "Nội dung nằm phía trước."],
  ],
}
export default body
