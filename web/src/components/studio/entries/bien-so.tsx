import { BienSo, type BienSoKind } from "@/bits/bien-so"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "30A-123.45", kind: "private", _lines: "1", width: 260 }

const body: Body = {
  origin: ["In Vietnam the colour of a plate says who the vehicle belongs to: white with black characters for private owners, yellow for commercial transport, blue with white characters for state bodies. Motorbikes carry a squarer plate with the number on two lines. The format is familiar enough to carry an order code, a version number or a table number.", "Ở Việt Nam, nhìn màu biển là biết xe của ai: nền trắng chữ đen là xe cá nhân, nền vàng là xe kinh doanh vận tải, nền xanh chữ trắng là xe cơ quan nhà nước. Xe máy thì gắn biển vuông hơn, số chia làm hai hàng. Kiểu trình bày này quen mắt đến mức đem ra ghi mã đơn hàng, số phiên bản hay số bàn đều hợp."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text", "Nội dung biển"] },
    { k: "kind", type: "chips", label: ["Kind", "Loại biển"], options: [["private", "White", "Trắng"], ["commercial", "Yellow", "Vàng"], ["state", "Blue", "Xanh"]] },
    { k: "_lines", type: "chips", label: ["Layout", "Kiểu biển"], options: [["1", "One line", "Một hàng"], ["2", "Two lines", "Hai hàng"]] },
    { k: "width", type: "range", min: 140, max: 420, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
  ],
  Demo: ({ v, small }) => {
    const two = v._lines === "2"
    return <BienSo text={str(v.text)} kind={str(v.kind) as BienSoKind} lines={two ? 2 : 1} width={small ? (two ? 120 : 190) : two ? Math.min(num(v.width), 300) : num(v.width)} />
  },
  usage: (v) => code("BienSo", "bien-so", tag("BienSo", v, defaults, ["text"], v._lines === "2" ? ["lines={2}"] : [])),
  props: [
    ["text", "string", '"30A-123.45"', "What the plate says. Use a made-up number.", "Chữ trên biển. Nhớ dùng số bịa."],
    ["kind", '"private" | "commercial" | "state"', '"private"', "White (private), yellow (commercial) or blue (state).", "Trắng (xe cá nhân), vàng (xe kinh doanh) hoặc xanh (xe cơ quan)."],
    ["lines", "1 | 2", "1", "1 for the long plate of a car, 2 for the two-line plate of a motorbike.", "1 là biển dài của ô tô, 2 là biển hai hàng như xe máy."],
    ["width", "number", "260", "Width in px. The height follows.", "Bề ngang tính bằng px, chiều cao tự theo."],
    ["plate", "string", "", "Override the colour of the plate.", "Tự chọn màu nền biển."],
    ["ink", "string", "", "Override the colour of the characters and the border.", "Tự chọn màu chữ và viền."],
    ["ariaLabel", "string", "", 'What a screen reader says. Defaults to "Biển số" and the text.', 'Câu trình đọc màn hình đọc. Mặc định là "Biển số" kèm nội dung.'],
  ],
}
export default body
