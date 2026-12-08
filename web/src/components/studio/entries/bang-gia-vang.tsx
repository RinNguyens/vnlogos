import { useEffect, useState } from "react"
import { BangGiaVang, SAMPLE_GOLD } from "@/bits/bang-gia-vang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "BẢNG GIÁ VÀNG", led: "#ff3326", gold: "#f4c344", digit: 30, _live: true }

// Moves one row every few seconds, by amounts that repeat, so the demo shows the flip and both arrows.
const MOVES = [20, -10, 30, -20, 10, -30]
function Live({ v, small }: { v: Vals; small?: boolean }) {
  const [rows, setRows] = useState(SAMPLE_GOLD)
  const live = v._live === true
  useEffect(() => {
    if (!live) return
    let t = 0
    const id = setInterval(() => {
      const at = (t * 2) % SAMPLE_GOLD.length, d = MOVES[t % MOVES.length]
      t++
      setRows((rs) => rs.map((r, i) => (i === at ? { ...r, buy: r.buy + d, sell: r.sell + d } : r)))
    }, 2600)
    return () => clearInterval(id)
  }, [live])
  return (
    <BangGiaVang rows={small ? rows.slice(0, 3) : rows} title={str(v.title)} led={str(v.led)} gold={str(v.gold)} digit={num(v.digit)} updated={small ? undefined : "Cập nhật 08:30 · 06/12"} unit={small ? "" : undefined}
      style={{ width: small ? 236 : "min(460px, 80vw)" }} />
  )
}

const body: Body = {
  origin: ["Every gold shop in Vietnam has the same board on the wall: a black panel with the day's buy and sell prices in red LED digits, one row per kind of gold. People glance at it as they pass, the way others check the weather, which makes it a familiar way to show any numbers that move.", "Tiệm vàng nào ở Việt Nam cũng treo một tấm bảng như nhau: nền đen, giá mua vào bán ra trong ngày bằng số LED đỏ, mỗi loại vàng một dòng. Người ta đi ngang là liếc nhìn, như xem thời tiết, nên đây là cách quen mắt để hiện bất kỳ con số nào hay lên xuống."],
  defaults,
  controls: [
    { k: "_live", type: "check", label: ["Prices move", "Giá nhảy"] },
    { k: "title", type: "text", label: ["Title", "Tiêu đề"] },
    { k: "led", type: "color", label: ["Digits", "Màu số"], options: ["#ff3326", "#ffb020", "#3cf07a", "#f4f1e6"] },
    { k: "gold", type: "color", label: ["Headings", "Màu tiêu đề"], options: ["#f4c344", "#f3ead2", "#ff8a3d", "#7fd6ff"] },
    { k: "digit", type: "range", min: 18, max: 44, step: 2, unit: " px", label: ["Largest digit", "Cỡ số lớn nhất"] },
  ],
  Demo: ({ v, small }) => <Live v={v} small={small} />,
  stage: "bg-[#1a120c]",
  usage: (v) => code("BangGiaVang, SAMPLE_GOLD", "bang-gia-vang", tag("BangGiaVang", v, defaults, [], ["rows={SAMPLE_GOLD}"])),
  props: [
    ["rows", "GoldRow[]", "", "One row per kind of gold: { label, buy, sell }. Change a price and its digits flip.", "Mỗi loại vàng một dòng: { label, buy, sell }. Đổi giá là số lật."],
    ["title", "string", '"BẢNG GIÁ VÀNG"', "The heading across the top.", "Dòng tiêu đề trên cùng."],
    ["heads", "[string, string, string]", '["Loại vàng", "Mua vào", "Bán ra"]', "Headings of the three columns.", "Tiêu đề ba cột."],
    ["unit", "string", '"Đơn vị: nghìn đồng/chỉ"', "The line under the table saying what the numbers are in.", "Dòng dưới bảng ghi đơn vị tính."],
    ["updated", "string", "", "When the prices were last set, shown under the title.", "Thời điểm cập nhật giá, hiện dưới tiêu đề."],
    ["led", "string", '"#ff3326"', "Colour of the LED digits.", "Màu số LED."],
    ["gold", "string", '"#f4c344"', "Colour of the title and the headings.", "Màu tiêu đề và đầu cột."],
    ["up", "string", '"#35d46a"', "Colour of the arrow when a price goes up.", "Màu mũi tên khi giá lên."],
    ["down", "string", '"#ff6a3d"', "Colour of the arrow when a price goes down.", "Màu mũi tên khi giá xuống."],
    ["digit", "number", "30", "Tallest a digit gets, in px. Digits shrink with the board's width.", "Chiều cao lớn nhất của một chữ số, tính bằng px. Bảng hẹp thì số nhỏ lại."],
  ],
}
export default body
