import { GioDiCho } from "@/bits/gio-di-cho"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Thêm vào giỏ", size: 40, color: "#d8261c" }

const body: Body = {
  origin: ["Before the supermarket trolley there was the plastic basket with two handles, carried to the wet market every morning and hung on the kitchen wall afterwards. Shops in Vietnam already call the cart \"giỏ hàng\", the basket, so the icon may as well be the real one.", "Trước cái xe đẩy siêu thị là cái giỏ nhựa hai quai, sáng nào cũng xách ra chợ, về thì treo lên vách bếp. Trang bán hàng nào ở mình cũng gọi là \"giỏ hàng\", vậy thì vẽ luôn cái giỏ thật cho đúng."],
  defaults,
  controls: [
    { k: "label", type: "text", label: ["Label", "Chữ trên nút"] },
    { k: "size", type: "range", min: 28, max: 72, step: 2, unit: " px", label: ["Basket size", "Cỡ giỏ"] },
    { k: "color", type: "color", label: ["Basket", "Màu giỏ"], options: ["#d8261c", "#1f7ac2", "#2e9a57", "#e58a12"] },
  ],
  Demo: ({ v, small }) => <GioDiCho label={str(v.label)} size={small ? 36 : num(v.size)} color={str(v.color)} style={{ fontSize: small ? 14 : Math.max(14, num(v.size) * 0.4) }} />,
  usage: (v) => code("GioDiCho", "gio-di-cho", tag("GioDiCho", v, defaults, [], ["onAdd={(count) => console.log(count)}"])),
  props: [
    ["label", "string", '"Thêm vào giỏ"', "The text on the button.", "Chữ trên nút."],
    ["count", "number", "", "How many items are in the basket, if you keep the number yourself.", "Số món trong giỏ, nếu bạn tự giữ."],
    ["defaultCount", "number", "0", "Where an uncontrolled count starts.", "Số bắt đầu khi để nút tự đếm."],
    ["onAdd", "(count: number) => void", "", "Called with the new count after each press.", "Được gọi với số mới sau mỗi lần bấm."],
    ["color", "string", '"#d8261c"', "Colour of the basket.", "Màu giỏ."],
    ["size", "number", "40", "Width of the basket in px.", "Bề ngang cái giỏ, tính bằng px."],
  ],
}
export default body
