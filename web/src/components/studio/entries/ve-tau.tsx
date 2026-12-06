import { VeTau } from "@/bits/ve-tau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { from: "Hà Nội", to: "Sài Gòn", punched: false, width: 380, accent: "#1d5c8a" }

const body: Body = {
  origin: ["A train ticket in Vietnam prints the train, the carriage and the seat next to the two stations, and the conductor punches it on board. The layout already answers what a booking, an event pass or an order confirmation has to say: from where, to where, when, and which place is yours.", "Vé tàu in rõ số tàu, toa, chỗ cạnh tên hai ga, lên tàu thì nhân viên đi soát và bấm lỗ. Bố cục ấy trả lời sẵn những điều một đơn đặt chỗ, vé sự kiện hay xác nhận đơn hàng cần nói: đi từ đâu, đến đâu, lúc nào, chỗ nào là của mình."],
  defaults,
  controls: [
    { k: "from", type: "text", label: ["From", "Ga đi"] },
    { k: "to", type: "text", label: ["To", "Ga đến"] },
    { k: "punched", type: "check", label: ["Punched", "Đã bấm lỗ"] },
    { k: "width", type: "range", min: 240, max: 460, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "accent", type: "color", label: ["Colour", "Màu vé"], options: ["#1d5c8a", "#b3362b", "#2f6b4f", "#7a4a1e"] },
  ],
  Demo: ({ v, small }) => <VeTau from={str(v.from)} to={str(v.to)} punched={v.punched === true} width={small ? 236 : num(v.width)} accent={str(v.accent)} />,
  usage: (v) => code("VeTau", "ve-tau", tag("VeTau", v, defaults, ["from", "to"], ['train="SE1"', 'carriage="5"', 'seat="24"', 'date="12/02/2027"', 'time="21:10"'])),
  props: [
    ["from", "string", '"Hà Nội"', "Departure station.", "Ga đi."],
    ["to", "string", '"Sài Gòn"', "Arrival station.", "Ga đến."],
    ["train", "string", '"SE1"', "Train number.", "Mác tàu."],
    ["carriage", "string", '"5"', "Carriage.", "Số toa."],
    ["seat", "string", '"24"', "Seat or berth.", "Số chỗ."],
    ["date", "string", '"12/02/2027"', "Date of travel, already formatted.", "Ngày đi, đã định dạng sẵn."],
    ["time", "string", '"21:10"', "Departure time, already formatted.", "Giờ tàu chạy, đã định dạng sẵn."],
    ["seatClass", "string", '"Nằm mềm điều hoà"', "The kind of seat, printed along the bottom.", "Loại chỗ, in ở hàng dưới cùng."],
    ["punched", "boolean", "false", "Punch the conductor's hole through the ticket.", "Bấm lỗ soát vé xuyên qua tấm vé."],
    ["width", "number", "380", "Widest it gets, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Vé tự co theo khung chứa."],
    ["accent", "string", '"#1d5c8a"', "Colour of the header band and the train number.", "Màu dải tiêu đề và mác tàu."],
    ["paper", "string", '"#f6efe0"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#22303f"', "Colour of the print.", "Màu mực in."],
  ],
}
export default body
