import { MuaLan } from "@/bits/mua-lan"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 200, color: "#d6281f", nose: "#2f9e44" }

const body: Body = {
  origin: ["Lion dance troupes go from shop to shop at Tết, at Mid-Autumn and at every opening day, to the sound of a drum and cymbals. The dancer under the head works the eyelids, the ears and the jaw with strings, so the lion looks around, blinks and snaps at the lettuce hung for it. A mascot that watches the pointer does the same job on a page.", "Tết, Trung thu hay ngày khai trương, đội lân đi hết cửa hàng này sang cửa hàng khác trong tiếng trống và chũm choẹ. Người cầm đầu lân giật dây cho mí mắt, tai và hàm cử động, nên con lân biết ngó nghiêng, chớp mắt và đớp lấy cây rau treo thưởng. Một linh vật biết nhìn theo con trỏ cũng làm được việc ấy trên trang web."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 100, max: 280, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "color", type: "color", label: ["Face", "Màu mặt"], options: ["#d6281f", "#e8a400", "#1f1f1f", "#1c7ed6"] },
    { k: "nose", type: "color", label: ["Nose", "Màu mũi"], options: ["#2f9e44", "#f5c542", "#e64980", "#1c7ed6"] },
  ],
  Demo: ({ v, small }) => <MuaLan size={small ? 130 : num(v.size)} color={str(v.color)} nose={str(v.nose)} />,
  usage: (v) => code("MuaLan", "mua-lan", tag("MuaLan", v, defaults, [], ['onRoar={() => console.log("Tùng!")}'])),
  props: [
    ["size", "number", "200", "Width in px.", "Bề ngang tính bằng px."],
    ["color", "string", '"#d6281f"', "Colour of the face.", "Màu mặt lân."],
    ["gold", "string", '"#f5c542"', "Colour of the horn, the lips and the painted curls.", "Màu sừng, viền môi và các nét xoắn vẽ trên mặt."],
    ["fur", "string", '"#fff8ea"', "Colour of the fur trim: mane, brows, moustache and beard.", "Màu lông viền: bờm, mày, ria và râu."],
    ["nose", "string", '"#2f9e44"', "Colour of the nose.", "Màu mũi."],
    ["onRoar", "() => void", "", "Called each time the lion opens its mouth.", "Được gọi mỗi lần lân há miệng."],
    ["ariaLabel", "string", '"Múa lân"', "What a screen reader says for the button.", "Câu trình đọc màn hình đọc cho nút."],
  ],
}
export default body
