import { BanhChung } from "@/bits/banh-chung"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 180, leaf: "#2f6b2a", defaultOpen: false }

const body: Body = {
  origin: ["Bánh chưng is the square cake of Tết: sticky rice, mung bean and pork wrapped in dong leaves, tied with split bamboo and boiled through the night. Nobody sees what is inside until the strings are untied, which is what a reveal needs.", "Bánh chưng là thứ bánh vuông của ngày Tết: gạo nếp, đỗ xanh, thịt lợn gói trong lá dong, buộc lạt giang rồi luộc thâu đêm. Chưa cởi lạt thì chưa ai biết bên trong ra sao, đúng cái mà một màn mở nội dung cần."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 100, max: 220, step: 10, unit: " px", label: ["Size", "Cạnh bánh"] },
    { k: "leaf", type: "color", label: ["Leaf", "Màu lá"], options: ["#2f6b2a", "#3f7d2c", "#24573a", "#5a7a2a"] },
    { k: "defaultOpen", type: "check", label: ["Start unwrapped", "Bóc sẵn"] },
  ],
  Demo: ({ v, small }) => {
    const s = small ? 78 : num(v.size)
    return (
      <div style={{ padding: s * 0.52 }}>
        <BanhChung key={String(v.defaultOpen)} size={s} leaf={str(v.leaf)} defaultOpen={v.defaultOpen as boolean}>
          <div style={{ textAlign: "center", fontSize: s * 0.085, lineHeight: 1.25 }}>
            <div style={{ fontWeight: 600, opacity: 0.6, letterSpacing: ".08em", textTransform: "uppercase", fontSize: "0.85em" }}>Quà Tết</div>
            <div style={{ fontSize: "1.45em", fontWeight: 800, letterSpacing: "-.02em", color: "#2f6b2a", lineHeight: 1.3 }}>Mua 1 tặng 1</div>
            <div style={{ fontFamily: "ui-monospace, monospace" }}>đến hết mùng 5</div>
          </div>
        </BanhChung>
      </div>
    )
  },
  usage: (v) => code("BanhChung", "banh-chung", tag("BanhChung", v, defaults, [], [], "<p>Quà Tết</p>\n<strong>Mua 1 tặng 1</strong>")),
  props: [
    ["children", "ReactNode", "", "What is inside the parcel.", "Thứ gói bên trong."],
    ["size", "number", "180", "Side of the parcel in px. Open, the leaves lie half that far out on every side.", "Cạnh bánh tính bằng px. Khi mở, lá xoè ra mỗi phía thêm nửa cạnh."],
    ["open", "boolean", "", "Controlled state. Leave it out and the parcel keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì bánh tự nhớ."],
    ["defaultOpen", "boolean", "false", "Start unwrapped.", "Bóc sẵn từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when it is unwrapped or wrapped again.", "Được gọi khi bóc ra hoặc gói lại."],
    ["leaf", "string", '"#2f6b2a"', "Colour of the dong leaves.", "Màu lá dong."],
    ["string", "string", '"#dcc88e"', "Colour of the bamboo strings.", "Màu lạt."],
    ["inside", "string", '"#f6f1dc"', "Background behind the children.", "Màu nền phía sau nội dung."],
    ["ariaLabel", "string", '"Bóc bánh chưng"', "What a screen reader says for the parcel.", "Câu trình đọc màn hình đọc cho chiếc bánh."],
  ],
}
export default body
