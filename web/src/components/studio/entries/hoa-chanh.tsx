import { HoaChanh } from "@/bits/hoa-chanh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { scale: 64, bar: 0.1, color: "#9a3324", petal: "#d9a640" }

const body: Body = {
  origin: ["Hoa chanh, the lemon flower, is the lattice on the upper panels of doors and screens in temples, communal houses and old timber houses. Slats cross on the diagonal and a small four-petal flower covers each joint, so the panel lets air and light through and still looks finished. Red lacquer with gilded flowers is the classic dress.", "Ô hoa chanh là kiểu chấn song ở phần trên cánh cửa, vách ngăn trong đình chùa và nhà gỗ xưa. Nan gỗ đan chéo, mỗi mộng nối được che bằng một bông hoa bốn cánh, nên tấm cửa vừa thoáng gió, lấy được sáng mà vẫn kín đáo, chỉn chu. Sơn son thếp vàng là cách hoàn thiện quen thuộc nhất."],
  defaults,
  controls: [
    { k: "scale", type: "range", min: 36, max: 120, step: 4, unit: " px", label: ["Size of a diamond", "Cỡ một ô trám"] },
    { k: "bar", type: "range", min: 0.06, max: 0.16, step: 0.01, label: ["Width of the slats", "Bề rộng nan gỗ"] },
    { k: "color", type: "color", label: ["Slats", "Màu nan"], options: ["#9a3324", "#5b3a22", "#2f4a3a", "#2a2522"] },
    { k: "petal", type: "color", label: ["Flowers", "Màu hoa"], options: ["#d9a640", "#e8dcc6", "#c0553a", "#8fb3a1"] },
  ],
  fill: true,
  Demo: ({ v, small }) => <HoaChanh scale={small ? 40 : num(v.scale)} bar={num(v.bar)} color={str(v.color)} petal={str(v.petal)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("HoaChanh", "hoa-chanh", tag("HoaChanh", v, defaults, [], ['className="min-h-96"'])),
  props: [
    ["scale", "number", "64", "Size of one diamond of the lattice in px.", "Cỡ một ô trám, tính bằng px."],
    ["color", "string", '"#9a3324"', "Colour of the slats.", "Màu nan gỗ."],
    ["petal", "string", '"#d9a640"', "Colour of the flowers.", "Màu hoa."],
    ["ground", "string", '"#1a0d09"', "What shows through the openings.", "Màu phía sau các ô trống."],
    ["bar", "number", "0.1", "Width of a slat as a share of the diamond.", "Bề rộng nan gỗ so với ô trám."],
    ["children", "ReactNode", "", "Content laid over the lattice.", "Nội dung đặt trên nền."],
  ],
}
export default body
