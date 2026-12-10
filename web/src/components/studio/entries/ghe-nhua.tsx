import { GheNhua } from "@/bits/ghe-nhua"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { max: 8, size: 64, _set: "mix" }
const SETS: Record<string, string[] | undefined> = { mix: undefined, red: ["#c8201a"], blue: ["#1f5fb4"], green: ["#1f8a4c", "#e8b21a"] }

const body: Body = {
  origin: ["The low plastic stool, usually red or blue, is the furniture of the Vietnamese pavement: iced tea stalls, bún chả at lunch, beer in the evening. When more friends turn up the owner pulls another one off the stack, and at closing time they all go back into one tall pile. Counting guests in stools is something every customer has already done.", "Chiếc ghế nhựa thấp, thường màu đỏ hoặc xanh, là bộ bàn ghế của vỉa hè Việt Nam: quán trà đá, hàng bún chả buổi trưa, quán bia buổi tối. Có thêm bạn đến thì chủ quán rút thêm một chiếc từ chồng ghế, hết giờ lại xếp tất cả thành một chồng cao. Đếm người bằng ghế là việc khách nào cũng từng làm."],
  defaults,
  controls: [
    { k: "max", type: "range", min: 3, max: 12, step: 1, label: ["Most stools", "Nhiều nhất"] },
    { k: "size", type: "range", min: 40, max: 96, step: 4, unit: " px", label: ["Stool width", "Bề ngang ghế"] },
    { k: "_set", type: "chips", label: ["Colours", "Màu ghế"], options: [["mix", "Red and blue", "Đỏ xen xanh"], ["red", "All red", "Toàn đỏ"], ["blue", "All blue", "Toàn xanh"], ["green", "Green and yellow", "Xanh lá, vàng"]] },
  ],
  Demo: ({ v, small }) => (
    <GheNhua defaultValue={3} max={small ? Math.min(6, num(v.max)) : num(v.max)} size={small ? 40 : num(v.size)} colors={SETS[str(v._set)]} />
  ),
  usage: (v) => {
    const set = SETS[str(v._set)]
    return code("GheNhua", "ghe-nhua", tag("GheNhua", v, defaults, [], ["defaultValue={3}", ...(set ? [`colors={${JSON.stringify(set)}}`] : []), "onChange={(n) => console.log(n)}"]))
  },
  props: [
    ["value", "number", "", "Controlled value. Leave it out and the stepper keeps its own.", "Giá trị do bạn giữ. Bỏ trống thì component tự nhớ."],
    ["defaultValue", "number", "2", "Where it starts when it keeps its own value.", "Giá trị ban đầu khi component tự nhớ."],
    ["min", "number", "0", "The least it counts to.", "Số nhỏ nhất."],
    ["max", "number", "8", "The most it counts to. The pile shows up to twelve stools.", "Số lớn nhất. Chồng ghế vẽ tối đa mười hai chiếc."],
    ["onChange", "(value: number) => void", "", "Called with the new value.", "Được gọi kèm giá trị mới."],
    ["size", "number", "64", "Width of a stool in px.", "Bề ngang một chiếc ghế, tính bằng px."],
    ["colors", "string[]", '["#c8201a", "#1f5fb4"]', "Stool colours, used in turn from the bottom up.", "Màu ghế, lần lượt từ dưới lên."],
    ["label", "string", '"Số ghế"', "What the stepper counts, for screen readers.", "Tên thứ đang đếm, cho trình đọc màn hình."],
  ],
}
export default body
