import { CongTo } from "@/bits/cong-to"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 3482.6, rate: 1.2, width: 220, plate: "#ece7d8" }

const body: Body = {
  origin: ["A meter like this hangs by the door of every house or in a row on the pole outside, and once a month someone comes to read it. Everyone has watched the disc: barely moving with the lights off, racing when the air conditioner and the kettle are on together.", "Nhà nào cũng có một chiếc công tơ như thế treo cạnh cửa hoặc nằm thành dãy trên cột điện ngoài ngõ, mỗi tháng có người đến ghi số. Ai cũng từng đứng nhìn cái đĩa: tắt hết đèn thì nó gần như đứng yên, bật điều hoà với ấm siêu tốc cùng lúc là nó quay tít."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 9999, step: 0.1, unit: " kWh", label: ["Reading", "Chỉ số"] },
    { k: "rate", type: "range", min: 0, max: 8, step: 0.1, unit: " kW", label: ["Power in use", "Công suất đang dùng"] },
    { k: "width", type: "range", min: 160, max: 320, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "plate", type: "color", label: ["Faceplate", "Màu mặt số"], options: ["#ece7d8", "#dfe6e4", "#f1e2b8", "#e8e8e8"] },
  ],
  Demo: ({ v, small }) => <CongTo value={num(v.value)} rate={num(v.rate)} width={small ? 128 : num(v.width)} plate={str(v.plate)} />,
  usage: (v) => code("CongTo", "cong-to", tag("CongTo", v, defaults, ["value"])),
  props: [
    ["value", "number", "", "The reading in kWh. The red drum on the right counts tenths.", "Chỉ số tính bằng kWh. Ô đỏ bên phải là số lẻ phần mười."],
    ["rate", "number", "1.2", "Power being drawn, in kW: it sets how fast the disc turns. 0 stops it.", "Công suất đang dùng tính bằng kW, quyết định đĩa quay nhanh hay chậm. 0 thì đĩa đứng."],
    ["width", "number", "220", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì co theo."],
    ["label", "string", '"CÔNG TƠ ĐIỆN 1 PHA"', "The line printed across the top of the faceplate.", "Dòng chữ in trên cùng của mặt số."],
    ["plate", "string", '"#ece7d8"', "Colour of the faceplate.", "Màu mặt số."],
    ["color", "string", '"#211e1c"', "Colour of the case.", "Màu vỏ."],
  ],
}
export default body
