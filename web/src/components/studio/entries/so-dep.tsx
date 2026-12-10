import { SoDep } from "@/bits/so-dep"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

// Made-up numbers only. The 01xx prefixes were retired when mobile numbers went to ten digits, so none of these can ring anyone.
const defaults: Vals = { number: "0168 683 979", size: 44, gold: "#e8b64c", labels: true }

const body: Body = {
  origin: ["In Vietnam a phone number can be worth money: shops sell \"sim số đẹp\" by the runs in them. 6 sounds like lộc (fortune) and 8 like phát (prosperity), 39 and 79 are thần tài, the god of wealth, and a tứ quý of four alike is prized. A number on a page reads warmer when it knows what it is worth.", "Ở Việt Nam, số điện thoại cũng có giá: cửa hàng bán \"sim số đẹp\" theo các đoạn số nằm trong đó. Số 6 là lộc, số 8 là phát, 39 với 79 là thần tài, còn tứ quý thì ai cũng thèm. Số điện thoại trên trang web mà biết tự khoe chỗ đẹp của mình thì đọc lên thấy vui hơn."],
  defaults,
  controls: [
    { k: "number", type: "chips", label: ["Number", "Số"], options: [["0168 683 979", "Lộc phát, thần tài", "Lộc phát, thần tài"], ["0123 456 789", "Rising", "Số tiến"], ["0199 222 888", "Two tam hoa", "Hai tam hoa"], ["0179 797 979", "79 again and again", "79 liên tiếp"], ["0186 123 123", "Taxi", "Số taxi"]] },
    { k: "size", type: "range", min: 24, max: 72, unit: " px", label: ["Size", "Cỡ chữ"] },
    { k: "gold", type: "color", label: ["Gold", "Màu vàng"], options: ["#e8b64c", "#f2cf6b", "#d4913a", "#e05a3a"] },
    { k: "labels", type: "check", label: ["Name the runs", "Ghi tên đoạn số"] },
  ],
  Demo: ({ v, small }) => <SoDep number={str(v.number)} size={small ? 26 : num(v.size)} gold={str(v.gold)} labels={v.labels === true} />,
  usage: (v) => code("SoDep", "so-dep", tag("SoDep", v, defaults, ["number"])),
  props: [
    ["number", "string", "", "The phone number, in any spacing. Use a made-up one.", "Số điện thoại, cách nhau thế nào cũng được. Hãy dùng số bịa."],
    ["gold", "string", '"#e8b64c"', "The gold the lucky runs turn.", "Màu vàng mạ lên các đoạn số đẹp."],
    ["size", "number", "44", "Font size of the number, in px.", "Cỡ chữ của dãy số, tính bằng px."],
    ["labels", "boolean", "true", "Show the names of the runs under the number.", "Ghi tên các đoạn số đẹp bên dưới."],
  ],
}
export default body
