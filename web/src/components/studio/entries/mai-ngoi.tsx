import { MaiNgoi } from "@/bits/mai-ngoi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { kind: "vay-ca", size: 34, moss: 0, age: 0.6, color: "#b5573c" }

const body: Body = {
  origin: ["Fish-scale tiles cover the old houses of the north, and yin-yang tiles, laid alternately face up and face down, cover the roofs of Hội An. No two tiles on an old roof are the same colour any more, and in the rainy season the moss comes back.", "Ngói vảy cá lợp trên những nếp nhà cổ miền Bắc, còn ngói âm dương, viên ngửa viên úp, lợp trên mái phố Hội An. Mái đã cũ thì không còn hai viên nào cùng màu, và cứ tới mùa mưa là rêu lại lên xanh."],
  defaults,
  controls: [
    { k: "kind", type: "chips", label: ["Tile", "Loại ngói"], options: [["vay-ca", "Fish scale", "Vảy cá"], ["am-duong", "Yin-yang", "Âm dương"]] },
    { k: "size", type: "range", min: 18, max: 64, step: 2, unit: " px", label: ["Tile width", "Bề ngang viên ngói"] },
    { k: "age", type: "range", min: 0, max: 1, step: 0.1, label: ["Age", "Độ cũ"] },
    { k: "moss", type: "range", min: 0, max: 1, step: 0.1, label: ["Moss", "Rêu"] },
    { k: "color", type: "color", label: ["Clay", "Màu đất nung"], options: ["#b5573c", "#8f4a38", "#c9703f", "#6b5a52"] },
  ],
  Demo: ({ v, small }) => <MaiNgoi kind={str(v.kind) as "vay-ca"} size={small ? 22 : num(v.size)} age={num(v.age)} moss={num(v.moss)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />,
  fill: true,
  usage: (v) => code("MaiNgoi", "mai-ngoi", tag("MaiNgoi", v, defaults, [], ['className="min-h-96"'])),
  props: [
    ["kind", '"vay-ca" | "am-duong"', '"vay-ca"', "Fish-scale tiles or yin-yang tiles.", "Ngói vảy cá hay ngói âm dương."],
    ["size", "number", "34", "Width of one tile in px.", "Bề ngang một viên ngói, tính bằng px."],
    ["color", "string", '"#b5573c"', "Colour of fired clay.", "Màu đất nung."],
    ["age", "number", "0.6", "0 is a new roof, 1 a very old one.", "0 là mái mới lợp, 1 là mái đã rất cũ."],
    ["moss", "number", "0", "How much moss, 0 to 1.", "Lượng rêu, từ 0 đến 1."],
    ["seed", "number", "1", "A different seed weathers the roof differently.", "Đổi số này thì mái bạc màu theo kiểu khác."],
    ["children", "ReactNode", "", "Content laid over the roof.", "Nội dung đặt trên mái ngói."],
  ],
}
export default body
