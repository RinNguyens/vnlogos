import { CuaChop } from "@/bits/cua-chop"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { color: "#3b7562", slat: 11, angle: 76 }

const body: Body = {
  origin: ["Old houses and colonial buildings in Vietnam have louvred wooden shutters, usually painted green: they keep the sun and the rain out and let the air through. Opening them in the morning lets the day into the room, which is what a reveal on a page does too.", "Nhà cũ và các toà nhà thời Pháp hay có cửa chớp gỗ, thường sơn xanh: che nắng, chắn mưa mà gió vẫn lùa qua được. Sáng dậy mở cửa chớp là cả căn phòng sáng lên, cũng như một phần nội dung được mở ra trên trang."],
  defaults,
  controls: [
    { k: "color", type: "color", label: ["Paint", "Màu sơn"], options: ["#3b7562", "#2f5f7a", "#8a8f5a", "#7a4a3a"] },
    { k: "slat", type: "range", min: 7, max: 18, step: 1, unit: " px", label: ["Louvre height", "Bề cao lá chớp"] },
    { k: "angle", type: "range", min: 40, max: 88, step: 2, unit: "°", label: ["Opening angle", "Góc mở"] },
  ],
  Demo: ({ v, small }) => (
    <CuaChop color={str(v.color)} slat={small ? 8 : num(v.slat)} angle={num(v.angle)} style={{ width: small ? 170 : 300, height: small ? 160 : 300, background: "linear-gradient(180deg, #bfe3f2, #f6e7b8 70%, #e9c98a)", color: "#2b3a33" }}>
      <div style={{ height: "100%", display: "grid", placeItems: "center", textAlign: "center", fontSize: small ? 11 : 15, lineHeight: 1.4 }}>
        <div>
          <div style={{ fontSize: "2em", fontWeight: 800, letterSpacing: "-.02em" }}>Chào buổi sáng</div>
          <div>Hà Nội, 6 giờ 15</div>
        </div>
      </div>
    </CuaChop>
  ),
  usage: (v) => code("CuaChop", "cua-chop", tag("CuaChop", v, defaults, [], [], "<h2>Chào buổi sáng</h2>\n<p>Hà Nội, 6 giờ 15</p>")),
  props: [
    ["children", "ReactNode", "", "What is behind the doors.", "Thứ nằm sau cửa."],
    ["open", "boolean", "", "Controlled state. Leave it out and the doors toggle on click.", "Trạng thái do bạn giữ. Bỏ trống thì bấm là cửa tự mở, tự đóng."],
    ["defaultOpen", "boolean", "false", "Start open.", "Mở sẵn từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when the doors open or shut.", "Được gọi khi cửa mở hoặc đóng."],
    ["color", "string", '"#3b7562"', "Colour of the paint.", "Màu sơn cửa."],
    ["light", "string", '"#ffe2a3"', "Colour of the daylight in the gaps.", "Màu nắng lọt qua khe chớp."],
    ["slat", "number", "11", "Height of one louvre in px.", "Bề cao một lá chớp, tính bằng px."],
    ["angle", "number", "76", "How far each leaf swings, in degrees.", "Góc mở của mỗi cánh, tính bằng độ."],
    ["ariaLabel", "string", '"Cửa chớp"', "What a screen reader says for the doors.", "Câu trình đọc màn hình đọc cho đôi cửa."],
  ],
}
export default body
