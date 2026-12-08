import { DanCo } from "@/bits/dan-co"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { birds: 9, every: 4, speed: 1, size: 26 }

const body: Body = {
  origin: ["White egrets over the paddies at the end of the day are in half the lullabies of Vietnam: con cò bay lả bay la. A flock that only passes now and then keeps a page alive without asking for attention.", "Cánh cò trắng bay qua đồng lúc chiều xuống có trong không biết bao nhiêu câu ru: con cò bay lả bay la. Một đàn cò chỉ thỉnh thoảng bay ngang giúp trang có sức sống mà không giành sự chú ý."],
  defaults,
  fill: true,
  stage: "bg-[linear-gradient(#2c4a63,#8fae9c_78%,#5d7f4f_78%)] text-[#fbfaf3]",
  controls: [
    { k: "birds", type: "range", min: 1, max: 21, step: 1, label: ["Birds in a flock", "Số cò trong đàn"] },
    { k: "every", type: "range", min: 0, max: 20, step: 1, unit: " s", label: ["Empty sky between flocks", "Trời trống giữa hai đàn"] },
    { k: "speed", type: "range", min: 0.3, max: 3, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "size", type: "range", min: 12, max: 60, step: 2, unit: " px", label: ["Size of a bird", "Cỡ con cò"] },
  ],
  Demo: ({ v, small }) => <DanCo birds={small ? Math.min(7, num(v.birds)) : num(v.birds)} every={num(v.every)} speed={num(v.speed)} size={small ? 15 : num(v.size)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("DanCo", "dan-co", tag("DanCo", v, defaults, [], ["className=\"min-h-96 bg-sky-900 text-white\""], "<h1>Chiều quê</h1>")),
  props: [
    ["birds", "number", "9", "Birds in a flock.", "Số cò trong một đàn."],
    ["every", "number", "4", "Seconds of empty sky between two flocks.", "Số giây trời trống giữa hai đàn."],
    ["speed", "number", "1", "How fast they fly.", "Cò bay nhanh cỡ nào."],
    ["size", "number", "26", "Length of a bird in px.", "Chiều dài một con cò, tính bằng px."],
    ["color", "string", "", "Colour of the birds. Defaults to the text colour.", "Màu cò. Mặc định theo màu chữ."],
    ["beak", "string", '"#e8b53a"', "Colour of the beak.", "Màu mỏ."],
    ["children", "ReactNode", "", "Content shown in front of the sky.", "Nội dung hiện phía trước bầu trời."],
  ],
}
export default body
