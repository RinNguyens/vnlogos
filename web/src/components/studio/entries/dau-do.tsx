import { DauDo } from "@/bits/dau-do"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "ĐÃ THANH TOÁN", size: 30, tilt: -8, wear: 0.4, frame: "double" }

const body: Body = {
  origin: ["Paperwork in Vietnam is not finished until it has been stamped in red. Besides the round seal of the organisation, every office keeps a tray of rectangular rubber stamps for the state of a document: paid, urgent, copy, received. On a page the same stamp marks an order, an invoice or a ticket more firmly than a coloured badge.", "Giấy tờ ở Việt Nam chưa có dấu đỏ thì coi như chưa xong. Ngoài con dấu tròn của cơ quan, bàn văn thư nào cũng có một khay dấu chữ nhật để đóng tình trạng văn bản: đã thanh toán, khẩn, bản sao, đã nhận. Đưa lên web, con dấu ấy đánh dấu một đơn hàng, hoá đơn hay tấm vé chắc tay hơn hẳn một cái nhãn màu."],
  defaults,
  stage: "bg-[#f4efe3] text-[#2b241c]",
  controls: [
    { k: "_text", type: "chips", label: ["Words", "Chữ trên dấu"], options: [["ĐÃ THANH TOÁN", "ĐÃ THANH TOÁN"], ["KHẨN", "KHẨN"], ["BẢN SAO", "BẢN SAO"], ["ĐÃ NHẬN", "ĐÃ NHẬN"]] },
    { k: "size", type: "range", min: 16, max: 48, step: 1, unit: " px", label: ["Size", "Cỡ chữ"] },
    { k: "tilt", type: "range", min: -20, max: 20, step: 1, unit: "°", label: ["Tilt", "Độ lệch"] },
    { k: "wear", type: "range", min: 0, max: 1, step: 0.05, label: ["Worn ink", "Mực mòn"] },
    { k: "frame", type: "chips", label: ["Frame", "Khung"], options: [["double", "Double", "Viền đôi"], ["single", "Single", "Viền đơn"], ["none", "None", "Không khung"]] },
  ],
  Demo: ({ v, small }) => (
    <DauDo key={`${str(v._text)}${str(v.frame)}`} size={small ? 20 : num(v.size)} tilt={num(v.tilt)} wear={num(v.wear)} frame={str(v.frame) as "double" | "single" | "none"} sub={v._text === "ĐÃ THANH TOÁN" ? "Ngày 05.12.2026" : undefined}>
      {str(v._text)}
    </DauDo>
  ),
  usage: (v) => code("DauDo", "dau-do", tag("DauDo", v, defaults, [], v._text === "ĐÃ THANH TOÁN" ? ['sub="Ngày 05.12.2026"'] : [], str(v._text))),
  props: [
    ["children", "ReactNode", "", "The words on the stamp. They are set in capitals.", "Chữ trên dấu. Luôn in hoa."],
    ["sub", "ReactNode", "", "A smaller second line: a date, a name, a number.", "Dòng thứ hai nhỏ hơn: ngày, tên, số."],
    ["size", "number", "30", "Font size of the words in px. Everything else follows it.", "Cỡ chữ tính bằng px. Mọi thứ khác co giãn theo."],
    ["tilt", "number", "-8", "Degrees it rests at.", "Số độ dấu nằm lệch."],
    ["wear", "number", "0.4", "0 prints solid; towards 1 the ink misses more of the paper.", "0 là in đều; càng gần 1 mực càng lỗ chỗ."],
    ["color", "string", '"#c8231c"', "Colour of the ink.", "Màu mực."],
    ["frame", '"double" | "single" | "none"', '"double"', "The box around the words.", "Khung quanh chữ."],
    ["round", "number", "6", "Rounded corners in px.", "Độ bo góc tính bằng px."],
    ["seed", "number", "4", "A different seed wears the ink in different places.", "Đổi seed thì mực mòn ở chỗ khác."],
    ["multiply", "boolean", "true", "Print with multiply so the paper shows through. Turn it off on a dark ground.", "In kiểu multiply để thấy giấy bên dưới. Trên nền tối thì tắt đi."],
    ["inView", "boolean", "true", "Press when it scrolls into view, or straight away.", "Đóng dấu khi cuộn tới, hoặc đóng ngay."],
    ["ariaLabel", "string", "", "What a screen reader says. Defaults to the words if they are plain text.", "Câu trình đọc màn hình đọc. Mặc định là chữ trên dấu nếu đó là chữ thường."],
  ],
}
export default body
