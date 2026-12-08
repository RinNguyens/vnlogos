import { DanTranh } from "@/bits/dan-tranh"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { row: 40, swing: 5, bridge: "#d9b26a", strum: true, _count: 6 }
const SONGS = ["Lý cây bông", "Lý ngựa ô", "Trống cơm", "Bèo dạt mây trôi", "Lý kéo chài", "Cò lả", "Ru con Nam Bộ", "Hò giã gạo"]

const body: Body = {
  origin: ["The đàn tranh is a long zither with sixteen or more steel strings, each over its own movable bridge, and the bridges stand in a diagonal across the soundboard. A list already is a set of parallel lines, so each row becomes a string you can pluck.", "Đàn tranh là cây đàn dài có mười sáu dây thép trở lên, mỗi dây gác trên một con nhạn dời được, và hàng nhạn xếp chéo qua mặt đàn. Danh sách vốn đã là những hàng song song, nên mỗi hàng thành một dây để gảy."],
  defaults,
  controls: [
    { k: "_count", type: "range", min: 3, max: 8, step: 1, label: ["Strings", "Số dây"] },
    { k: "row", type: "range", min: 32, max: 56, step: 2, unit: " px", label: ["Row height", "Chiều cao hàng"] },
    { k: "swing", type: "range", min: 2, max: 8, step: 1, unit: " px", label: ["Swing", "Độ rung"] },
    { k: "bridge", type: "color", label: ["Bridges", "Màu con nhạn"], options: ["#d9b26a", "#e9dcc3", "#c8201a", "#8a5a2b"] },
    { k: "strum", type: "check", label: ["Strum on entry", "Vuốt dây khi hiện ra"] },
  ],
  Demo: ({ v, small }) => (
    <div className="w-full" style={{ maxWidth: small ? 220 : 380, fontSize: small ? 13 : 16 }}>
      <DanTranh key={`${num(v._count)}-${String(v.strum)}`} items={SONGS.slice(0, small ? 4 : num(v._count)).map((label) => ({ label }))}
        row={small ? 34 : num(v.row)} swing={num(v.swing)} bridge={str(v.bridge)} strum={v.strum === true} />
    </div>
  ),
  usage: (v) => code("DanTranh", "dan-tranh", tag("DanTranh", v, defaults, [], ["items={songs}"]), '\nconst songs = [\n  { label: "Lý cây bông", href: "/bai/ly-cay-bong" },\n  { label: "Lý ngựa ô", href: "/bai/ly-ngua-o" },\n  { label: "Trống cơm", onSelect: () => play("trong-com") },\n];\n'),
  props: [
    ["items", "DanTranhItem[]", "", "The items, one per string: { label, href?, onSelect? }.", "Các mục, mỗi mục một dây: { label, href?, onSelect? }."],
    ["row", "number", "40", "Height of one row in px.", "Chiều cao một hàng, tính bằng px."],
    ["color", "string", '"currentColor"', "Colour of the strings.", "Màu dây đàn."],
    ["bridge", "string", '"#d9b26a"', "Colour of the bridges.", "Màu con nhạn."],
    ["swing", "number", "5", "How far a plucked string swings, in px.", "Dây rung rộng bao nhiêu px khi được gảy."],
    ["strum", "boolean", "true", "Run down all the strings once when the list scrolls into view.", "Vuốt một lượt qua các dây khi danh sách hiện ra trong khung nhìn."],
    ["className", "string", "", "Class on the list.", "Class gắn vào danh sách."],
  ],
}
export default body
