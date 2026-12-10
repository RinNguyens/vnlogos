import { LiXi } from "@/bits/li-xi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Lộc", width: 190, color: "#c8201a" }

const body: Body = {
  origin: ["Lucky money at Tết is never handed over bare. The envelope is the gift as much as what is in it, which makes it the right wrapper for a promotion in January.", "Tiền mừng tuổi không bao giờ đưa trần. Cái bao cũng là quà như thứ nằm trong nó, nên nó là lớp vỏ hợp nhất cho một chương trình khuyến mãi dịp Tết."],
  defaults,
  controls: [
    { k: "label", type: "chips", label: ["Word on the medallion", "Chữ trên bao"], options: [["Lộc", "Lộc"], ["Phúc", "Phúc"], ["Thọ", "Thọ"], ["Tết", "Tết"]] },
    { k: "width", type: "range", min: 120, max: 240, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "color", type: "color", label: ["Colour", "Màu bao"], options: ["#c8201a", "#a3161f", "#d9571a", "#7a1f3d"] },
  ],
  Demo: ({ v, small }) => {
    const w = small ? 82 : num(v.width)
    return (
      <LiXi label={str(v.label)} width={w} color={str(v.color)} style={small ? { marginTop: 52 } : undefined}>
        <div style={{ textAlign: "center", fontSize: w * 0.085, lineHeight: 1.25 }}>
          <div style={{ fontWeight: 600, opacity: 0.6, letterSpacing: ".08em", textTransform: "uppercase", fontSize: "0.8em" }}>Tết 2027</div>
          <div style={{ fontSize: "2.6em", fontWeight: 800, letterSpacing: "-.04em", color: "#b3211a", lineHeight: 1.1 }}>−20%</div>
          <div style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.95em" }}>MUNGTUOI</div>
        </div>
      </LiXi>
    )
  },
  usage: (v) => code("LiXi", "li-xi", tag("LiXi", v, defaults, [], [], "<p>Tết 2027</p>\n<strong>−20%</strong>\n<code>MUNGTUOI</code>")),
  props: [
    ["children", "ReactNode", "", "What is inside the envelope.", "Thứ nằm trong bao."],
    ["label", "string", '"Lộc"', "The word on the gold medallion.", "Chữ trên miếng vàng giữa bao."],
    ["width", "number", "190", "Width in px.", "Bề ngang tính bằng px."],
    ["color", "string", '"#c8201a"', "Colour of the envelope.", "Màu bao."],
    ["gold", "string", '"#f2c462"', "Colour of the medallion and the border.", "Màu miếng vàng và đường viền."],
    ["open", "boolean", "", "Controlled state. Leave it out and the envelope keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì bao tự nhớ."],
    ["defaultOpen", "boolean", "false", "Start open.", "Mở sẵn từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when it opens or closes.", "Được gọi khi bao mở hoặc đóng."],
    ["ariaLabel", "string", '"Mở bao lì xì"', "What a screen reader says for the envelope.", "Câu trình đọc màn hình đọc cho bao lì xì."],
  ],
}
export default body
