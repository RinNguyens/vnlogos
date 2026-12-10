import { useEffect, useState } from "react"
import { NenNhang } from "@/bits/nen-nhang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 35, height: 200, color: "#b08a4a", smoke: true, _auto: true }

// With "burn by itself" on, the stick burns from the chosen value to the end, rests, and starts again.
function NenNhangDemo({ v, small }: { v: Vals; small?: boolean }) {
  const [t, setT] = useState(0)
  const auto = v._auto === true
  useEffect(() => {
    if (!auto) return
    const timer = setInterval(() => setT((x) => (x + 1) % 150), 160)
    return () => clearInterval(timer)
  }, [auto])
  const from = num(v.value)
  const value = auto ? Math.min(100, from + (t / 120) * (100 - from)) : from
  return <NenNhang value={value} height={small ? 150 : num(v.height)} color={str(v.color)} smoke={v.smoke === true} />
}

const body: Body = {
  origin: ["Before clocks were common, people measured time by how far a stick of incense had burnt: a game of chess, a wait at the altar, a short errand. The red bamboo foot is what is left standing in the bowl when it is done.", "Hồi chưa có đồng hồ, người ta đo thời gian bằng tàn nhang: một ván cờ, một tuần hương, một quãng chờ. Cháy hết thì chỉ còn cái chân nhang đỏ cắm trong bát hương."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 100, step: 1, unit: "%", label: ["Value", "Giá trị"] },
    { k: "_auto", type: "check", label: ["Burn by itself", "Tự cháy"] },
    { k: "height", type: "range", min: 120, max: 280, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "color", type: "color", label: ["Incense colour", "Màu nhang"], options: ["#b08a4a", "#6b4a32", "#8a2f2a", "#3d3a36"] },
    { k: "smoke", type: "check", label: ["Smoke", "Khói"] },
  ],
  Demo: NenNhangDemo,
  usage: (v) => code("NenNhang", "nen-nhang", tag("NenNhang", v, defaults, ["value"])),
  props: [
    ["value", "number", "", "How much is done, from 0 to max.", "Đã xong bao nhiêu, từ 0 đến max."],
    ["max", "number", "100", "The value at which only the red foot is left.", "Giá trị mà tại đó nhang cháy hết, chỉ còn chân nhang."],
    ["height", "number", "200", "Height in px. The stick is always 48 px wide.", "Chiều cao tính bằng px. Bề ngang luôn là 48 px."],
    ["color", "string", '"#b08a4a"', "Colour of the incense coat.", "Màu lớp bột nhang."],
    ["foot", "string", '"#c22a4f"', "Colour of the dyed bamboo foot.", "Màu chân nhang."],
    ["ember", "string", '"#ff7a2e"', "Colour of the ember.", "Màu đốm lửa."],
    ["ash", "number", "18", "How many px of ash build up before the curl drops off.", "Tàn dài bao nhiêu px thì rụng."],
    ["smoke", "boolean", "true", "Draw the thread of smoke.", "Vẽ sợi khói."],
    ["ariaLabel", "string", '"Tiến độ"', "What a screen reader calls this progress bar.", "Tên trình đọc màn hình đọc cho thanh tiến độ."],
  ],
}
export default body
