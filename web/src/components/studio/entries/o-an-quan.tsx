import { OAnQuan } from "@/bits/o-an-quan"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _each: 5, clockwise: true, delay: 170, pebble: "#b9b2a3" }
const start = (each: number) => Array.from({ length: 12 }, (_, i) => (i % 6 === 5 ? 0 : each))

const body: Body = {
  origin: ["Ô ăn quan is drawn on the yard with chalk or a shard of brick and played with pebbles: ten squares for the small stones, a rounded end on each side for the quan. A player scoops up one square and sows it pebble by pebble around the board. On a page it works as a small game, or as a way to show amounts moving from one place to the next.", "Ô ăn quan được vẽ ngay trên sân bằng phấn hay mảnh gạch vỡ, chơi bằng sỏi: mười ô dân, hai đầu là hai ô quan hình bán nguyệt. Người chơi bốc hết sỏi trong một ô rồi rải từng viên quanh bàn. Trên trang web, nó là một trò chơi nhỏ, hoặc một cách cho thấy số lượng đang chuyển từ chỗ này sang chỗ khác."],
  defaults,
  controls: [
    { k: "_each", type: "range", min: 1, max: 8, step: 1, label: ["Pebbles per square", "Số sỏi mỗi ô"] },
    { k: "clockwise", type: "check", label: ["Sow clockwise", "Rải theo chiều kim đồng hồ"] },
    { k: "delay", type: "range", min: 60, max: 400, step: 10, unit: " ms", label: ["Time between pebbles", "Nhịp rải sỏi"] },
    { k: "pebble", type: "color", label: ["Pebbles", "Màu sỏi"], options: ["#b9b2a3", "#d9c9a8", "#8f9aa3", "#c98f6a"] },
  ],
  stage: "bg-[#45403b] text-[#f0ebe0]",
  Demo: ({ v, small }) => (
    <div style={{ width: "100%", display: "grid", placeItems: "center", padding: small ? 10 : 24 }}>
      <OAnQuan key={`${v._each}-${v.clockwise}`} counts={start(num(v._each))} clockwise={v.clockwise === true} delay={num(v.delay)} pebble={str(v.pebble)} width={small ? 230 : 460} />
    </div>
  ),
  usage: (v) => code("OAnQuan", "o-an-quan", tag("OAnQuan", v, defaults, [], num(v._each) === 5 ? [] : [`counts={[${start(num(v._each)).join(", ")}]}`])),
  props: [
    ["counts", "number[]", "five in each square", "Pebbles at the start: twelve numbers going clockwise from the top left square. The 6th and the 12th are the two ends.", "Số sỏi ban đầu: mười hai số, đi theo chiều kim đồng hồ từ ô trên cùng bên trái. Số thứ 6 và thứ 12 là hai ô quan."],
    ["onChange", "(counts: number[]) => void", "", "Called with the new counts when a sowing ends.", "Được gọi với số sỏi mới sau mỗi lượt rải."],
    ["clockwise", "boolean", "true", "Sow clockwise, or the other way round.", "Rải theo chiều kim đồng hồ, hoặc ngược lại."],
    ["delay", "number", "170", "Milliseconds between two pebbles.", "Số mili giây giữa hai viên sỏi."],
    ["quan", "boolean", "true", "Draw the big quan stone in each end.", "Vẽ viên quan lớn ở hai đầu."],
    ["color", "string", '"currentColor"', "Colour of the chalk lines.", "Màu nét phấn."],
    ["pebble", "string", '"#b9b2a3"', "Colour of the pebbles.", "Màu sỏi."],
    ["width", "number", "420", "The widest the board gets, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Bàn tự co theo khung chứa."],
  ],
}
export default body
