import { CuaCuon } from "@/bits/cua-cuon"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Cấm đậu xe", slat: 16, color: "#aab6b9" }

const body: Body = {
  origin: ["Newer shophouses close with a roller shutter, and the owner often stencils a few words on it, most often a request not to park in front. A shop that is closed is a shutter that is down, so it reads at once as \"not open yet\".", "Nhà mặt tiền đời mới đóng bằng cửa cuốn, trên cửa hay sơn thêm mấy chữ, nhiều nhất là xin đừng đậu xe trước nhà. Tiệm nghỉ là cửa cuốn kéo xuống, nên ai nhìn cũng hiểu ngay là \"chưa mở\"."],
  defaults,
  controls: [
    { k: "label", type: "text", label: ["Stencilled words", "Chữ sơn trên cửa"] },
    { k: "slat", type: "range", min: 10, max: 26, step: 1, unit: " px", label: ["Slat height", "Bề cao nan"] },
    { k: "color", type: "color", label: ["Colour", "Màu cửa"], options: ["#aab6b9", "#d8d2c2", "#6f8fa3", "#8a6a55"] },
  ],
  Demo: ({ v, small }) => (
    <CuaCuon label={str(v.label)} slat={small ? 10 : num(v.slat)} color={str(v.color)} style={{ width: small ? 200 : "min(100%, 420px)", height: small ? 150 : 270, background: "#f3ead6", color: "#33261b" }}>
      <div style={{ height: "100%", display: "grid", placeItems: "center", textAlign: "center", fontSize: small ? 12 : 16, lineHeight: 1.45 }}>
        <div>
          <div style={{ fontSize: "1.8em", fontWeight: 800, color: "#1f6f5c" }}>Sửa xe Chú Tư</div>
          <div>Vá vỏ · Thay nhớt · Bơm xe</div>
        </div>
      </div>
    </CuaCuon>
  ),
  usage: (v) => code("CuaCuon", "cua-cuon", tag("CuaCuon", v, defaults, ["label"], [], "<h2>Sửa xe Chú Tư</h2>\n<p>Vá vỏ · Thay nhớt · Bơm xe</p>")),
  props: [
    ["children", "ReactNode", "", "What is behind the shutter.", "Thứ nằm sau cửa."],
    ["open", "boolean", "", "Controlled state. Leave it out and the shutter rolls on click.", "Trạng thái do bạn giữ. Bỏ trống thì bấm là cửa tự cuốn."],
    ["defaultOpen", "boolean", "false", "Start rolled up.", "Cuốn sẵn lên từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when the shutter goes up or comes down.", "Được gọi khi cửa cuốn lên hoặc kéo xuống."],
    ["color", "string", '"#aab6b9"', "Colour of the slats.", "Màu nan cửa."],
    ["slat", "number", "16", "Height of one slat in px.", "Bề cao một nan, tính bằng px."],
    ["label", "string", "", "Words stencilled on the shutter.", "Chữ sơn trên cửa."],
    ["ink", "string", '"#a3231c"', "Colour of those words.", "Màu chữ sơn."],
    ["ariaLabel", "string", '"Cửa cuốn"', "What a screen reader says for the shutter.", "Câu trình đọc màn hình đọc cho cánh cửa."],
  ],
}
export default body
