import { RuongMuoi } from "@/bits/ruong-muoi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { rows: 6, cols: 7, cones: 0.55, shimmer: 7, sky: "#6c8fb6" }

const body: Body = {
  origin: ["Along the coast salt is made by letting seawater dry in shallow pans, then raking the crystals into heaps before they are carried off. The flat mirror of the pans gives a page a wide, calm horizon.", "Dọc bờ biển, diêm dân dẫn nước biển vào ô, phơi cho kết tinh rồi cào muối thành đụn trước khi gánh về. Mặt ruộng phẳng như gương cho trang web một đường chân trời rộng và yên."],
  defaults,
  fill: true,
  stage: "text-[#2b2622]",
  controls: [
    { k: "rows", type: "range", min: 3, max: 10, step: 1, label: ["Rows of pans", "Số hàng ô"] },
    { k: "cols", type: "range", min: 3, max: 12, step: 1, label: ["Pans across", "Số ô theo bề ngang"] },
    { k: "cones", type: "range", min: 0, max: 1, step: 0.05, label: ["Pans with salt", "Phần ô có muối"] },
    { k: "shimmer", type: "range", min: 0, max: 20, step: 1, unit: " s", label: ["Shimmer every (0 is off)", "Vệt nắng mỗi (0 là tắt)"] },
    { k: "sky", type: "color", label: ["Sky", "Màu trời"], options: ["#6c8fb6", "#8a7fb0", "#3f6f8f", "#b9856f"] },
  ],
  Demo: ({ v, small }) => <RuongMuoi rows={small ? Math.min(5, num(v.rows)) : num(v.rows)} cols={small ? Math.min(5, num(v.cols)) : num(v.cols)} cones={num(v.cones)} shimmer={num(v.shimmer)} sky={str(v.sky)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("RuongMuoi", "ruong-muoi", tag("RuongMuoi", v, defaults, [], ["className=\"min-h-96\""], "<h1>Sa Huỳnh</h1>")),
  props: [
    ["rows", "number", "6", "Rows of pans from the horizon to the near edge.", "Số hàng ô từ chân trời về phía người xem."],
    ["cols", "number", "7", "Pans across.", "Số ô theo bề ngang."],
    ["sky", "string", '"#6c8fb6"', "Colour of the sky at the top.", "Màu trời ở phía trên."],
    ["glow", "string", '"#f8d6b3"', "Light at the horizon. The water mirrors both.", "Ánh sáng ở chân trời. Mặt nước soi lại cả hai màu."],
    ["salt", "string", '"#fbfaf4"', "Colour of the salt.", "Màu muối."],
    ["bank", "string", '"#473d36"', "Colour of the earth banks between the pans.", "Màu bờ đất giữa các ô."],
    ["cones", "number", "0.55", "Share of the pans that hold cones of salt, 0 to 1.", "Phần ô có đụn muối, từ 0 đến 1."],
    ["shimmer", "number", "7", "Seconds between two shimmers. 0 turns them off.", "Số giây giữa hai vệt nắng. 0 là tắt."],
    ["seed", "number", "4", "A different seed heaps the salt differently.", "Seed khác thì muối vun khác."],
    ["children", "ReactNode", "", "Content shown in front of the field.", "Nội dung hiện phía trước ruộng muối."],
  ],
}
export default body
