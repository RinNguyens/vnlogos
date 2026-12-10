import { BocTham } from "@/bits/boc-tham"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _slips: "Giảm 10%, Miễn phí ship, Tặng ly trà đá, Chúc may mắn lần sau", label: "BỐC THĂM", width: 180, color: "#c8201a" }

const list = (x: string) => x.split(",").map((s) => s.trim()).filter(Boolean)

const body: Body = {
  origin: ["A cardboard box wrapped in red paper with a hole cut in the lid turns up at every year-end party, school fair and shop opening: you reach in, pull out a folded slip and open it in front of everyone. It is also how teams, exam questions and turns are settled fairly.", "Cái thùng các tông bọc giấy đỏ, khoét một lỗ trên nắp có mặt ở mọi buổi tất niên, hội chợ trường hay ngày khai trương: thò tay vào, rút một lá thăm gấp đôi rồi mở ra trước mặt mọi người. Chia đội, bốc đề thi, xếp lượt cũng nhờ nó mà công bằng."],
  defaults,
  controls: [
    { k: "_slips", type: "text", label: ["Slips, separated by commas", "Các lá thăm, cách nhau bằng dấu phẩy"] },
    { k: "label", type: "text", label: ["Words on the box", "Chữ trên thùng"] },
    { k: "width", type: "range", min: 120, max: 260, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "color", type: "color", label: ["Box", "Màu thùng"], options: ["#c8201a", "#1f5a8a", "#2f6b3c", "#7a1f3d"] },
  ],
  Demo: ({ v, small }) => <BocTham slips={list(str(v._slips))} label={str(v.label)} width={small ? 132 : num(v.width)} color={str(v.color)} />,
  usage: (v) => code("BocTham", "boc-tham", tag("BocTham", v, defaults, [], [`slips={${JSON.stringify(list(str(v._slips)))}}`, "onDraw={(slip) => setPrize(slip)}"])),
  props: [
    ["slips", "string[]", "", "What is written on the slips in the box.", "Nội dung các lá thăm trong thùng."],
    ["onDraw", "(slip: string, index: number) => void", "", "Called with the slip that came out and its index.", "Được gọi với lá thăm vừa bốc và vị trí của nó."],
    ["label", "string", '"BỐC THĂM"', "The words on the front of the box.", "Chữ trên mặt trước thùng."],
    ["width", "number", "180", "Width in px. The whole thing is a little taller than wide.", "Bề ngang tính bằng px. Chiều cao nhỉnh hơn một chút."],
    ["color", "string", '"#c8201a"', "Colour of the box.", "Màu thùng."],
    ["gold", "string", '"#f2c462"', "Colour of the lettering and the trim.", "Màu chữ và đường viền."],
    ["paper", "string", '"#fffaf0"', "Colour of the slip of paper.", "Màu lá thăm."],
  ],
}
export default body
