import { ThuyenGiay } from "@/bits/thuyen-giay"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 40, height: 64, water: "#3f9ac2" }

const body: Body = {
  origin: ["After a downpour the gutter along the lane becomes a stream, and children fold boats from old exercise-book pages to race on it. A boat carried from one end to the other is a progress bar that people watch instead of ignoring.", "Sau cơn mưa rào, rãnh nước dọc con ngõ thành một dòng suối, lũ trẻ xé vở cũ gấp thuyền thả thi. Một chiếc thuyền trôi từ đầu này sang đầu kia là một thanh tiến độ người ta muốn nhìn theo chứ không lờ đi."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 100, step: 1, unit: "%", label: ["Progress", "Tiến độ"] },
    { k: "height", type: "range", min: 40, max: 110, step: 2, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "water", type: "color", label: ["Water", "Màu nước"], options: ["#3f9ac2", "#4fae9a", "#7f8fa6", "#b08a55"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ width: "100%", maxWidth: small ? 220 : 460, padding: small ? "0 12px" : "0 24px" }}>
      <ThuyenGiay value={num(v.value)} height={small ? 48 : num(v.height)} water={str(v.water)} />
    </div>
  ),
  usage: (v) => code("ThuyenGiay", "thuyen-giay", tag("ThuyenGiay", v, defaults, ["value"])),
  props: [
    ["value", "number", "40", "How far the boat has come, from 0 to max.", "Thuyền đã đi được bao xa, từ 0 đến max."],
    ["max", "number", "100", "The value at the far bank.", "Giá trị ở bờ bên kia."],
    ["height", "number", "64", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["water", "string", '"#3f9ac2"', "Colour of the water.", "Màu nước."],
    ["paper", "string", '"#fffdf6"', "Colour of the paper.", "Màu giấy."],
    ["label", "string", '"Tiến độ"', "What a screen reader calls the bar.", "Tên thanh tiến độ cho trình đọc màn hình."],
  ],
}
export default body
