import { CuaSat } from "@/bits/cua-sat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { side: "both", gap: 26, color: "#8d9ba1" }

const body: Body = {
  origin: ["Most shophouses in Vietnam close with a steel gate that folds like an accordion. The shop opens when the gate is dragged aside in the morning, so it makes a natural cover for something that is not open yet.", "Nhà mặt phố nào cũng có một lớp cửa sắt kéo. Sáng ra kéo cửa cái xoạch là mở hàng, nên nó hợp để che một thứ chưa tới giờ mở."],
  defaults,
  controls: [
    { k: "side", type: "chips", label: ["Folds to", "Xếp về"], options: [["both", "Both sides", "Hai bên"], ["left", "Left", "Bên trái"], ["right", "Right", "Bên phải"]] },
    { k: "gap", type: "range", min: 16, max: 44, step: 2, unit: " px", label: ["Bar spacing", "Khoảng cách song"] },
    { k: "color", type: "color", label: ["Paint", "Màu sơn"], options: ["#8d9ba1", "#4f7f8c", "#7a5a45", "#c9c4b4"] },
  ],
  Demo: ({ v, small }) => (
    <CuaSat side={str(v.side) as "both"} gap={small ? 18 : num(v.gap)} color={str(v.color)} style={{ width: small ? 220 : "min(100%, 460px)", height: small ? 150 : 260, borderRadius: 4, background: "#efe3c8", color: "#3a2a1c" }}>
      <div style={{ height: "100%", display: "grid", placeItems: "center", textAlign: "center", fontSize: small ? 12 : 16, lineHeight: 1.4 }}>
        <div>
          <div style={{ fontSize: "1.9em", fontWeight: 800, letterSpacing: "-.02em", color: "#b3211a" }}>Tạp hoá Cô Ba</div>
          <div>Mở cửa 6:00 – 21:00</div>
        </div>
      </div>
    </CuaSat>
  ),
  usage: (v) => code("CuaSat", "cua-sat", tag("CuaSat", v, defaults, [], [], "<h2>Tạp hoá Cô Ba</h2>\n<p>Mở cửa 6:00 – 21:00</p>")),
  props: [
    ["children", "ReactNode", "", "What is behind the gate.", "Thứ nằm sau cửa."],
    ["open", "boolean", "", "Controlled state. Leave it out and the gate toggles on click.", "Trạng thái do bạn giữ. Bỏ trống thì bấm là cửa tự mở, tự đóng."],
    ["defaultOpen", "boolean", "false", "Start pulled aside.", "Kéo sẵn cửa từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when the gate opens or shuts.", "Được gọi khi cửa mở hoặc đóng."],
    ["side", '"left" | "right" | "both"', '"both"', "Fold to one side, or split in the middle.", "Xếp về một bên, hay tách đôi ở giữa."],
    ["gap", "number", "26", "Distance between uprights when shut, in px.", "Khoảng cách giữa các song khi đóng, tính bằng px."],
    ["color", "string", '"#8d9ba1"', "Colour of the painted steel.", "Màu sơn của sắt."],
    ["ariaLabel", "string", '"Cửa sắt kéo"', "What a screen reader says for the gate.", "Câu trình đọc màn hình đọc cho cánh cửa."],
  ],
}
export default body
