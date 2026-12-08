import { ThoCam } from "@/bits/tho-cam"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { seed: 3, cell: 6, colors: "taynguyen" }

const body: Body = {
  origin: ["Brocade in the highlands is woven on a loom the weaver straps to her own back, and the pattern is counted thread by thread, so every motif is made of small squares. A cloth is read as bands: a wide band of diamonds or hooks with narrow borders on both sides. A pixel grid is the same thing on a screen.", "Thổ cẩm vùng cao dệt trên khung cửi buộc vào lưng người dệt, hoa văn đếm từng sợi mà thành, nên hình nào cũng ghép từ những ô vuông nhỏ. Tấm vải đọc theo từng dải: một dải lớn quả trám hay móc câu, hai bên là các đường viền hẹp. Lưới điểm ảnh trên màn hình cũng chính là thứ ấy."],
  defaults,
  controls: [
    { k: "colors", type: "chips", label: ["Palette", "Bảng màu"], options: [["taynguyen", "Tây Nguyên"], ["taybac", "Tây Bắc"], ["cham", "Chăm"]] },
    { k: "seed", type: "range", min: 1, max: 60, step: 1, label: ["Seed", "Hạt giống"] },
    { k: "cell", type: "range", min: 3, max: 12, step: 1, unit: " px", label: ["Size of a cell", "Cỡ ô dệt"] },
  ],
  Demo: ({ v, small }) => (
    <ThoCam seed={num(v.seed)} cell={small ? 3 : num(v.cell)} colors={str(v.colors)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("ThoCam", "tho-cam", tag("ThoCam", v, defaults, [], ["style={{ minHeight: 360 }}"])),
  props: [
    ["seed", "number", "3", "A different seed weaves a different cloth.", "Đổi hạt giống là ra một tấm vải khác."],
    ["cell", "number", "6", "Size of one woven cell, in px.", "Cỡ một ô dệt, tính bằng px."],
    ["colors", 'string[] | "taynguyen" | "taybac" | "cham"', '"taynguyen"', "Ground and pattern threads, or the name of a built-in palette.", "Màu nền và các màu chỉ, hoặc tên một bảng màu có sẵn."],
    ["children", "ReactNode", "", "Content laid over the cloth.", "Nội dung đặt trên tấm vải."],
  ],
}
export default body
