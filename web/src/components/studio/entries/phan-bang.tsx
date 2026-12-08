import { PhanBang } from "@/bits/phan-bang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Thứ hai, ngày 7 tháng 12", speed: 70, dry: 0.5, color: "#f3f0e4", loop: true }

const body: Body = {
  origin: ["Every school day in Vietnam starts with the date written in chalk at the top of the board. The dry squeak, the broken line and the dust on the teacher's sleeve are things a whole country remembers, which makes chalk a warm way to bring in a heading.", "Buổi học nào ở Việt Nam cũng bắt đầu bằng dòng thứ ngày tháng viết phấn ở góc bảng. Tiếng phấn rít, nét chữ đứt quãng và bụi phấn bám trên tay áo thầy cô là thứ ai đi học cũng nhớ, nên viết phấn là một cách ấm áp để đưa một dòng tiêu đề lên trang."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text", "Dòng chữ"] },
    { k: "speed", type: "range", min: 30, max: 200, step: 10, unit: " ms", label: ["Time per letter", "Thời gian mỗi chữ"] },
    { k: "dry", type: "range", min: 0, max: 1, step: 0.1, label: ["Dryness", "Độ khô của phấn"] },
    { k: "color", type: "color", label: ["Chalk", "Màu phấn"], options: ["#f3f0e4", "#f6dc7a", "#f2a7b8", "#9fd3ef"] },
    { k: "loop", type: "check", label: ["Write again", "Viết lại"] },
  ],
  Demo: ({ v, small }) => (
    <PhanBang text={str(v.text)} speed={num(v.speed)} dry={num(v.dry)} color={str(v.color)} loop={v.loop === true}
      style={{ fontSize: small ? 19 : 40, width: small ? "86%" : "min(86%, 640px)" }} />
  ),
  usage: (v) => code("PhanBang", "phan-bang", tag("PhanBang", v, defaults, ["text"], ["style={{ fontSize: 40 }}"])),
  props: [
    ["text", "string", "", "What gets written. A line break in the text starts a new line on the board.", "Dòng chữ cần viết. Xuống dòng trong chuỗi thì trên bảng cũng xuống dòng."],
    ["speed", "number", "70", "Milliseconds per letter.", "Số mili giây cho mỗi chữ cái."],
    ["color", "string", '"#f3f0e4"', "Colour of the chalk.", "Màu phấn."],
    ["board", "string", '"#24382f"', 'Colour of the board. "transparent" writes on whatever is behind.', 'Màu bảng. Để "transparent" thì viết thẳng lên nền phía sau.'],
    ["frame", "string", '"#7b5232"', 'Colour of the wooden frame. "" for no frame.', 'Màu khung gỗ. Để "" thì không có khung.'],
    ["dry", "number", "0.5", "0 writes a full line; towards 1 the chalk skips more.", "0 là nét đầy; càng gần 1 phấn càng khô, nét càng đứt."],
    ["loop", "boolean", "false", "Wipe and write again once it is done.", "Viết xong thì xoá đi viết lại."],
    ["pause", "number", "2600", "Milliseconds the finished board stays before it is written again.", "Số mili giây bảng đứng yên trước khi viết lại."],
  ],
}
export default body
