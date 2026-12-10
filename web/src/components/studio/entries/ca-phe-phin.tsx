import { CaPhePhin } from "@/bits/ca-phe-phin"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 0.45, _auto: false, pace: 1.5, coffee: "#3b1e0f" }

const body: Body = {
  origin: ["A phin is a small metal filter that sits on the glass and lets the coffee through one drop at a time, often onto a layer of condensed milk. Anyone who has ordered one knows the wait, so it reads at once as something in progress.", "Phin là cái lọc kim loại nhỏ đặt trên miệng ly, cà phê rỉ xuống từng giọt, thường là lên một lớp sữa đặc. Ai từng gọi một ly cũng biết cảm giác ngồi chờ, nên nhìn vào là hiểu ngay có việc đang chạy."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 1, step: 0.05, label: ["Progress", "Tiến độ"] },
    { k: "_auto", type: "check", label: ["No value: just drip", "Không có giá trị: chỉ nhỏ giọt"] },
    { k: "pace", type: "range", min: 0.6, max: 3, step: 0.1, unit: " s", label: ["Seconds between drops", "Mỗi giọt cách nhau"] },
    { k: "coffee", type: "color", label: ["Coffee", "Màu cà phê"], options: ["#3b1e0f", "#5a2f14", "#231209", "#7a4a22"] },
  ],
  Demo: ({ v, small }) => <CaPhePhin value={v._auto ? undefined : num(v.value)} size={small ? 84 : 140} pace={num(v.pace)} coffee={str(v.coffee)} />,
  usage: (v) => code("CaPhePhin", "ca-phe-phin", tag("CaPhePhin", v._auto ? { ...v, value: defaults.value } : v, defaults, v._auto ? [] : ["value"])),
  props: [
    ["value", "number", "", "Progress from 0 to 1. Leave it out for an indeterminate drip.", "Tiến độ từ 0 đến 1. Bỏ trống thì phin chỉ nhỏ giọt, không báo tiến độ."],
    ["size", "number", "120", "Width in px. The drawing is a little under one and a half times as tall.", "Bề ngang tính bằng px. Chiều cao gần gấp rưỡi."],
    ["coffee", "string", '"#3b1e0f"', "Colour of the coffee.", "Màu cà phê."],
    ["milk", "string", '"#f4e4bf"', "Colour of the condensed milk at the bottom.", "Màu lớp sữa đặc dưới đáy."],
    ["metal", "string", '"#c3c7cc"', "Colour of the filter.", "Màu của phin."],
    ["pace", "number", "1.5", "Seconds between drops.", "Số giây giữa hai giọt."],
    ["label", "string", '"Cà phê đang nhỏ giọt"', "What a screen reader calls it.", "Tên mà trình đọc màn hình đọc lên."],
  ],
}
export default body
