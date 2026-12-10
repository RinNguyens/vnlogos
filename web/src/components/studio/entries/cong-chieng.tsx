import { CongChieng } from "@/bits/cong-chieng"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 120, every: 0, rings: 3, color: "#b9832f" }

const body: Body = {
  origin: ["In the Central Highlands gongs are played at every large occasion of a village, and the sound is meant to carry across the hills. A gong with a raised boss is a cồng, a flat one is a chiêng. On a page it is a way to announce something: one strike, and the rings reach every corner.", "Ở Tây Nguyên, việc lớn nào của buôn làng cũng có tiếng cồng chiêng, và tiếng ấy phải vang qua mấy quả đồi. Loại có núm gọi là cồng, loại mặt phẳng gọi là chiêng. Lên trang web, nó là cách báo một tin: đánh một tiếng, vòng âm lan tới mọi góc."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 70, max: 180, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "every", type: "range", min: 0, max: 6, step: 1, unit: " s", label: ["Strike by itself every", "Tự đánh mỗi"] },
    { k: "rings", type: "range", min: 1, max: 5, step: 1, label: ["Rings per strike", "Số vòng mỗi tiếng"] },
    { k: "color", type: "color", label: ["Bronze", "Màu đồng"], options: ["#b9832f", "#8f6a3a", "#c9a24a", "#7d7355"] },
  ],
  Demo: ({ v, small }) => (
    <CongChieng size={small ? 74 : num(v.size)} every={small ? 4 : num(v.every)} rings={num(v.rings)} color={str(v.color)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("CongChieng", "cong-chieng", tag("CongChieng", v, defaults, [], ["onStrike={announce}"])),
  props: [
    ["size", "number", "120", "Diameter of the gong in px.", "Đường kính cồng, tính bằng px."],
    ["color", "string", '"#b9832f"', "Colour of the bronze.", "Màu đồng."],
    ["ring", "string", '"currentColor"', "Colour of the rings that spread.", "Màu các vòng âm lan ra."],
    ["every", "number", "0", "Strike by itself every this many seconds. 0 leaves it to the visitor.", "Tự đánh sau mỗi ngần ấy giây. Để 0 thì chờ người xem bấm."],
    ["rings", "number", "3", "How many rings one strike sends out.", "Mỗi tiếng cồng toả ra mấy vòng."],
    ["onStrike", "() => void", "", "Called each time the gong is struck by hand.", "Được gọi mỗi lần cồng được đánh bằng tay."],
    ["children", "ReactNode", "", "Content shown over the rings.", "Nội dung hiện phía trên các vòng âm."],
    ["ariaLabel", "string", '"Đánh cồng"', "What a screen reader says for the gong.", "Câu trình đọc màn hình đọc cho chiếc cồng."],
  ],
}
export default body
