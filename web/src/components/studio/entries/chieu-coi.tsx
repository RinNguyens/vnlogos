import { ChieuCoi } from "@/bits/chieu-coi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { strand: 4, warp: 16, border: true, color: "#d8c48e", _dye: "do-xanh" }

const DYES: Record<string, [string, string]> = { "do-xanh": ["#b3332b", "#2e7a55"], "tim-vang": ["#6b3a7a", "#c99a2a"], "xanh-do": ["#27506b", "#b3332b"] }

const body: Body = {
  origin: ["A sedge mat is what a Vietnamese family sleeps on, eats on and spreads out for guests. It is woven on a simple loom from split sedge over jute threads, and the ends are finished with a few stripes of dyed sedge.", "Chiếu cói là thứ cả nhà nằm ngủ, ngồi ăn cơm và trải ra mời khách. Chiếu dệt trên khung đơn giản, sợi cói chẻ đan qua sợi đay, hai đầu điểm vài sọc cói nhuộm màu."],
  defaults,
  controls: [
    { k: "strand", type: "range", min: 2, max: 8, step: 0.5, unit: " px", label: ["Strand", "Cỡ sợi cói"] },
    { k: "warp", type: "range", min: 8, max: 32, step: 2, unit: " px", label: ["Warp spacing", "Khoảng cách sợi đay"] },
    { k: "_dye", type: "chips", label: ["Dyes", "Màu nhuộm"], options: [["do-xanh", "Red and green", "Đỏ, xanh"], ["tim-vang", "Purple and yellow", "Tím, vàng"], ["xanh-do", "Blue and red", "Lam, đỏ"]] },
    { k: "border", type: "check", label: ["Border at the ends", "Hoa văn hai đầu"] },
    { k: "color", type: "color", label: ["Sedge", "Màu cói"], options: ["#d8c48e", "#c9b06f", "#e6dab0", "#b9a878"] },
  ],
  Demo: ({ v, small }) => <ChieuCoi strand={small ? 2.5 : num(v.strand)} warp={small ? 10 : num(v.warp)} border={v.border === true} color={str(v.color)} stripes={DYES[str(v._dye)]} style={{ position: "absolute", inset: 0 }} />,
  fill: true,
  usage: (v) => code("ChieuCoi", "chieu-coi", tag("ChieuCoi", v, defaults, [], [...(v._dye === defaults._dye ? [] : [`stripes={${JSON.stringify(DYES[str(v._dye)])}}`]), 'className="min-h-96"'])),
  props: [
    ["color", "string", '"#d8c48e"', "Colour of the dry sedge.", "Màu cói khô."],
    ["stripes", "[string, string]", '["#b3332b", "#2e7a55"]', "The two dyes of the border.", "Hai màu nhuộm của phần hoa văn."],
    ["strand", "number", "4", "Thickness of one sedge strand in px.", "Cỡ một sợi cói, tính bằng px."],
    ["warp", "number", "16", "Distance between two warp threads in px.", "Khoảng cách giữa hai sợi đay, tính bằng px."],
    ["border", "boolean", "true", "Weave the border at the top and bottom ends.", "Dệt hoa văn ở hai đầu chiếu."],
    ["seed", "number", "1", "A different seed tints different strands.", "Đổi số này thì những sợi cói đậm nhạt đổi chỗ."],
    ["children", "ReactNode", "", "Content laid on the mat.", "Nội dung đặt trên chiếu."],
  ],
}
export default body
