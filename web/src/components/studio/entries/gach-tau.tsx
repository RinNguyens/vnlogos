import { GachTau } from "@/bits/gach-tau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 60, color: "#b3522e", wear: 0.5, sheen: 0.5, seed: 2 }

const body: Body = {
  origin: ["Gạch tàu, the square unglazed terracotta tile, floors the verandas, courtyards and temple yards of the south and the old houses of Hội An. No two come out of the kiln quite the same colour, and years of sweeping give them a soft shine.", "Gạch tàu, loại gạch vuông bằng đất nung không tráng men, lát hiên nhà, sân nhà, sân đình sân chùa ở miền Nam và trong những ngôi nhà cổ ở Hội An. Không có hai viên ra lò cùng một màu, và quét mãi qua năm tháng thì mặt gạch lên nước bóng."],
  defaults,
  fill: true,
  stage: "text-[#fbeee0]",
  controls: [
    { k: "size", type: "range", min: 30, max: 120, step: 2, unit: " px", label: ["Size of a tile", "Cỡ viên gạch"] },
    { k: "color", type: "color", label: ["Clay", "Màu đất"], options: ["#b3522e", "#c0673a", "#9c3f26", "#c98a55"] },
    { k: "wear", type: "range", min: 0, max: 1, step: 0.05, label: ["Wear", "Độ cũ"] },
    { k: "sheen", type: "range", min: 0, max: 1, step: 0.05, label: ["Sheen", "Độ bóng"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Seed", "Hạt giống"] },
  ],
  Demo: ({ v, small }) => <GachTau size={small ? 34 : num(v.size)} color={str(v.color)} wear={num(v.wear)} sheen={num(v.sheen)} seed={num(v.seed)} joint={small ? 2 : 3} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("GachTau", "gach-tau", tag("GachTau", v, defaults, [], ["className=\"min-h-96\""], "<h1>Sân nhà</h1>")),
  props: [
    ["size", "number", "60", "Size of one tile, in px.", "Cỡ một viên gạch, tính bằng px."],
    ["color", "string", '"#b3522e"', "Colour of the clay.", "Màu đất nung."],
    ["grout", "string", '"#4b382c"', "Colour of the joints.", "Màu mạch vữa."],
    ["joint", "number", "3", "Width of the joints, in px.", "Độ rộng mạch, tính bằng px."],
    ["wear", "number", "0.5", "How worn and uneven the tiles are, 0 to 1.", "Gạch cũ và lệch màu cỡ nào, từ 0 đến 1."],
    ["sheen", "number", "0.5", "Strength of the sheen, 0 to 1.", "Độ bóng của mặt gạch, từ 0 đến 1."],
    ["seed", "number", "2", "A different seed fires a different floor.", "Đổi số này thì ra một nền gạch khác."],
    ["follow", "boolean", "true", "The sheen moves towards the pointer.", "Vệt bóng đi theo con trỏ."],
    ["children", "ReactNode", "", "Content laid over the floor.", "Nội dung đặt lên trên nền gạch."],
  ],
}
export default body
