import { DapNo } from "@/bits/dap-no"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "Đạp nổ máy", kicks: 3, size: 40, light: "#ffd34d" }

const body: Body = {
  origin: ["An old underbone with a tired battery is started with the kick lever, and on a cold morning it rarely catches the first time: a cough, a puff of smoke, another kick. Asking for a few presses turns a call to action into a small game, for a launch or a first run.", "Chiếc xe số cũ, bình yếu thì phải đạp cần mới nổ, mà sáng trời lạnh ít khi đạp một phát ăn ngay: khục một tiếng, phì ít khói, lại đạp. Bắt người ta bấm mấy lần biến nút kêu gọi hành động thành một trò nho nhỏ, hợp cho lúc ra mắt hay lần chạy đầu tiên."],
  defaults,
  controls: [
    { k: "_text", type: "text", label: ["Label", "Chữ trên nút"] },
    { k: "kicks", type: "range", min: 1, max: 6, step: 1, label: ["Kicks to start", "Đạp mấy lần thì nổ"] },
    { k: "size", type: "range", min: 28, max: 72, step: 2, unit: " px", label: ["Size", "Cỡ xe"] },
    { k: "light", type: "color", label: ["Headlight", "Màu đèn pha"], options: ["#ffd34d", "#ffffff", "#ff8a3c", "#8fd3ff"] },
  ],
  Demo: ({ v, small }) => (
    <DapNo kicks={num(v.kicks)} size={small ? 30 : num(v.size)} light={str(v.light)} style={small ? { fontSize: 13 } : undefined}>{str(v._text)}</DapNo>
  ),
  usage: (v) => code("DapNo", "dap-no", tag("DapNo", v, defaults, [], ["onStart={() => launch()}"], str(v._text))),
  props: [
    ["children", "ReactNode", '"Đạp nổ máy"', "The label while the engine is off.", "Chữ trên nút lúc máy chưa nổ."],
    ["runningLabel", "ReactNode", '"Máy nổ rồi"', "The label once it is running.", "Chữ trên nút khi máy đã nổ."],
    ["kicks", "number", "3", "How many kicks it takes to catch.", "Đạp mấy lần thì máy nổ."],
    ["onStart", "() => void", "", "Called when the engine catches.", "Được gọi khi máy nổ."],
    ["onStop", "() => void", "", "Called when a running engine is switched off.", "Được gọi khi tắt máy."],
    ["size", "number", "40", "Height of the motorbike in px.", "Chiều cao chiếc xe, tính bằng px."],
    ["light", "string", '"#ffd34d"', "Colour of the headlight once the engine runs.", "Màu đèn pha khi máy đã nổ."],
    ["disabled", "boolean", "false", "No kicking.", "Khoá, không đạp được."],
  ],
}
export default body
