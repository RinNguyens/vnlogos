import { useState } from "react"
import { DanBau } from "@/bits/dan-bau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultValue: 40, step: 1, height: 84, gourd: "#d39a3a" }

function Demo({ v, small }: { v: Vals; small?: boolean }) {
  const [val, setVal] = useState(num(v.defaultValue))
  return (
    <div className="w-full" style={{ maxWidth: small ? 230 : 460 }}>
      <DanBau key={`${num(v.defaultValue)}-${num(v.step)}`} defaultValue={num(v.defaultValue)} step={num(v.step)} height={small ? 64 : num(v.height)} gourd={str(v.gourd)} onChange={setVal} />
      <div className="mt-2 text-center font-mono text-sm tabular-nums opacity-70">{val}</div>
    </div>
  )
}

const body: Body = {
  origin: ["The đàn bầu has a single string. The player touches it at the harmonic points and bends the pitch with a flexible rod, so one string carries a whole melody. One string and one value is exactly what a slider is.", "Đàn bầu chỉ có một dây. Người chơi chạm vào các điểm bồi âm rồi uốn cần đàn để luyến cao độ, một dây mà đủ cả giai điệu. Một dây, một giá trị: thanh trượt cũng chỉ cần có thế."],
  defaults,
  controls: [
    { k: "defaultValue", type: "range", min: 0, max: 100, step: 5, label: ["Starting value", "Giá trị ban đầu"] },
    { k: "step", type: "range", min: 1, max: 20, step: 1, label: ["Step", "Bước nhảy"] },
    { k: "height", type: "range", min: 64, max: 120, step: 4, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "gourd", type: "color", label: ["Gourd and inlay", "Màu bầu và khảm"], options: ["#d39a3a", "#e9dcc3", "#c8201a", "#6fa58a"] },
  ],
  Demo: ({ v, small }) => <Demo v={v} small={small} />,
  usage: (v) => code("DanBau", "dan-bau", tag("DanBau", v, defaults, ["defaultValue"], ["onChange={setVolume}"])),
  props: [
    ["value", "number", "", "Controlled value. Leave it out and the slider keeps its own.", "Giá trị do bạn giữ. Bỏ trống thì thanh trượt tự nhớ."],
    ["defaultValue", "number", "40", "Starting value when uncontrolled.", "Giá trị ban đầu khi để tự nhớ."],
    ["min", "number", "0", "Lowest value, at the rod end.", "Giá trị nhỏ nhất, ở đầu cần đàn."],
    ["max", "number", "100", "Highest value, at the peg end.", "Giá trị lớn nhất, ở đầu trục dây."],
    ["step", "number", "1", "Size of one step.", "Độ lớn một bước nhảy."],
    ["onChange", "(value: number) => void", "", "Called with the new value while the string is pulled.", "Được gọi với giá trị mới trong lúc kéo dây."],
    ["height", "number", "84", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["color", "string", '"currentColor"', "Colour of the string and the thumb.", "Màu dây đàn và nút giữ."],
    ["wood", "string", '"#4a2618"', "Colour of the body.", "Màu thân đàn."],
    ["gourd", "string", '"#d39a3a"', "Colour of the gourd and the inlay dots.", "Màu quả bầu và các chấm khảm."],
    ["ariaLabel", "string", '"Đàn bầu"', "What a screen reader calls the slider.", "Tên trình đọc màn hình đọc cho thanh trượt."],
  ],
}
export default body
