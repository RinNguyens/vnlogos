import { DenLong, DEN_LONG_COLORS } from "@/bits/den-long"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { rows: 3, size: 64, sway: 1, seed: 4, _palette: "all" }
const PALETTES: Record<string, string[]> = {
  all: DEN_LONG_COLORS,
  warm: ["#d8262c", "#f1a21a", "#e8632a", "#d8262c", "#c92a6d"],
  cool: ["#2d5fae", "#2f8f5b", "#7d3aa0", "#1f7f86", "#c92a6d"],
}

const body: Body = {
  origin: ["In Hội An the lantern shops hang their stock over the street, so at night whole lanes are roofed with silk on bamboo frames: round, garlic-shaped, long, faceted. On the 14th of each lunar month the old town turns its street lights down and the lanterns light the way, which is the mood this background is after.", "Ở Hội An, các tiệm đèn lồng treo hàng ra tận lòng phố, nên tối xuống cả con đường như có một mái lụa căng trên khung tre: đèn tròn, đèn củ tỏi, đèn dài, đèn nhiều cạnh. Ngày 14 âm lịch hằng tháng, phố cổ tắt bớt đèn điện cho đèn lồng soi đường, và tấm nền này muốn giữ đúng cái không khí ấy."],
  defaults,
  controls: [
    { k: "rows", type: "range", min: 1, max: 4, step: 1, label: ["Rows of lanterns", "Số dãy đèn"] },
    { k: "size", type: "range", min: 40, max: 96, step: 4, unit: " px", label: ["Size of the near ones", "Cỡ đèn dãy gần"] },
    { k: "sway", type: "range", min: 0, max: 2, step: 0.1, label: ["Wind", "Gió"] },
    { k: "_palette", type: "chips", label: ["Silk", "Màu lụa"], options: [["all", "Every colour", "Đủ màu"], ["warm", "Red and gold", "Đỏ vàng"], ["cool", "Blue and green", "Xanh tím"]] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["How they hang", "Cách treo"] },
  ],
  Demo: ({ v, small }) => (
    <DenLong rows={small ? Math.min(2, num(v.rows)) : num(v.rows)} size={small ? 38 : num(v.size)} sway={num(v.sway)} seed={num(v.seed)} colors={PALETTES[str(v._palette)]} height={small ? 160 : 320} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  stage: "bg-[#0c0a16]",
  usage: (v) => code("DenLong", "den-long", tag("DenLong", v, defaults, [], [...(v._palette === "all" ? [] : [`colors={${JSON.stringify(PALETTES[str(v._palette)])}}`]), 'className="h-96"'])),
  props: [
    ["rows", "number", "3", "How many rows of lanterns, from the far end of the street to the near one.", "Số dãy đèn, từ cuối phố ra tới gần."],
    ["size", "number", "64", "Width in px of a lantern in the nearest row.", "Bề ngang một chiếc đèn ở dãy gần nhất, tính bằng px."],
    ["colors", "string[]", "DEN_LONG_COLORS", "Silk colours, picked at random for each lantern.", "Các màu lụa, mỗi chiếc đèn bốc ngẫu nhiên một màu."],
    ["sway", "number", "1", "0 hangs still, 1 is an evening breeze, 2 is a gusty night.", "0 là đứng yên, 1 là gió chiều nhẹ, 2 là đêm gió lớn."],
    ["seed", "number", "4", "A different seed hangs the lanterns differently.", "Đổi số này là đổi cách treo đèn."],
    ["height", "number", "320", "The least height in px. It grows with its container or its content.", "Bề cao tối thiểu, tính bằng px. Khung lớn hơn hay nội dung dài hơn thì nó cao theo."],
    ["background", "string", "night gradient", 'CSS background behind the lanterns. "transparent" lets the page show through.', 'Nền phía sau đèn, viết theo CSS. Để "transparent" thì thấy nền trang.'],
    ["wire", "string", '"rgb(255 230 190 / .35)"', "Colour of the wires and strings.", "Màu dây căng và dây treo đèn."],
    ["children", "ReactNode", "", "Content shown in front of the lanterns.", "Nội dung nằm phía trước dãy đèn."],
  ],
}
export default body
