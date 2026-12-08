import { useState } from "react"
import { mixAt, NuocCham, type NuocChamMix, type NuocChamPoint } from "@/bits/nuoc-cham"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 240, _mix: "dam", _lang: "vi", _readout: true }

const MIXES: Record<string, NuocChamPoint> = { dam: { x: 0.3, y: 0.62 }, can: { x: 0.5, y: 0.5 }, cay: { x: 0.84, y: 0.22 }, ngot: { x: 0.78, y: 0.82 } }
const EN: [string, string, string, string] = ["Sour", "Hot", "Salty", "Sweet"]
const round = (m: NuocChamMix) => `{ chua: ${m.chua.toFixed(2)}, cay: ${m.cay.toFixed(2)}, man: ${m.man.toFixed(2)}, ngot: ${m.ngot.toFixed(2)} }`

function Demo({ v, small }: { v: Vals; small?: boolean }) {
  const start = MIXES[str(v._mix)] ?? MIXES.dam
  // What onChange last sent, and for which starting mix: a new starting mix shows its own shares again.
  const [got, setGot] = useState<{ k: string; m: NuocChamMix } | null>(null)
  const mix = got?.k === v._mix ? got.m : mixAt(start)
  const labels = v._lang === "en" ? EN : undefined
  if (small) return <NuocCham size={150} defaultValue={start} labels={labels} />
  return (
    <div className="flex flex-col items-center gap-3">
      <NuocCham key={str(v._mix)} size={num(v.size)} defaultValue={start} labels={labels} onChange={(m) => setGot({ k: str(v._mix), m })} />
      {v._readout === true && (
        <code className="max-w-full text-center font-mono text-[11px] leading-snug opacity-70">onChange → {round(mix)}</code>
      )}
    </div>
  )
}

const body: Body = {
  origin: ["Every Vietnamese table has a small bowl of nước chấm, and nobody makes it the same way: fish sauce, lime, sugar, garlic and chili, tasted and adjusted until it is right. Balancing four tastes by moving one point is a natural fit for any picker that mixes several values at once.", "Mâm cơm nào cũng có chén nước chấm, mà mỗi nhà pha một kiểu: nước mắm, chanh, đường, tỏi, ớt, nếm tới nếm lui cho vừa. Cân bốn vị bằng cách kéo một điểm rất hợp với những chỗ cần trộn nhiều giá trị cùng lúc."],
  defaults,
  controls: [
    { k: "_mix", type: "chips", label: ["Starting mix", "Pha sẵn"], options: [["dam", "Rich", "Đậm đà"], ["can", "Even", "Cân bằng"], ["cay", "Hot", "Cay xé"], ["ngot", "Mild", "Ngọt dịu"]] },
    { k: "size", type: "range", min: 180, max: 320, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "_lang", type: "chips", label: ["Corner names", "Tên các góc"], options: [["vi", "Vietnamese", "Tiếng Việt"], ["en", "English", "Tiếng Anh"]] },
    { k: "_readout", type: "check", label: ["Show what onChange gets", "Hiện giá trị onChange nhận"] },
  ],
  Demo,
  usage: (v) => {
    const p = MIXES[str(v._mix)] ?? MIXES.dam
    const extra = [`defaultValue={{ x: ${p.x}, y: ${p.y} }}`, ...(v._lang === "en" ? ['labels={["Sour", "Hot", "Salty", "Sweet"]}'] : []), "onChange={(mix) => console.log(mix)}"]
    return code("NuocCham", "nuoc-cham", tag("NuocCham", v, defaults, [], extra))
  },
  props: [
    ["value", "{ x: number; y: number }", "", "Controlled position of the point, x and y from 0 to 1.", "Vị trí của điểm khi bạn tự giữ, x và y từ 0 đến 1."],
    ["defaultValue", "{ x: number; y: number }", "{ x: 0.3, y: 0.62 }", "Where the point starts.", "Vị trí ban đầu của điểm."],
    ["onChange", "(mix, point) => void", "", "Called while dragging with the four shares (chua, cay, man, ngot, adding up to 1) and the point.", "Được gọi khi kéo, kèm bốn tỉ lệ (chua, cay, man, ngot, cộng lại bằng 1) và vị trí điểm."],
    ["size", "number", "240", "Side of the square in px.", "Cạnh hình vuông tính bằng px."],
    ["labels", "[string, string, string, string]", '["Chua", "Cay", "Mặn", "Ngọt"]', "Corner names: top left, top right, bottom left, bottom right.", "Tên bốn góc: trên trái, trên phải, dưới trái, dưới phải."],
    ["colors", "[string, string, string, string]", '["#c8d43c", "#d5301c", "#8a4612", "#f1d591"]', "Corner colours as \"#rrggbb\", in the same order. The sauce is their blend.", "Màu bốn góc dạng \"#rrggbb\", cùng thứ tự. Màu nước chấm là màu trộn của chúng."],
    ["ariaLabel", "string", '"Pha nước chấm"', "What a screen reader calls the handle.", "Tên trình đọc màn hình đọc cho nút kéo."],
  ],
}
export default body
