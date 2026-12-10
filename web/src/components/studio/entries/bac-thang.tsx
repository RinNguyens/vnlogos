import { BacThang } from "@/bits/bac-thang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 312, locale: "vi", height: 14, breakdown: true }

const body: Body = {
  origin: ["Household electricity in Vietnam is billed in steps: the first block of kWh each month is cheapest and every block after costs more. Every family has worked out a bill by hand at least once, so the stepped bar explains any tiered price without a word.", "Điện sinh hoạt ở Việt Nam tính theo bậc thang: mấy chục số đầu mỗi tháng rẻ nhất, càng dùng nhiều thì các bậc sau càng đắt. Nhà nào cũng từng ngồi tự tính lại hoá đơn tiền điện, nên thanh bậc thang giải thích mọi kiểu giá luỹ tiến mà không cần lời."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 600, step: 5, unit: " kWh", label: ["Used this month", "Số điện tháng này"] },
    { k: "locale", type: "chips", label: ["Language", "Ngôn ngữ"], options: [["vi", "Tiếng Việt"], ["en", "English"]] },
    { k: "breakdown", type: "check", label: ["Cost of each tier", "Tiền từng bậc"] },
    { k: "height", type: "range", min: 6, max: 28, step: 2, unit: " px", label: ["Bar height", "Độ dày thanh"] },
  ],
  Demo: ({ v, small }) => (
    <BacThang value={num(v.value)} locale={str(v.locale) === "en" ? "en" : "vi"} height={small ? 12 : num(v.height)} breakdown={!small && v.breakdown === true}
      style={{ width: small ? 236 : "min(440px, 78vw)", fontSize: small ? 12 : 15 }} />
  ),
  usage: (v) => code("BacThang", "bac-thang", tag("BacThang", v, defaults, ["value"])),
  props: [
    ["value", "number", "", "How much was used, in units.", "Lượng đã dùng, tính theo đơn vị."],
    ["tiers", "Tier[]", "GIA_DIEN", "The tiers, cheapest first: { upTo, price, color? }. upTo is null for the last one.", "Các bậc, rẻ nhất trước: { upTo, price, color? }. Bậc cuối để upTo là null."],
    ["unit", "string", '"kWh"', "Name of the unit.", "Tên đơn vị."],
    ["currency", "string", '"đ"', "Written after every amount of money.", "Ghi sau mỗi số tiền."],
    ["locale", '"vi" | "en"', '"vi"', "Language of the labels and how numbers are grouped.", "Ngôn ngữ của nhãn và cách tách hàng nghìn."],
    ["height", "number", "14", "Height of the bar in px.", "Độ dày của thanh, tính bằng px."],
    ["breakdown", "boolean", "true", "Show the cost of each tier under the bar.", "Hiện tiền từng bậc dưới thanh."],
  ],
}
export default body
