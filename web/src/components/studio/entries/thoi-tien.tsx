import { ThoiTien } from "@/bits/thoi-tien"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { price: 63000, paid: 200000, size: 92 }

const body: Body = {
  origin: ["A seller with a thick fold of notes in one hand works out the change in her head and counts it back to you note by note, big ones first. In the south the word is \"thối tiền\", in the north \"trả lại\". A cash-on-delivery or point-of-sale screen can show the same count, so the customer checks it at a glance.", "Cô bán hàng một tay cầm xấp tiền gấp đôi, nhẩm trong đầu rồi đếm trả từng tờ, tờ lớn trước tờ nhỏ sau. Trong Nam gọi là thối tiền, ngoài Bắc là trả lại. Màn hình thu ngân hay giao hàng thu tiền mặt hiện đúng cách đếm đó thì khách liếc qua là kiểm được."],
  defaults,
  controls: [
    { k: "price", type: "range", min: 1000, max: 500000, step: 1000, unit: " đ", label: ["Price", "Giá hàng"] },
    { k: "paid", type: "range", min: 10000, max: 1000000, step: 10000, unit: " đ", label: ["Paid", "Khách đưa"] },
    { k: "size", type: "range", min: 56, max: 110, step: 2, unit: " px", label: ["Note width", "Bề ngang tờ tiền"] },
  ],
  Demo: ({ v, small }) => <ThoiTien price={num(v.price)} paid={num(v.paid)} size={small ? 50 : num(v.size)} style={{ width: "100%" }} />,
  usage: (v) => code("ThoiTien, makeChange", "thoi-tien", tag("ThoiTien", v, defaults, ["price", "paid"]), `\nmakeChange(${num(v.paid) - num(v.price)}); // [{ value, count }, …]\n`),
  props: [
    ["price", "number", "", "What the goods cost.", "Giá hàng."],
    ["paid", "number", "", "What the customer handed over.", "Số tiền khách đưa."],
    ["denominations", "number[]", "[500000, …, 200]", "The pieces change can be made from.", "Những mệnh giá dùng để thối."],
    ["size", "number", "92", "Width of one note in px.", "Bề ngang một tờ tiền, tính bằng px."],
    ["labels", "[string, string, string]", '["Thối lại", "Vừa đủ", "Còn thiếu"]', "The words shown for: change due, exact money, not enough.", "Chữ hiện khi có tiền thối, khi đưa vừa đủ, và khi còn thiếu."],
  ],
}
export default body
